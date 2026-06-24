module.exports = {
  preset: 'react-native',
  moduleFileExtensions: ['js', 'jsx', 'json', 'node'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
  moduleNameMapper: {
    // Mock video files
    '\\.(mov|mp4|avi|webm)$': '<rootDir>/__mocks__/fileMock.js',
    // Mock react-native-video
    'react-native-video': '<rootDir>/__mocks__/react-native-video.js',
    // Mock react-native-fast-image
    'react-native-fast-image': '<rootDir>/__mocks__/react-native-fast-image.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|react-native-video|react-native-fast-image|@react-native|@react-navigation)/)',
  ],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
