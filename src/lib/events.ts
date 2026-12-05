import { getCollection, type CollectionEntry } from 'astro:content';

export type EventEntry = CollectionEntry<'events'>;

export async function getEvents() {
	const all = await getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft);
	const now = Date.now();
	const isPast = (e: EventEntry) => (e.data.endDate ?? e.data.date).getTime() < now;
	const upcoming = all.filter((e) => !isPast(e)).sort((a, b) => +a.data.date - +b.data.date);
	const past = all.filter(isPast).sort((a, b) => +b.data.date - +a.data.date);
	return { all, upcoming, past };
}

const TZ = 'Asia/Almaty';

export const formatDay = (d: Date) =>
	new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone: TZ }).format(d);
export const formatMonth = (d: Date) =>
	new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: TZ }).format(d);
export const formatFull = (d: Date) =>
	new Intl.DateTimeFormat('en-GB', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZone: TZ,
	}).format(d);
