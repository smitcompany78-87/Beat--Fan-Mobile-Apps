/**
 * Warm customer RTK Query cache during splash / login (subscribe: false).
 */

import { store } from '../../store';
import { customerApi } from './customerApi';

/**
 * @param {string} [logLabel] - Context for debug logs (e.g. "Splash", "Post-login")
 * @returns {Promise<unknown>[]} Dispatched initiate promises
 */
export const prefetchCustomerBootstrap = (logLabel = 'bootstrap') => {
  const endpoints = [];

  if (customerApi?.endpoints?.getAllEvents) {
    endpoints.push(
      store.dispatch(
        customerApi.endpoints.getAllEvents.initiate(undefined, {
          subscribe: false,
        }),
      ),
    );
  }

  if (customerApi?.endpoints?.getAllServices) {
    endpoints.push(
      store.dispatch(
        customerApi.endpoints.getAllServices.initiate(undefined, {
          subscribe: false,
        }),
      ),
    );
  }

  if (endpoints.length > 0) {
    console.log(
      `➡️ ${logLabel}: Pre-fetching ${endpoints.length} customer APIs (subscribe: false)`,
    );
  }

  return endpoints;
};
