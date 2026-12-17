import { getPosts } from './blog';

// Blog series: a hub post and its parts, in reading order. Posts are published in waves.
// A part that is still a draft is listed but not linked, so a hub and its siblings never
// point at a page that does not exist yet.

// "Software architecture for OT": one cornerstone guide and eight deep dives.
export const protocolSeries = {
	title: '14 industrial protocols, 5 communication patterns',
	label: 'Software architecture for OT',
	hub: 'industrial-protocols-software-architecture',
	parts: [
		{ id: 'industrial-protocols-software-architecture', short: 'The guide: 14 protocols, 5 patterns' },
		{ id: 'industrial-protocol-read-patterns', short: 'Reading: polling, subscriptions, events, cyclic I/O' },
		{ id: 'industrial-protocol-write-control-semantics', short: 'Writing: acknowledged is not executed' },
		{ id: 'industrial-events-alarms-reliability', short: 'Events and alarms: delivery and recovery' },
		{ id: 'industrial-client-server-pubsub-roles', short: 'Roles: who is the client?' },
		{ id: 'industrial-real-time-ethernet-fieldbus', short: 'Real time: not just faster TCP' },
		{ id: 'industrial-protocol-session-recovery', short: 'Reconnecting is not recovering' },
		{ id: 'industrial-data-time-freshness-ordering', short: 'Time, freshness and ordering' },
		{ id: 'industrial-multiprotocol-gateway-architecture', short: 'Designing a multi-protocol gateway' },
	],
} as const;

// "Security architecture for OT": the hub and seven parts.
export const securitySeries = {
	title: 'Securing industrial communication: five layers of trust',
	label: 'Security architecture for OT',
	hub: 'industrial-protocol-security-layers-of-trust',
	parts: [
		{ id: 'industrial-protocol-security-layers-of-trust', short: 'The guide: five layers of trust' },
		{ id: 'industrial-secure-channels-secure-messages', short: 'Secure channels and secure messages' },
		{ id: 'industrial-identity-authorization-gateways', short: 'Identity, authorization and trust across gateways' },
		{ id: 'industrial-security-integrated-architecture', short: 'Integrated: OPC UA, OCPP, OpenADR, IEEE 2030.5' },
		{ id: 'industrial-security-protected-transports', short: 'Protected transports: Modbus, BACnet, EtherNet/IP, Sparkplug B' },
		{ id: 'industrial-security-protected-messages', short: 'Protected messages: DNP3, IEC 60870-5, IEC 61850, KNX' },
		{ id: 'industrial-security-legacy-real-time', short: 'Legacy and real time: S7comm, PROFINET, CAN' },
		{ id: 'industrial-security-beyond-the-specification', short: 'Beyond the specification' },
	],
} as const;

export const allSeries = [protocolSeries, securitySeries] as const;
export type Series = (typeof allSeries)[number];
export type SeriesPartId = Series['parts'][number]['id'];

/** The series a post belongs to, if any. */
export function seriesOf(id: string): Series | undefined {
	return allSeries.find((s) => s.parts.some((p) => p.id === id));
}

/** Ids of the series posts that are built in this environment (drafts only in `astro dev`). */
export async function publishedSeriesIds(): Promise<Set<string>> {
	const ids = new Set((await getPosts()).map((p) => p.id));
	return new Set(allSeries.flatMap((s) => s.parts.map((p) => p.id)).filter((id) => ids.has(id)));
}
