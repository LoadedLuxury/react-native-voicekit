"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useVoice = useVoice;
var _react = require("react");
var _voiceKit = _interopRequireDefault(require("../voice-kit"));
var _main = require("../types/main");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function useVoice(props) {
  const {
    enablePartialResults = false,
    ...listeningOptions
  } = props ?? {};
  const [available, setAvailable] = (0, _react.useState)(false);
  const [listening, setListening] = (0, _react.useState)(false);
  const [transcript, setTranscript] = (0, _react.useState)('');
  const handleAvailabilityChanged = (0, _react.useCallback)(newAvailable => {
    setAvailable(newAvailable);
  }, []);
  const handleListeningStateChanged = (0, _react.useCallback)(newListening => {
    setListening(newListening);
  }, []);
  const handlePartialResult = (0, _react.useCallback)(newPartialResult => {
    if (!enablePartialResults) return;
    setTranscript(newPartialResult);
  }, [enablePartialResults]);
  const handleFinalResult = (0, _react.useCallback)(newFinalResult => {
    setTranscript(newFinalResult);
  }, []);
  const startListening = (0, _react.useCallback)(() => {
    return _voiceKit.default.startListening(listeningOptions);
  }, [listeningOptions]);
  const stopListening = (0, _react.useCallback)(() => {
    return _voiceKit.default.stopListening();
  }, []);
  const resetTranscript = (0, _react.useCallback)(() => {
    setTranscript('');
  }, []);
  (0, _react.useEffect)(() => {
    // Get initial availability status
    _voiceKit.default.isAvailable().then(handleAvailabilityChanged);

    // Set up listeners
    _voiceKit.default.addListener(_main.VoiceEvent.AvailabilityChange, handleAvailabilityChanged);
    _voiceKit.default.addListener(_main.VoiceEvent.ListeningStateChange, handleListeningStateChanged);
    _voiceKit.default.addListener(_main.VoiceEvent.PartialResult, handlePartialResult);
    _voiceKit.default.addListener(_main.VoiceEvent.Result, handleFinalResult);
    return () => {
      // Clean up listeners
      _voiceKit.default.removeListener(_main.VoiceEvent.AvailabilityChange, handleAvailabilityChanged);
      _voiceKit.default.removeListener(_main.VoiceEvent.ListeningStateChange, handleListeningStateChanged);
      _voiceKit.default.removeListener(_main.VoiceEvent.PartialResult, handlePartialResult);
      _voiceKit.default.removeListener(_main.VoiceEvent.Result, handleFinalResult);
    };
  }, [handleAvailabilityChanged, handleListeningStateChanged, handlePartialResult, handleFinalResult]);
  return {
    available,
    listening,
    transcript,
    startListening,
    stopListening,
    resetTranscript
  };
}
//# sourceMappingURL=use-voice.js.map