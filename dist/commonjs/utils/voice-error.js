"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
/* eslint-disable @typescript-eslint/no-explicit-any */

class VoiceError extends Error {
  constructor(message, code, details) {
    super(message);
    this.code = code;
    this.details = details;
  }
}
var _default = exports.default = VoiceError;
//# sourceMappingURL=voice-error.js.map