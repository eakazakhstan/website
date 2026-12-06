import type { APIRoute } from 'astro';
import { site, activeSocials } from '../data/site';
import { getEvents } from '../lib/events';

/** Plain-text site summary for AI tools (https://llmstxt.org). */
export const GET: APIRoute = async () => {
	const { upcoming } = await getEvents();
	const url = (path: string) => new URL(path, site.url).href;

	const events = upcoming.length
		? upcoming.map((e) => `- [${e.data.title}](${url(`/events/${e.id}/`)}): ${e.data.summary}`).join('\n')
		: `- No events scheduled yet. The first meetups in ${site.city} are planned for ${site.launch}.`;

	const contact = [
		site.contact.email && `- Email: ${site.contact.email}`,
		...activeSocials.map((s) => `- ${s.label}: ${s.href}`),
	]
		.filter(Boolean)
		.join('\n');

	const body = `# ${site.name}

> ${site.description}

${site.name} (${site.shortName}) is a new, volunteer-run local effective altruism group based in ${site.city}, Kazakhstan. It has not launched yet: the first meetups are planned for ${site.launch}. Everyone is welcome and no background is needed.

## Pages

- [Home](${url('/')}): what the group is and what it plans to offer
- [What is effective altruism?](${url('/about/')}): an introduction to effective altruism, its principles and cause areas
- [Events](${url('/events/')}): upcoming and past events
- [Get involved](${url('/get-involved/')}): ways to take part, frequently asked questions and contact details

## Upcoming events

${events}

## Contact

${contact}

## Optional

- [effectivealtruism.org](https://www.effectivealtruism.org/): the global effective altruism community
- [EA Virtual Programs](https://www.effectivealtruism.org/virtual-programs): the free online Introductory Program
`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
