import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	return {
		title: 'Viewing Profile'
	};
};

export const prerender = false;
