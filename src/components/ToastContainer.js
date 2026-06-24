/**
 * Toast Container Component
 * Renders the Toast component with global state management
 */

import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useApp } from '../context/AppContext';
import Toast from './ui/Toast';

const ToastContainer = () => {
  const { toast, onToastHidden } = useApp();

  // Debug logging - only log when toast changes or is visible
  useEffect(() => {
    if (toast.visible) {
      console.log('Toast showing:', { type: toast.type, title: toast.title });
    }
  }, [toast.visible, toast.type, toast.title]);

  return (
    <View
      style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 9999 }}
    >
      <Toast
        visible={toast.visible}
        type={toast.type}
        title={toast.title}
        message={toast.message}
        buttonText={toast.buttonText}
        secondaryButtonText={toast.secondaryButtonText}
        primaryButtonText={toast.primaryButtonText}
        dangerButtonText={toast.dangerButtonText}
        onButtonPress={toast.onButtonPress}
        onSecondaryButtonPress={toast.onSecondaryButtonPress}
        onPrimaryButtonPress={toast.onPrimaryButtonPress}
        onDangerButtonPress={toast.onDangerButtonPress}
        height={toast.height}
        style={toast.style}
        showLoading={toast.showLoading}
        onHidden={onToastHidden}
      />
    </View>
  );
};

export default ToastContainer;
