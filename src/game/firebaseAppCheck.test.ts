import {beforeEach,describe,expect,it,vi} from 'vitest';
import type {FirebaseApp} from 'firebase/app';
const mocks=vi.hoisted(()=>({initialize:vi.fn(),provider:vi.fn(function(this:{key:string},key:string){this.key=key;})}));
vi.mock('firebase/app-check',()=>({initializeAppCheck:mocks.initialize,ReCaptchaEnterpriseProvider:mocks.provider}));
import {configureFirebaseAppCheck} from './firebaseAppCheck';
const app={name:'test-app'} as FirebaseApp;
describe('opt-in App Check configuration',()=>{
 beforeEach(()=>vi.clearAllMocks());
 it('does not initialize or contact a provider when no key is configured',()=>{
  expect(configureFirebaseAppCheck(app)).toBe(false);expect(configureFirebaseAppCheck(app,'   ')).toBe(false);
  expect(mocks.provider).not.toHaveBeenCalled();expect(mocks.initialize).not.toHaveBeenCalled();
 });
 it('initializes the dedicated app using the configured public site key',()=>{
  expect(configureFirebaseAppCheck(app,' test-site-key ')).toBe(true);
  expect(mocks.provider).toHaveBeenCalledWith('test-site-key');
  expect(mocks.initialize).toHaveBeenCalledWith(app,{provider:expect.objectContaining({key:'test-site-key'}),isTokenAutoRefreshEnabled:true});
 });
 it('does not silently claim protection if provider initialization fails',()=>{
  mocks.initialize.mockImplementationOnce(()=>{throw Error('configuration error');});
  expect(()=>configureFirebaseAppCheck(app,'test-site-key')).toThrow('configuration error');
 });
});
