import React from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import ServicesScreen from './ServicesScreen';

const ServicesScreenWrapper = (props) => {
  return (
    <BottomSheetModalProvider>
      <ServicesScreen {...props} />
    </BottomSheetModalProvider>
  );
};

export default ServicesScreenWrapper;
