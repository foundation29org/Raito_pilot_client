// Shape of every environment*.ts file. The real files are gitignored:
// keep this interface and the *.sample files in sync when adding a key.

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

export interface Environment {
  production: boolean;
  /** Server URL: 'http://<direction>:<port>' */
  api: string;
  blobAccessToken: { sasToken: string | null; blobAccountUrl: string };
  /** NCR service URL */
  ncrService: string;
  /** f29Bio service URL */
  f29bio: string;
  /** f29api service URL */
  f29api: string;
  /** Not used any more. Optional so that existing environment files still compile */
  hotjarSiteId?: string | number;
  /** Dx29 v2 URL */
  urlDxv2: string;
  /** OpenRaito URL */
  urlOpenRaito: string;
  /** Google API key */
  apiKeyGoogle: string;
  firebase: FirebaseConfig;
}
