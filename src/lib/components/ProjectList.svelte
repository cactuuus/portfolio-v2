<script lang="ts">
	import type { Project, GithubRepoStats } from '$lib/types';
	import { withMinDelay } from '$lib/helpers';
	import ProjectCard from './ProjectCard.svelte';

	let { projects }: { projects: Project[] } = $props();
	const MIN_LOADING_TIME = 300; // ms

	let githubStats = $state<Record<string, GithubRepoStats>>({});
	let githubLoaded = $state(false);

	$effect(() => {
		const startedAt = Date.now();
		const githubPromise = fetch('/api/github').then((r) => (r.ok ? r.json() : Promise.reject()));
		withMinDelay(githubPromise, startedAt, MIN_LOADING_TIME)
			.then((data: Record<string, GithubRepoStats>) => {
				githubStats = data;
			})
			.catch(() => {
				console.error('Failed to fetch GitHub stats');
			})
			.finally(() => {
				githubLoaded = true;
			});
	});
</script>

<div>
	<h3 class="mb-4 px-2 text-center font-mono text-xl font-bold">Personal Projects</h3>
	<div class="flex flex-col gap-8">
		{#each projects as project (project.slug)}
			<ProjectCard {project} githubStats={githubStats[project.slug]} {githubLoaded} />
		{/each}
	</div>
</div>
