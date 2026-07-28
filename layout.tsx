export type RcrRuntimeEnv = {
  DB: D1Database;
  BUCKET: R2Bucket;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
};

declare global {
  // The Worker entry assigns immutable bindings before routing each request.
  var __RCR_RUNTIME_ENV__: RcrRuntimeEnv | undefined;
}

export function getRuntimeEnv(): RcrRuntimeEnv {
  if (!globalThis.__RCR_RUNTIME_ENV__) {
    throw new Error("Runtime bindings are unavailable.");
  }
  return globalThis.__RCR_RUNTIME_ENV__;
}
