"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  useVoice: true,
  VoiceErrorCode: true,
  VoiceError: true,
  VoiceKit: true
};
Object.defineProperty(exports, "VoiceError", {
  enumerable: true,
  get: function () {
    return _voiceError.default;
  }
});
Object.defineProperty(exports, "VoiceErrorCode", {
  enumerable: true,
  get: function () {
    return _native.NativeVoiceErrorCode;
  }
});
Object.defineProperty(exports, "VoiceKit", {
  enumerable: true,
  get: function () {
    return _voiceKit.default;
  }
});
Object.defineProperty(exports, "useVoice", {
  enumerable: true,
  get: function () {
    return _useVoice.useVoice;
  }
});
var _main = require("./types/main");
Object.keys(_main).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _main[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _main[key];
    }
  });
});
var _useVoice = require("./hooks/use-voice");
var _native = require("./types/native");
var _voiceError = _interopRequireDefault(require("./utils/voice-error"));
var _voiceKit = _interopRequireDefault(require("./voice-kit"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
//# sourceMappingURL=index.js.map