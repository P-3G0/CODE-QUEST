import type { FirebaseApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';

/** Optional monitor-mode preparation. No site key means no provider or requests.
 * App Check must be initialized before Auth/Firestore use the Firebase app.
 * Enforcement is a separate console operation, never performed by this module. */
export function configureFirebaseAppCheck(app:FirebaseApp,siteKey?:string):boolean{
 const key=siteKey?.trim();
 if(!key)return false;
 initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider(key),isTokenAutoRefreshEnabled:true});
 return true;
}
