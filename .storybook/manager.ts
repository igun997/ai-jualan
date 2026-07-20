import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
	theme: create({
		base: 'light',
		brandTitle: 'Svelte Shopframe · Storefront System',
		brandUrl: 'https://github.com/igun997/ai-jualan',
		brandImage: '/brand/svelte-shopframe-logo.png',
		colorPrimary: '#2d2926',
		colorSecondary: '#c9873a',
		appBg: '#f7f4ef',
		appContentBg: '#fffdf9',
		appBorderColor: '#ded8cf',
		appBorderRadius: 10,
		fontBase: 'Inter Variable, sans-serif',
		fontCode: 'ui-monospace, SFMono-Regular, monospace',
		textColor: '#2d2926',
		textInverseColor: '#f7f4ef',
		barTextColor: '#665f59',
		barSelectedColor: '#2d2926',
		barBg: '#f7f4ef',
		inputBg: '#fffdf9',
		inputBorder: '#ded8cf',
		inputTextColor: '#2d2926'
	})
});
