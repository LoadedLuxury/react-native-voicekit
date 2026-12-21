"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _configPlugins = require("@expo/config-plugins");
const DEFAULT_MICROPHONE_PERMISSION = 'Allow $(PRODUCT_NAME) to access the microphone to recognize your voice.';
const DEFAULT_SPEECH_RECOGNITION_PERMISSION = 'Allow $(PRODUCT_NAME) to securely recognize your voice.';
const withIosPermissions = (config, {
  microphonePermission,
  speechRecognitionPermission
} = {}) => {
  return (0, _configPlugins.withInfoPlist)(config, newConfig => {
    if (microphonePermission !== false) {
      newConfig.modResults.NSMicrophoneUsageDescription = microphonePermission || newConfig.modResults.NSMicrophoneUsageDescription || DEFAULT_MICROPHONE_PERMISSION;
    }
    if (speechRecognitionPermission !== false) {
      newConfig.modResults.NSSpeechRecognitionUsageDescription = speechRecognitionPermission || newConfig.modResults.NSSpeechRecognitionUsageDescription || DEFAULT_SPEECH_RECOGNITION_PERMISSION;
    }
    return newConfig;
  });
};
const withAndroidPermissions = config => {
  return _configPlugins.AndroidConfig.Permissions.withPermissions(config, ['android.permission.RECORD_AUDIO', 'android.permission.MODIFY_AUDIO_SETTINGS']);
};
const withVoiceKit = (config, props = {}) => {
  config = withIosPermissions(config, props ?? {});
  config = withAndroidPermissions(config);
  return config;
};
var _default = exports.default = withVoiceKit;
//# sourceMappingURL=index.js.map