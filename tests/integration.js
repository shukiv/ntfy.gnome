import 'gi://Soup?version=3.0';
import GLib from 'gi://GLib';
import {publishMessage, SubscriptionClient} from '../lib/client.js';
import {SoupTransport} from '../lib/transport.js';
import {Timeouts} from '../lib/timeouts.js';
import {AuthenticatedTransport} from '../lib/auth.js';
import {SecretStore} from '../lib/secrets.js';

const server = ARGV[0];
const transport = new SoupTransport();
const timeouts = new Timeouts();
const schedule = (seconds, callback) => timeouts.add(seconds, callback);
if (GLib.getenv('NTFY_KEYRING_TEST') !== '1')
    throw new Error('Run via tests/with_keyring.py to use a disposable keyring.');
const statuses = [];
const messages = [];
const wait = seconds => new Promise(resolve => schedule(seconds, resolve));
const assert = (condition, message) => {
    if (!condition)
        throw new Error(message);
};

function makeClient(topic, onMessage, onStatus, options = {}) {
    return new SubscriptionClient({id: topic, server, topic, enabled: true}, {
        transport, schedule, cancelScheduled: id => timeouts.remove(id),
        onMessage, onStatus, random: () => 0, ...options,
    });
}

const client = makeClient('alerts', message => messages.push(message), status => statuses.push(status));
const deniedStatuses = [];
const denied = makeClient('denied', () => {}, status => deniedStatuses.push(status));
const stalledMessages = [];
const stalledStatuses = [];
const stalled = makeClient('stalled', message => stalledMessages.push(message),
    status => stalledStatuses.push(status), {idleTimeout: 0.5});
try {
    client.start();
    denied.start();
    stalled.start();
    for (let i = 0; i < 60 && messages.length < 2; i++)
        await wait(0.05);
    assert(messages.length === 2, `Expected two unique messages, got ${messages.length}; ${JSON.stringify(statuses)}`);
    assert(messages.every(message => message.body === 'שלום 🌍 café'), 'UTF-8 was not preserved');
    assert(messages[0].id === 'one' && messages[1].id === 'two', 'Replay did not deduplicate');
    assert(statuses.some(status => status.state === 'retrying'), 'EOF did not reconnect');
    assert(deniedStatuses.at(-1)?.state === 'error' && deniedStatuses.at(-1).seconds >= 22,
        '403 must report an error and schedule a slow retry');
    for (let i = 0; i < 80 && stalledMessages.length < 2; i++)
        await wait(0.05);
    assert(stalledMessages.map(message => message.id).join() === 'stalled-1,stalled-2',
        `Silent stream was not abandoned and reconnected: ${JSON.stringify(stalledStatuses)}`);
    assert(stalledStatuses.some(status => status.state === 'retrying' && status.reason === 'No data received'),
        'Idle watchdog did not report the stall');
    client.stop();
    denied.stop();
    stalled.stop();
    const count = statuses.length;
    const stalledCount = stalledStatuses.length;
    await wait(1.2);
    assert(messages.length === 2 && statuses.length === count, 'Callbacks fired after stop');
    assert(stalledStatuses.length === stalledCount, 'Watchdog fired after stop');

    const redirected = transport.open(`${server}/redirect/json`);
    const response = await redirected.response;
    assert(response.status === 302, 'Transport followed a redirect');
    await response.close();

    const secrets = new SecretStore();
    const credentialId = GLib.uuid_string_random();
    await secrets.store(server, credentialId, 'tk_private_fixture').promise;
    const authenticated = new AuthenticatedTransport(transport, secrets, server, credentialId);
    const privateResponse = await authenticated.open(`${server}/private/json`).response;
    assert(privateResponse.status === 200, 'Stored bearer token did not authenticate');
    await privateResponse.close();
    const anonymousResponse = await transport.open(`${server}/private/json`).response;
    assert(anonymousResponse.status === 401, 'Private fixture accepted an anonymous request');
    await anonymousResponse.close();
    const authRedirect = await authenticated.open(`${server}/redirect/json`).response;
    assert(authRedirect.status === 302, 'Authenticated request followed a redirect');
    await authRedirect.close();
    const publish = (target, topic, text) => publishMessage(target, {server, topic}, text).response;
    const anonymous = new AuthenticatedTransport(transport, secrets, server);
    await publish(anonymous, 'alerts', 'שלום 🌍 café');
    await publish(authenticated, 'private', 'private');
    let refused = null;
    await publish(anonymous, 'denied', 'refused').catch(error => {
        refused = error.message;
    });
    assert(refused === 'HTTP 403', `Refused publish reported ${refused}`);
    await secrets.remove(server, credentialId).promise;
} finally {
    client.stop();
    denied.stop();
    stalled.stop();
    timeouts.clear();
    transport.destroy();
}
