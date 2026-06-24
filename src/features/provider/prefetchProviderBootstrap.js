/**
 * Warm provider RTK Query cache during splash / login (subscribe: false).
 */

import { store } from '../../store';
import { providerApi, DEFAULT_PROVIDER_LIST_PARAMS } from './providerApi';
import { servicesApi, DEFAULT_SERVICE_FILTER } from './servicesApi';

/**
 * @param {string} [logLabel] - Context for debug logs (e.g. "Splash", "Post-login")
 * @returns {Promise<unknown>[]} Dispatched initiate promises
 */
export const prefetchProviderBootstrap = (logLabel = 'bootstrap') => {
  const endpoints = [];

  if (providerApi?.endpoints?.getAllProviders) {
    endpoints.push(
      store.dispatch(
        providerApi.endpoints.getAllProviders.initiate(
          DEFAULT_PROVIDER_LIST_PARAMS,
          { subscribe: false },
        ),
      ),
    );
  }
  if (providerApi?.endpoints?.getAllCategories) {
    endpoints.push(
      store.dispatch(
        providerApi.endpoints.getAllCategories.initiate(undefined, {
          subscribe: false,
        }),
      ),
    );
  }
  if (servicesApi?.endpoints?.getServices) {
    endpoints.push(
      store.dispatch(
        servicesApi.endpoints.getServices.initiate(DEFAULT_SERVICE_FILTER, {
          subscribe: false,
        }),
      ),
    );
  }
  if (servicesApi?.endpoints?.getServiceCategories) {
    endpoints.push(
      store.dispatch(
        servicesApi.endpoints.getServiceCategories.initiate(undefined, {
          subscribe: false,
        }),
      ),
    );
  }

  if (endpoints.length > 0) {
    console.log(
      `➡️ ${logLabel}: Pre-fetching ${endpoints.length} provider APIs (subscribe: false)`,
    );
  }

  return endpoints;
};
