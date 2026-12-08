import type { Profile } from '$lib/types';
import { GITHUB_USERNAME } from '$lib/config';
import { makeGithubUrl } from '$lib/helpers';

export const profile: Profile = {
	name: 'Jacopo Calvi',
	title: 'Hobbyist Developer — UK based',
	description: [
		'Computer Science graduate from the University of Sussex, class of 2026.',
		'I build, fix, and occasionally break things. LeetCode enjoyer, Linux enthusiast, and professional cat-holder.'
	],
	skills: ['TypeScript', 'Svelte', 'Go', 'Python', 'SQL', 'Linux', 'Self-hosting'],
	image: '/profile.avif',
	links: [
		{
			label: 'GitHub',
			url: makeGithubUrl(GITHUB_USERNAME),
			ownAsset: false,
			newTab: true
		},
		{
			label: 'LinkedIn',
			url: `https://www.linkedin.com/in/jacopocalvi/`,
			ownAsset: false,
			newTab: true
		}
	]
};
