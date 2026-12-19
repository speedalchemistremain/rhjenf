// free signals: https://194-242-56-10.sslip.io/m/gh
/// <reference types="vite/client" />
/// <reference types="chrome" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
  readonly VITE_APP_VERSION?: string;
  readonly npm_package_version?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
