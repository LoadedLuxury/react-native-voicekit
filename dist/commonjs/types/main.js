"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VoiceModelDownloadStatus = exports.VoiceMode = exports.VoiceEvent = void 0;
let VoiceEvent = exports.VoiceEvent = /*#__PURE__*/function (VoiceEvent) {
  VoiceEvent["Result"] = "result";
  VoiceEvent["PartialResult"] = "partial-result";
  VoiceEvent["AvailabilityChange"] = "availability-change";
  VoiceEvent["ListeningStateChange"] = "listening-state-change";
  VoiceEvent["ModelDownloadProgress"] = "model-download-progress";
  VoiceEvent["VolumeChange"] = "volume-change";
  VoiceEvent["Error"] = "error";
  return VoiceEvent;
}({});
let VoiceMode = exports.VoiceMode = /*#__PURE__*/function (VoiceMode) {
  VoiceMode["Single"] = "single";
  VoiceMode["Continuous"] = "continuous";
  VoiceMode["ContinuousAndStop"] = "continuous-and-stop";
  return VoiceMode;
}({});
let VoiceModelDownloadStatus = exports.VoiceModelDownloadStatus = /*#__PURE__*/function (VoiceModelDownloadStatus) {
  VoiceModelDownloadStatus["Started"] = "started";
  VoiceModelDownloadStatus["Scheduled"] = "scheduled";
  return VoiceModelDownloadStatus;
}({});
//# sourceMappingURL=main.js.map