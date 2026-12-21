"use strict";

import { NativeVoiceErrorCode } from '../types/native';
import VoiceError from './voice-error';

/**
 * Creates a proxied native module that wraps thrown errors in a CloudStorageError.
 * @param nativeModule The native module to proxy.
 * @returns The proxied native module.
 */
export const createProxiedNativeModule = nativeModule => {
  if (!nativeModule) return null;
  return new Proxy(nativeModule, {
    get(target, property, receiver) {
      const originalValue = Reflect.get(target, property, receiver);
      if (typeof originalValue === 'function') {
        return async (...arguments_) => {
          try {
            return await Reflect.apply(originalValue, target, arguments_);
          } catch (error) {
            const error_ = typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string' && Object.values(NativeVoiceErrorCode).includes(error.code) ? new VoiceError('message' in error && typeof error.message === 'string' ? error.message : 'Unknown error', error.code) : new VoiceError('Unknown error', NativeVoiceErrorCode.UNKNOWN, error);
            throw error_;
          }
        };
      }
      return originalValue;
    }
  });
};
//# sourceMappingURL=native.js.map