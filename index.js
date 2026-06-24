/**
 * @format
 */

import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Simple bootstrap wrapper to catch synchronous module-load errors and print full stack
try {
  AppRegistry.registerComponent(appName, () => App);
} catch (err) {
  // eslint-disable-next-line no-console
  console.error(
    '[bootstrap] fatal error during registerComponent:',
    err && err.stack ? err.stack : err,
  );
  // Re-throw so Metro/devtools still show the redbox
  throw err;
}
