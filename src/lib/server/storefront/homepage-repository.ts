import { createHomepageFixture } from '$lib/components/storefront/homepage/fixtures';
import type { HomepageData } from '$lib/components/storefront/homepage/types';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';

export interface HomepageRepository {
	getHomepage(locale: StorefrontLocale): Promise<HomepageData>;
}

const fixtureHomepageRepository: HomepageRepository = {
	async getHomepage(locale) {
		return createHomepageFixture(locale);
	}
};

export const getHomepage = (locale: StorefrontLocale) =>
	fixtureHomepageRepository.getHomepage(locale);
