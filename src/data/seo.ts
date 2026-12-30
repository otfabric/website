// Search and AI-engine metadata shared by the website layout and the docs head:
// the default social image and schema.org JSON-LD builders.
import { people, site } from './site';

/** Default Open Graph / Twitter image (public/og-image.png). */
export const ogImage = {
	src: '/og-image.png',
	width: 1200,
	height: 630,
	alt: 'OT Fabric: unified data for industrial operations. Open-source protocol libraries and tools for Modbus, OPC UA, BACnet/IP, IEC 60870-5, IEC 61850, Siemens S7, OpenADR, OCPP, DNP3, IEEE 2030.5, EtherNet/IP, PROFINET, CANopen on CAN bus, KNX and Beckhoff ADS, the SunSpec Modbus and IEC 61850 information models, and the Sparkplug B profile.',
};

/** Meta description for the homepage: what OT Fabric is and the protocols people search for, in what a search result shows. */
export const homeDescription =
	'Open-source libraries, CLIs, desktop apps and interop suites for OT protocols: Modbus, OPC UA, BACnet, IEC 104, IEC 61850, DNP3, OCPP, KNX and more.';

/** Longer description for the homepage and machine-readable summaries. */
export const longDescription =
	'OT Fabric builds open-source, MIT-licensed protocol libraries, command-line tools and interoperability test suites for industrial (OT) devices: Modbus, OPC UA, BACnet/IP, IEC 60870-5 (IEC 101 serial telecontrol, IEC 102 integrated totals, IEC 103 protection equipment, IEC 104 over TCP/IP), IEC 61850 (MMS, GOOSE and Sampled Values), Siemens S7, OpenADR, OCPP, DNP3 (IEEE 1815), IEEE 2030.5 (CSIP, CSIP-AUS), EtherNet/IP (CIP), PROFINET IO, CANopen (CiA 301, CiA 302, LSS, CiA 402, CANopen FD) the CAN bus it runs on (CAN FD, CAN XL, ISO-TP), KNX (KNXnet/IP, KNX IP Secure, KNX Data Secure) and Beckhoff ADS (TwinCAT, AMS, Secure ADS, ADS over MQTT), plus libraries for the information models carried over them: SunSpec Modbus and the IEC 61850 information model (NSD), and for Sparkplug B, the application profile for industrial data over MQTT. It also ships desktop apps (SunSpec Explorer, Modbus Trace Explorer, IEC 61850 Explorer), OT network visibility (LAN Tracker) and protocol detection (otprobe), and every CLI installs with one line from get.otfabric.io. Built by people and AI agents together.';

export const absolute = (path: string) => new URL(path, site.url).href;

/**
 * The <title> text: "Page | OT Fabric", but without the site name when that would push the title past
 * what search results show (about 60 characters), so long post titles are not cut off mid-phrase.
 */
export const withSiteName = (title: string, max = 65) => {
	const full = `${title} | ${site.name}`;
	return full.length <= max ? full : title;
};

/**
 * The meta description search engines show: whole sentences up to about 160 characters. Pages keep
 * their longer description for social cards, JSON-LD and the visible lead.
 */
export function searchSnippet(text: string, max = 160) {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (clean.length <= max) return clean;
	let out = '';
	for (const sentence of clean.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/)) {
		const next = out ? `${out} ${sentence}` : sentence;
		if (next.length > max) break;
		out = next;
	}
	if (out.length >= 80) return out;
	const cut = clean.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
}

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export const organization = {
	'@type': 'Organization',
	'@id': orgId,
	name: site.name,
	url: `${site.url}/`,
	logo: { '@type': 'ImageObject', url: absolute('/favicon.svg') },
	image: absolute(ogImage.src),
	description: longDescription,
	email: site.email,
	sameAs: [site.github, site.linkedin],
	contactPoint: { '@type': 'ContactPoint', contactType: 'general inquiries', email: site.email, url: `${site.url}/contact/` },
	founder: people.map((p) => ({
		'@type': 'Person',
		name: p.name,
		jobTitle: p.role,
		email: p.email,
		sameAs: [p.linkedin, p.github],
	})),
	knowsAbout: [
		'Operational technology (OT)',
		'Industrial automation',
		'Industrial interoperability',
		'Industrial information models',
		'Modbus',
		'SunSpec Modbus',
		'OPC UA',
		'BACnet',
		'IEC 60870-5-101',
		'IEC 60870-5-102',
		'IEC 60870-5-103',
		'IEC 60870-5-104',
		'IEC 61850',
		'IEC 61850 GOOSE',
		'IEC 61850-9-2 Sampled Values (9-2LE)',
		'MMS (ISO 9506)',
		'IEC 61850 information model',
		'IEC 61850 NSD (IEC 61850-7-7)',
		'IEC 61850 SCL (IEC 61850-6)',
		'Siemens S7',
		'OpenADR',
		'OCPP',
		'DNP3',
		'IEEE 2030.5',
		'Smart Energy Profile 2.0',
		'EtherNet/IP',
		'Common Industrial Protocol (CIP)',
		'PROFINET IO',
		'Media Redundancy Protocol (MRP)',
		'GSDML',
		'CAN bus',
		'CAN FD',
		'CAN XL',
		'ISO-TP (ISO 15765-2)',
		'SocketCAN',
		'DBC',
		'CANopen',
		'CANopen FD',
		'KNX',
		'KNXnet/IP',
		'KNX IP Secure',
		'KNX Data Secure',
		'Beckhoff ADS',
		'TwinCAT',
		'AMS/TCP',
		'Secure ADS',
		'ADS over MQTT',
		'CiA 301',
		'CiA 402',
		'EDS (CiA 306)',
		'Sparkplug B',
		'MQTT',
		'Unified namespace (UNS)',
		'SCADA',
		'Substation automation',
		'Building automation',
		'Distributed energy resources (DER)',
		'Demand response',
		'EV charging',
		'Smart inverters (CSIP, CSIP-AUS)',
		'Factory automation',
		'PLC tag access',
		'OT network visibility',
		'OT protocol fingerprinting',
		'Industrial device simulation',
		'Packet capture analysis',
		'Protocol interoperability testing',
		'OT security',
		'Industrial cybersecurity',
		'IEC 62351',
		'IEC 62443',
		'DNP3 Secure Authentication',
		'BACnet Secure Connect',
		'CIP Security',
		'Modbus/TCP Security',
		'OPC UA security',
		'OCPP security profiles',
		'Model Context Protocol',
	],
};

export const website = {
	'@type': 'WebSite',
	'@id': websiteId,
	name: site.name,
	url: `${site.url}/`,
	description: site.description,
	inLanguage: 'en',
	publisher: { '@id': orgId },
};

export const orgRef = { '@id': orgId };
export const websiteRef = { '@id': websiteId };

export type Crumb = { name: string; path: string };

export const breadcrumbs = (crumbs: Crumb[]) => ({
	'@type': 'BreadcrumbList',
	itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((crumb, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name: crumb.name,
		item: absolute(crumb.path),
	})),
});

/** Wrap one or more nodes in a JSON-LD graph, safe to inline in a <script> tag. */
export const jsonLd = (...nodes: object[]) =>
	JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
