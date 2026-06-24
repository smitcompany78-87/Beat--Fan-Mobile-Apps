// Mock for react-native-fast-image in Jest tests
import React from 'react';
import { View } from 'react-native';

const FastImage = props => <View {...props} />;

FastImage.priority = {
  low: 'low',
  normal: 'normal',
  high: 'high',
};

FastImage.resizeMode = {
  contain: 'contain',
  cover: 'cover',
  stretch: 'stretch',
  center: 'center',
};

FastImage.preload = jest.fn();

export default FastImage;
