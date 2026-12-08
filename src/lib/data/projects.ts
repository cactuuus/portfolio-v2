import { ProjectAccessKind, type Project } from '$lib/types';

export const projects: Project[] = [
	{
		slug: 'sudoku',
		title: 'Sudoku',
		previewImage: '/projects/sudoku.avif',
		description:
			'A mobile-first Sudoku web app with thousands of puzzles spanning various levels of difficulty. It works offline once loaded and supports multiplayer rooms with live progress bars.',
		tags: ['Svelte', 'Go', 'PWA', 'Multiplayer'],
		access: {
			kind: ProjectAccessKind.LINK,
			label: 'sudoku.jacopocalvi.com',
			value: 'https://sudoku.jacopocalvi.com/'
		}
	},
	{
		slug: 'fsa-toolkit',
		title: 'FSA Toolkit',
		previewImage: '/projects/fsa-toolkit.avif',
		description:
			'A browser-based editor and simulator for finite state automata, built as my final year project. It is fast, clean, and supports multiple types of automata: deterministic, non-deterministic, and pushdown.',
		tags: ['Svelte', 'TypeScript', 'DaisyUI', 'Automata'],
		access: {
			kind: ProjectAccessKind.LINK,
			label: 'fsa-toolkit.jacopocalvi.com',
			value: 'https://fsa-toolkit.jacopocalvi.com/'
		},
		ghRepoName: 'FSA-simulator'
	},
	{
		slug: 'mise-en-place',
		title: 'Mise en Place',
		previewImage: '/projects/mise.avif',
		description:
			'A recipe manager that imports recipes from other websites and keeps them organized, replacing my endless pile of bookmarked recipes.',
		tags: ['Laravel', 'Filament', 'Vue', 'SQLite', 'Cooking'],
		access: {
			kind: ProjectAccessKind.LINK,
			label: 'mise.jacopocalvi.com',
			value: 'https://mise.jacopocalvi.com/'
		},
		ghRepoName: 'mise-en-place'
	},
	{
		slug: 'drip',
		title: 'Drip',
		previewImage: '/projects/drip.avif',
		description:
			'A coffee-themed 3D site built for a university Web 3D module. The models were made in Blender and are rendered in the browser with Three.js.',
		tags: ['TypeScript', 'Three.js', 'Blender', '3D Modeling'],
		access: {
			kind: ProjectAccessKind.LINK,
			label: 'drip.jacopocalvi.com',
			value: 'https://drip.jacopocalvi.com/'
		},
		ghRepoName: 'drip'
	},
	{
		slug: 'chess-sh',
		title: 'Chess-sh',
		previewImage: '/projects/chess-sh.avif',
		description:
			'A multiplayer chess game played in the terminal over SSH, using your SSH key instead of a sign-up. No longer hosted, but the source is on GitHub.',
		tags: ['Go', 'SSH', 'SQLite', 'Multiplayer', 'Terminal'],
		ghRepoName: 'chess-sh'
	},
	{
		slug: 'leet',
		title: 'Leet',
		description:
			'A Go CLI for practicing LeetCode problems locally. It fetches problems, runs tests and submits solutions from your own editor, with customizable code templates.',
		tags: ['Go', 'CLI', 'LeetCode'],
		ghRepoName: 'leet'
	},
	{
		slug: 'ricks-ranch',
		title: "Rick's Ranch",
		previewImage: '/projects/ricks-ranch.avif',
		description:
			'A short retro shooter with deliberately unpredictable controls. Built in Unity (C#) for HackSussex GameJam 2023, where it won “Most Unconventional Controls” and “Best Overall”, then remastered in Godot.',
		tags: ['Godot', 'Unity', 'Game Jam'],
		access: {
			kind: ProjectAccessKind.LINK,
			label: 'Play on Itch.io',
			value: 'https://cactuuus.itch.io/ricks-ranch-remastered/'
		},
		ghRepoName: 'ricks-ranch-remastered'
	}
];
