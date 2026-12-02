declare const __NEXSPIRO_EDITION__: string | undefined;
/** Build edition. Only 'core' exists: the removed plugins live in src/_removed and are not part of any build. */
export const EDITION: string = typeof __NEXSPIRO_EDITION__ === 'string' ? __NEXSPIRO_EDITION__ : 'core';
