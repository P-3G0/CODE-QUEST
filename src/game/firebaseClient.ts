import { createFirebaseSaveService } from './firebaseSaveRemote';
// Public Firebase Web SDK identifiers. Authorization is enforced by Firestore
// Rules, not by secrecy of this client configuration. No admin credentials.
const config = {
 apiKey: 'AIzaSyBt93m0bx3D1ezYGtAqB7mi1evJ9eWwnwQ',
 authDomain: 'code-quest-f54ba.firebaseapp.com',
 projectId: 'code-quest-f54ba',
 appId: '1:1054938145216:web:67b56068dc60354aeaa825',
 messagingSenderId: '1054938145216',
};
let service:ReturnType<typeof createFirebaseSaveService>|undefined;
export const firebaseClient=()=>service??=createFirebaseSaveService(config,import.meta.env.VITE_FIREBASE_APP_CHECK_SITE_KEY);
