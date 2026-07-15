import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
	stories: ['../src/**/*.stories.@(js|ts|svelte)'],
	addons: ['@storybook/addon-svelte-csf'],
	framework: '@storybook/sveltekit',
	managerHead: (head) => `${head}<link rel="icon" type="image/svg+xml" href="/aijualan-mark.svg" />`
};
export default config;
