/**
 * Creates a proxied native module that wraps thrown errors in a CloudStorageError.
 * @param nativeModule The native module to proxy.
 * @returns The proxied native module.
 */
export declare const createProxiedNativeModule: <T extends object>(nativeModule: T | undefined) => T | null;
//# sourceMappingURL=native.d.ts.map