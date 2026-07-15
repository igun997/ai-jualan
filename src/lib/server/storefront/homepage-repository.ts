import { homepageFixture } from '$lib/components/storefront/homepage/fixtures';
import type { HomepageData } from '$lib/components/storefront/homepage/types';

export interface HomepageRepository {
	getHomepage(): Promise<HomepageData>;
}

const fixtureHomepageRepository: HomepageRepository = {
	async getHomepage() {
		return homepageFixture;
	}
};

export const getHomepage = () => fixtureHomepageRepository.getHomepage();
