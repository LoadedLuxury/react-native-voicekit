"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactNative = require("react-native");
var _voiceError = _interopRequireDefault(require("./utils/voice-error"));
var _native = require("./types/native");
var _main = require("./types/main");
var _constants = require("./utils/constants");
var _native2 = require("./utils/native");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
// proxy NativeModules.VoiceKit to catch any errors thrown by the native module and wrap them in a VoiceError
const nativeInstance = _reactNative.NativeModules.VoiceKit ? (0, _native2.createProxiedNativeModule)(_reactNative.NativeModules.VoiceKit) : new Proxy({}, {
  get() {
    throw new Error(_constants.LINKING_ERROR);
  }
});
const nativeEmitter = new _reactNative.NativeEventEmitter(_reactNative.NativeModules.VoiceKitEventEmitter);
class RNVoiceKit {
  listeners = {};
  constructor() {
    for (const event of Object.values(_main.VoiceEvent)) {
      nativeEmitter.addListener(`RNVoiceKit.${event}`, (...arguments_) => {
        const eventListeners = this.listeners[event];
        if (eventListeners) {
          if (event === _main.VoiceEvent.Error) {
            // Convert the error map back to a VoiceError object
            const errorData = arguments_[0];
            const voiceError = new _voiceError.default(errorData.message, errorData.code);
            for (const listener of eventListeners) {
              listener(voiceError);
            }
          } else {
            for (const listener of eventListeners) {
              listener(...arguments_);
            }
          }
        }
      });
    }
  }

  /**
   * Starts listening for speech.
   *
   * @param options - The options to start listening with.
   */
  async startListening(options) {
    const defaultOptions = {
      locale: 'en-US',
      mode: _main.VoiceMode.Continuous,
      silenceTimeoutMs: 1000,
      muteAndroidBeep: false,
      useOnDeviceRecognizer: false
    };
    await nativeInstance.startListening({
      ...defaultOptions,
      ...options
    });
  }

  /**
   * Stops listening for speech.
   */
  async stopListening() {
    await nativeInstance.stopListening();
  }

  /**
   * Checks if a speech recognizer is available on the device.
   *
   * @returns Whether a speech recognizer is available.
   */
  async isAvailable() {
    return await nativeInstance.isSpeechRecognitionAvailable();
  }

  /**
   * Gets the list of supported locales for speech recognition. On Android, this gets the list of supported locales for
   * the on-device speech recognizer. Note that this does not check if the model is installed already. Use
   * `isOnDeviceModelInstalled()` to check if the model for a given locale is installed before using it.
   * Does not work on Android versions below 13 and will return an empty array for those versions.
   *
   * @returns The list of supported locales.
   */
  async getSupportedLocales() {
    return await nativeInstance.getSupportedLocales();
  }

  /**
   * Checks if the on-device speech recognizer model for the given locale is installed. If it is not, use
   * `downloadOnDeviceModel()` to download it. Only works on Android 13+.
   * Does not have any effect on iOS and will simply check if the locale is supported.
   *
   * @param locale - The locale to check.
   * @returns Whether the model is installed.
   */
  async isOnDeviceModelInstalled(locale) {
    if (_reactNative.Platform.OS === 'ios') {
      const supportedLocales = await this.getSupportedLocales();
      return supportedLocales.includes(locale);
    }
    return await nativeInstance.isOnDeviceModelInstalled(locale);
  }

  /**
   * Downloads the on-device speech recognizer model for the given locale. Only works on Android 13+.
   * When the download was successfully started, the promise will resolve with a `started` status.
   * On Android 14+,you can listen to the `VoiceEvent.ModelDownloadProgress` event to track the download progress.
   * Does not have any effect on iOS and will simply return a `started` status if the locale is supported, or throw
   * an error if it is not.
   *
   * @returns The status of the model download and whether download progress is available via the
   * `VoiceEvent.ModelDownloadProgress` event.
   */
  async downloadOnDeviceModel(locale) {
    if (_reactNative.Platform.OS === 'ios') {
      const supportedLocales = await this.getSupportedLocales();
      if (supportedLocales.includes(locale)) {
        return {
          status: _main.VoiceModelDownloadStatus.Started,
          progressAvailable: false
        };
      } else {
        throw new _voiceError.default('Locale is not supported', _native.NativeVoiceErrorCode.INVALID_STATE); // TODO: better code
      }
    }
    return await nativeInstance.downloadOnDeviceModel(locale);
  }
  addListener(event, listener) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
  }
  removeListener(event, listener) {
    const eventListeners = this.listeners[event];
    if (eventListeners) {
      this.listeners[event] = eventListeners.filter(l => l !== listener);
    }
  }
}
var _default = exports.default = new RNVoiceKit();
//# sourceMappingURL=voice-kit.js.map