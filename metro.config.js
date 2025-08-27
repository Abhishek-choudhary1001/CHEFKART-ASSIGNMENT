const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

const config = {
  watchFolders: [],
  // Ignore problematic native build directories
  resolver: {
    ...defaultConfig.resolver,
    blockList: [
      /android[/\\]\.cxx[/\\].*/,    // Ignore .cxx folder
      /android[/\\]build[/\\].*/,    // Ignore build folder
      /ios[/\\]build[/\\].*/,        // Ignore iOS build folder
    ],
  },
};

module.exports = mergeConfig(defaultConfig, config);
