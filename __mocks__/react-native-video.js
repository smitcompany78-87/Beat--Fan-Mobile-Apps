// Mock for react-native-video
import React from 'react';
import { View } from 'react-native';

const Video = props => {
  // Simulate video ending immediately for tests
  React.useEffect(() => {
    if (props.onEnd) {
      setTimeout(() => props.onEnd(), 100);
    }
  }, []);

  return <View {...props} />;
};

export default Video;
