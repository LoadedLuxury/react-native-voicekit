"use strict";

export let VoiceEvent = /*#__PURE__*/function (VoiceEvent) {
  VoiceEvent["Result"] = "result";
  VoiceEvent["PartialResult"] = "partial-result";
  VoiceEvent["AvailabilityChange"] = "availability-change";
  VoiceEvent["ListeningStateChange"] = "listening-state-change";
  VoiceEvent["ModelDownloadProgress"] = "model-download-progress";
  VoiceEvent["VolumeChange"] = "volume-change";
  VoiceEvent["Error"] = "error";
  return VoiceEvent;
}({});
export let VoiceMode = /*#__PURE__*/function (VoiceMode) {
  VoiceMode["Single"] = "single";
  VoiceMode["Continuous"] = "continuous";
  VoiceMode["ContinuousAndStop"] = "continuous-and-stop";
  return VoiceMode;
}({});
export let VoiceModelDownloadStatus = /*#__PURE__*/function (VoiceModelDownloadStatus) {
  VoiceModelDownloadStatus["Started"] = "started";
  VoiceModelDownloadStatus["Scheduled"] = "scheduled";
  return VoiceModelDownloadStatus;
}({});
//# sourceMappingURL=main.js.map