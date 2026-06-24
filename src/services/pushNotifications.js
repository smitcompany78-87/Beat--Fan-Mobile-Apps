/**
 * Push Notifications Service
 * Handle push notifications
 */

import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { Platform } from 'react-native';

/**
 * Configure push notifications
 */
export const configurePushNotifications = () => {
  PushNotification.configure({
    // (required) Called when a remote or local notification is opened
    onNotification: function (notification) {
      // Process the notification
      console.log('Notification:', notification);

      // Required on iOS only
      if (Platform.OS === 'ios') {
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      }
    },

    // (optional) Called when Token is generated
    onRegister: function (token) {
      console.log('TOKEN:', token);
      // Send token to server
    },

    // (optional) Called when Registered Action is pressed and android:launchMode="singleTask"
    onAction: function (notification) {
      console.log('ACTION:', notification.action);
      console.log('NOTIFICATION:', notification);
    },

    // (optional) Called when the user fails to register for remote notifications
    onRegistrationError: function (err) {
      console.error(err.message, err);
    },

    // iOS only
    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },

    popInitialNotification: true,

    requestPermissions: Platform.OS === 'ios',
  });
};

/**
 * Create notification channel (Android)
 */
export const createNotificationChannel = () => {
  if (Platform.OS === 'android') {
    PushNotification.createChannel(
      {
        channelId: 'beatfan-channel', // (required)
        channelName: 'Beat Fan Notifications', // (required)
        channelDescription: 'Beat Fan push notifications', // (optional) default: undefined
        playSound: true, // (optional) default: true
        soundName: 'default', // (optional) See 'soundName' parameter of 'localNotification' function
        importance: 4, // (optional) default: 4. Int value of the Android notification importance
        vibrate: true, // (optional) default: true. Creates the vibration pattern if set to true
      },
      created => console.log(`createChannel returned '${created}'`), // (optional) callback returns whether the channel was created, false means already exists.
    );
  }
};

/**
 * Show local notification
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 */
export const showLocalNotification = (title, message) => {
  PushNotification.localNotification({
    // (optional) Called when the user taps on the notification
    title: title,
    message: message,
    playSound: true,
    soundName: 'default',
  });
};

/**
 * Schedule a notification
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 * @param {Date} date - Date to trigger notification
 */
export const scheduleNotification = (title, message, date) => {
  PushNotification.localNotificationSchedule({
    date: date,
    title: title,
    message: message,
    playSound: true,
    soundName: 'default',
  });
};

/**
 * Cancel all notifications
 */
export const cancelAllNotifications = () => {
  PushNotification.cancelAllLocalNotifications();
};

/**
 * Get delivered notifications
 * @param {function} callback - Callback function
 */
export const getDeliveredNotifications = callback => {
  PushNotification.getDeliveredNotifications(callback);
};

export default {
  configurePushNotifications,
  createNotificationChannel,
  showLocalNotification,
  scheduleNotification,
  cancelAllNotifications,
  getDeliveredNotifications,
};
