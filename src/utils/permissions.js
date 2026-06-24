/**
 * Permission Handling Utility
 * Comprehensive permission management for Android
 */

import { Platform, PermissionsAndroid, Alert, Linking } from 'react-native';

// Permission statuses
export const PERMISSION_STATUS = {
  GRANTED: 'granted',
  DENIED: 'denied',
  NEVER_ASK_AGAIN: 'never_ask_again',
  NOT_AVAILABLE: 'not_available',
};

/**
 * Check if a permission is granted
 */
export const checkPermission = async permission => {
  if (Platform.OS !== 'android') return PERMISSION_STATUS.GRANTED;

  try {
    const result = await PermissionsAndroid.check(permission);
    return result ? PERMISSION_STATUS.GRANTED : PERMISSION_STATUS.DENIED;
  } catch (error) {
    console.error('Error checking permission:', error);
    return PERMISSION_STATUS.NOT_AVAILABLE;
  }
};

/**
 * Check multiple permissions
 */
export const checkMultiplePermissions = async permissions => {
  if (Platform.OS !== 'android') {
    return permissions.reduce((acc, perm) => ({ ...acc, [perm]: PERMISSION_STATUS.GRANTED }), {});
  }

  try {
    // Filter out undefined/null permissions
    const validPermissions = permissions.filter(p => p != null);

    if (validPermissions.length === 0) {
      return permissions.reduce((acc, perm) => ({ ...acc, [perm]: PERMISSION_STATUS.GRANTED }), {});
    }

    // Check if checkMultiple is available
    if (typeof PermissionsAndroid.checkMultiple === 'function') {
      const results = await PermissionsAndroid.checkMultiple(validPermissions);
      return Object.keys(results).reduce((acc, perm) => ({
        ...acc,
        [perm]: results[perm] ? PERMISSION_STATUS.GRANTED : PERMISSION_STATUS.DENIED,
      }), {});
    } else {
      // Fallback: check permissions individually
      const results = {};
      for (const perm of validPermissions) {
        try {
          const granted = await PermissionsAndroid.check(perm);
          results[perm] = granted ? PERMISSION_STATUS.GRANTED : PERMISSION_STATUS.DENIED;
        } catch (err) {
          results[perm] = PERMISSION_STATUS.NOT_AVAILABLE;
        }
      }
      return results;
    }
  } catch (error) {
    console.error('Error checking multiple permissions:', error);
    // Fallback: check permissions individually
    const results = {};
    for (const perm of permissions) {
      if (perm == null) continue;
      try {
        const granted = await PermissionsAndroid.check(perm);
        results[perm] = granted ? PERMISSION_STATUS.GRANTED : PERMISSION_STATUS.DENIED;
      } catch (err) {
        results[perm] = PERMISSION_STATUS.NOT_AVAILABLE;
      }
    }
    return results;
  }
};

/**
 * Request a single permission
 */
export const requestPermission = async (permission, options = {}) => {
  if (Platform.OS !== 'android') return PERMISSION_STATUS.GRANTED;

  try {
    const result = await PermissionsAndroid.request(permission, {
      title: options.title || 'Permission Required',
      message: options.message || 'This app needs permission to continue.',
      buttonPositive: options.buttonPositive || 'OK',
      buttonNegative: options.buttonNegative || 'Cancel',
    });

    if (result === PermissionsAndroid.RESULTS.GRANTED) {
      return PERMISSION_STATUS.GRANTED;
    } else if (result === PermissionsAndroid.RESULTS.DENIED) {
      return PERMISSION_STATUS.DENIED;
    } else if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      return PERMISSION_STATUS.NEVER_ASK_AGAIN;
    }
    return PERMISSION_STATUS.DENIED;
  } catch (error) {
    console.error('Error requesting permission:', error);
    return PERMISSION_STATUS.NOT_AVAILABLE;
  }
};

/**
 * Request multiple permissions
 */
export const requestMultiplePermissions = async (permissions, options = {}) => {
  if (Platform.OS !== 'android') {
    return permissions.reduce((acc, perm) => ({ ...acc, [perm]: PERMISSION_STATUS.GRANTED }), {});
  }

  try {
    // Filter out undefined/null permissions
    const validPermissions = permissions.filter(p => p != null);

    if (validPermissions.length === 0) {
      return permissions.reduce((acc, perm) => ({ ...acc, [perm]: PERMISSION_STATUS.GRANTED }), {});
    }

    // Check if requestMultiple is available
    if (typeof PermissionsAndroid.requestMultiple === 'function') {
      const results = await PermissionsAndroid.requestMultiple(validPermissions, options);
      return Object.keys(results).reduce((acc, perm) => {
        if (results[perm] === PermissionsAndroid.RESULTS.GRANTED) {
          return { ...acc, [perm]: PERMISSION_STATUS.GRANTED };
        } else if (results[perm] === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
          return { ...acc, [perm]: PERMISSION_STATUS.NEVER_ASK_AGAIN };
        }
        return { ...acc, [perm]: PERMISSION_STATUS.DENIED };
      }, {});
    } else {
      // Fallback: request permissions individually
      const results = {};
      for (const perm of validPermissions) {
        try {
          const result = await PermissionsAndroid.request(perm, options);
          if (result === PermissionsAndroid.RESULTS.GRANTED) {
            results[perm] = PERMISSION_STATUS.GRANTED;
          } else if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            results[perm] = PERMISSION_STATUS.NEVER_ASK_AGAIN;
          } else {
            results[perm] = PERMISSION_STATUS.DENIED;
          }
        } catch (err) {
          results[perm] = PERMISSION_STATUS.NOT_AVAILABLE;
        }
      }
      return results;
    }
  } catch (error) {
    console.error('Error requesting multiple permissions:', error);
    // Fallback: request permissions individually
    const results = {};
    for (const perm of permissions) {
      if (perm == null) continue;
      try {
        const result = await PermissionsAndroid.request(perm, options);
        if (result === PermissionsAndroid.RESULTS.GRANTED) {
          results[perm] = PERMISSION_STATUS.GRANTED;
        } else if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
          results[perm] = PERMISSION_STATUS.NEVER_ASK_AGAIN;
        } else {
          results[perm] = PERMISSION_STATUS.DENIED;
        }
      } catch (err) {
        results[perm] = PERMISSION_STATUS.NOT_AVAILABLE;
      }
    }
    return results;
  }
};

/**
 * Open app settings to enable permissions manually
 */
export const openAppSettings = () => {
  try {
    Linking.openSettings();
  } catch (error) {
    console.error('Error opening settings:', error);
  }
};

/**
 * Show alert to guide user to settings
 */
export const showPermissionAlert = (title, message, onOpenSettings, onCancel) => {
  Alert.alert(
    title,
    message,
    [
      {
        text: 'Cancel',
        onPress: onCancel,
        style: 'cancel',
      },
      {
        text: 'Open Settings',
        onPress: onOpenSettings,
      },
    ],
    { cancelable: false }
  );
};

/**
 * Check and request storage permissions for Android 13+
 */
export const checkAndRequestStoragePermissions = async () => {
  if (Platform.OS !== 'android') return true;

  try {
    // For Android 13+ (API 33+), use granular media permissions
    if (Platform.Version >= 33) {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
      ];

      const statuses = await checkMultiplePermissions(permissions);
      const allGranted = Object.values(statuses).every(
        status => status === PERMISSION_STATUS.GRANTED
      );

      if (allGranted) return true;

      // Check if any are "never ask again"
      const neverAskAgain = Object.entries(statuses).some(
        ([perm, status]) => status === PERMISSION_STATUS.NEVER_ASK_AGAIN
      );

      if (neverAskAgain) {
        return {
          success: false,
          neverAskAgain: true,
          message: 'Please enable storage permissions in app settings',
        };
      }

      // Request permissions
      const grantedStatuses = await requestMultiplePermissions(permissions, {
        title: 'Storage Permission',
        message: 'App needs access to your photos and videos to upload images.',
        buttonPositive: 'Allow',
        buttonNegative: 'Deny',
      });

      const allNowGranted = Object.values(grantedStatuses).every(
        status => status === PERMISSION_STATUS.GRANTED
      );

      if (allNowGranted) return true;

      // Check if denied permanently
      const stillNeverAskAgain = Object.entries(grantedStatuses).some(
        ([perm, status]) => status === PERMISSION_STATUS.NEVER_ASK_AGAIN
      );

      if (stillNeverAskAgain) {
        return {
          success: false,
          neverAskAgain: true,
          message: 'Permission denied. Please enable in app settings.',
        };
      }

      return {
        success: false,
        neverAskAgain: false,
        message: 'Permission denied. Please try again.',
      };
    } else {
      // For Android 12 and below, use the old storage permission
      const permission = PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;
      const status = await checkPermission(permission);

      if (status === PERMISSION_STATUS.GRANTED) return true;

      if (status === PERMISSION_STATUS.NEVER_ASK_AGAIN) {
        return {
          success: false,
          neverAskAgain: true,
          message: 'Please enable storage permission in app settings',
        };
      }

      const result = await requestPermission(permission, {
        title: 'Storage Permission',
        message: 'App needs access to your files to upload images.',
        buttonPositive: 'Allow',
        buttonNegative: 'Deny',
      });

      if (result === PERMISSION_STATUS.GRANTED) return true;

      if (result === PERMISSION_STATUS.NEVER_ASK_AGAIN) {
        return {
          success: false,
          neverAskAgain: true,
          message: 'Permission denied. Please enable in app settings.',
        };
      }

      return {
        success: false,
        neverAskAgain: false,
        message: 'Permission denied. Please try again.',
      };
    }
  } catch (error) {
    console.error('Error checking/requesting storage permissions:', error);
    return {
      success: false,
      neverAskAgain: false,
      message: 'Error checking permissions.',
    };
  }
};

/**
 * Check and request camera permission
 */
export const checkAndRequestCameraPermission = async () => {
  if (Platform.OS !== 'android') return true;

  try {
    const permission = PermissionsAndroid.PERMISSIONS.CAMERA;
    const status = await checkPermission(permission);

    if (status === PERMISSION_STATUS.GRANTED) return true;

    if (status === PERMISSION_STATUS.NEVER_ASK_AGAIN) {
      return {
        success: false,
        neverAskAgain: true,
        message: 'Please enable camera permission in app settings',
      };
    }

    const result = await requestPermission(permission, {
      title: 'Camera Permission',
      message: 'App needs access to your camera to take photos.',
      buttonPositive: 'Allow',
      buttonNegative: 'Deny',
    });

    if (result === PERMISSION_STATUS.GRANTED) return true;

    if (result === PERMISSION_STATUS.NEVER_ASK_AGAIN) {
      return {
        success: false,
        neverAskAgain: true,
        message: 'Permission denied. Please enable in app settings.',
      };
    }

    return {
      success: false,
      neverAskAgain: false,
      message: 'Permission denied. Please try again.',
    };
  } catch (error) {
    console.error('Error checking/requesting camera permission:', error);
    return {
      success: false,
      neverAskAgain: false,
      message: 'Error checking permission.',
    };
  }
};

/**
 * Request all required permissions at app startup
 */
export const requestRequiredPermissionsAtStartup = async () => {
  if (Platform.OS !== 'android') return true;

  try {
    const permissions = [];

    // Add camera permission
    permissions.push(PermissionsAndroid.PERMISSIONS.CAMERA);

    // Add storage permissions based on Android version
    if (Platform.Version >= 33) {
      permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
      permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO);
    } else {
      permissions.push(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
    }

    const results = await requestMultiplePermissions(permissions, {
      title: 'Required Permissions',
      message: 'Beat Fan needs camera and storage permissions to function properly.',
      buttonPositive: 'Allow All',
      buttonNegative: 'Not Now',
    });

    const allGranted = Object.values(results).every(
      status => status === PERMISSION_STATUS.GRANTED
    );

    if (allGranted) return true;

    const neverAskAgain = Object.entries(results).some(
      ([perm, status]) => status === PERMISSION_STATUS.NEVER_ASK_AGAIN
    );

    return {
      success: allGranted,
      neverAskAgain,
      deniedCount: Object.values(results).filter(status => status !== PERMISSION_STATUS.GRANTED).length,
    };
  } catch (error) {
    console.error('Error requesting startup permissions:', error);
    return {
      success: false,
      neverAskAgain: false,
      message: 'Error requesting permissions.',
    };
  }
};
