import type { NativeVoiceErrorCode } from '../types/native';
declare class VoiceError extends Error {
    code: NativeVoiceErrorCode;
    details?: any;
    constructor(message: string, code: NativeVoiceErrorCode, details?: any);
}
export default VoiceError;
//# sourceMappingURL=voice-error.d.ts.map