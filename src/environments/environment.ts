// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import packageInfo from '../../package.json';

export interface Environment {
  appVersion: string;
  production: boolean;
  keycloak: {
    url: string;
    realm: string;
    clientId: string;
  };
}

export const environment: Environment = {
  appVersion: packageInfo.version,
  production: false,

  keycloak: {
    url: 'http://localhost:8080',
    realm: 'sacolacheia',
    clientId: 'sacolacheia-angular',
  }
};  

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
