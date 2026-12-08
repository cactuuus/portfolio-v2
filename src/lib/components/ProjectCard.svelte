<script lang="ts">
	import { asset } from '$app/paths';
	import type { Project, GithubRepoStats } from '$lib/types';
	import { makeGithubUrl, relativeTime } from '$lib/helpers';
	import { GITHUB_USERNAME } from '$lib/config';
	import NormalLink from './NormalLink.svelte';
	import CopyableCommand from './CopyableCommand.svelte';
	import StarIcon from '~icons/lucide/star';
	import GitForkIcon from '~icons/lucide/git-fork';
	import CircleDotIcon from '~icons/lucide/circle-dot';

	let {
		project,
		githubStats,
		githubLoaded
	}: {
		project: Project;
		githubStats?: GithubRepoStats;
		githubLoaded: boolean;
	} = $props();

	// Derived state for the "last updated" label, used to handle errors gracefully.
	const updatedAtLabel = $derived.by<string>(() => {
		if (!githubStats) return 'last updated <unknown>';
		try {
			if (githubStats?.archived) return 'archived';
			else return `last updated ${relativeTime(githubStats.pushedAt)}`;
		} catch (e) {
			console.error('Error parsing date:', e);
			return 'last updated <unknown>';
		}
	});
</script>

<div class="card overflow-hidden border border-base-content/10 bg-base-200 shadow-sm md:card-side">
	<div class="relative shrink-0 bg-base-content/10 md:w-xs">
		{#if project.previewImage}
			<figure class="h-full w-full">
				<img
					loading="lazy"
					class="aspect-video object-cover"
					src={asset(project.previewImage)}
					alt={project.title}
				/>
			</figure>
		{:else}
			<div class="flex h-full w-full items-center justify-center">
				<span class="text-faint py-4 font-mono text-sm">No preview available</span>
			</div>
		{/if}
	</div>
	<div class="card-body px-4 py-2">
		<div>
			<h4 class="card-title font-mono text-lg font-semibold">
				{project.title}
			</h4>

			<div class="mb-1 flex flex-wrap items-center gap-2">
				{#if project.access}
					{#if project.access.kind === 'link'}
						<NormalLink
							link={{
								label: project.access.label,
								url: project.access.value,
								newTab: true,
								ownAsset: false
							}}
						/>
					{:else if project.access.kind === 'command'}
						<CopyableCommand command={project.access.value} />
					{/if}
				{/if}
			</div>
		</div>

		<p class="mb-1 grow-0 text-sm text-base-content/80">
			{project.description}
		</p>

		<div class="mb-1 flex grow flex-wrap gap-2">
			{#each project.tags as tag (tag)}
				<span class="badge badge-sm badge-neutral">{tag}</span>
			{/each}
		</div>

		{#if project.ghRepoName}
			<div class="text-faint flex flex-wrap items-baseline gap-3">
				<NormalLink
					link={{
						label: 'GitHub',
						url: makeGithubUrl(GITHUB_USERNAME, project.ghRepoName),
						newTab: true,
						ownAsset: false
					}}
				/>
				<div class="flex grow items-baseline justify-end gap-2 font-mono text-xs">
					{#if githubStats}
						<div class="tooltip flex items-baseline gap-1 tooltip-info" aria-label="GitHub Stars">
							<div class="tooltip-content">
								<span>GitHub Stars</span>
							</div>
							<StarIcon class="h-2 w-2" />
							<span class="pointer-events-none">{githubStats.stars}</span>
						</div>
						<div class="tooltip flex items-baseline gap-1 tooltip-info" aria-label="GitHub Forks">
							<div class="tooltip-content">
								<span>GitHub Forks</span>
							</div>
							<GitForkIcon class="h-2 w-2" />
							<span class="pointer-events-none">{githubStats.forks}</span>
						</div>
						<div
							class="tooltip flex items-baseline gap-1 tooltip-info"
							aria-label="Open Issues and Pull Requests"
						>
							<div class="tooltip-content max-w-50">
								<span>Open Issues and Pull Requests</span>
							</div>
							<CircleDotIcon class="h-2 w-2" />
							<span class="pointer-events-none">{githubStats.openIssuesAndPRs}</span>
						</div>
						<span class="ml-2">{updatedAtLabel}</span>
					{:else if !githubLoaded}
						<span class="animate-pulse">loading GitHub data...</span>
					{:else}
						<!-- if loaded and still missing data, show error -->
						<span class="text-error">&lt;failed to load GitHub data&gt;</span>
					{/if}
				</div>
			</div>
		{/if}
	</div>
</div>
