import { defineEnvVars } from '@sveltejs/kit/hooks';
import * as v from 'valibot';

// NOTE: some of these are set to optional since they won't be available at build time. (aka via Dockerfile build args).

export const variables = defineEnvVars({
	GITHUB_TOKEN: {
		description: 'GitHub personal access token, for authentication with the GitHub API. Nullable.',
		schema: v.optional(v.string())
	}
});
