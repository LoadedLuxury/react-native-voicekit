"use strict";

/* eslint-disable @typescript-eslint/no-explicit-any */

class VoiceError extends Error {
  constructor(message, code, details) {
    super(message);
    this.code = code;
    this.details = details;
  }
}
export default VoiceError;
//# sourceMappingURL=voice-error.js.map