import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { configureFirebaseAppCheck } from './firebaseAppCheck';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore';
import { parseSnapshot, type RemoteSave, type SaveRemote, type SaveSnapshot } from './saveSync';

export class SaveRevisionConflict extends Error {
  constructor(){super('Il salvataggio cloud è cambiato. Ricarica e confronta i progressi prima di riprovare.');this.name='SaveRevisionConflict';}
}
function decode(value: unknown): RemoteSave {
  if(!value||typeof value!=='object')throw new Error('Salvataggio cloud non valido.');
  const data=value as {revision?:unknown;payload?:unknown};
  if(typeof data.revision!=='number'||!Number.isSafeInteger(data.revision)||data.revision<1||typeof data.payload!=='string')throw new Error('Salvataggio cloud non valido.');
  return {revision:data.revision,snapshot:parseSnapshot(JSON.parse(data.payload))};
}
/** Only called after explicit account setup. No automatic sign-in or upload. */
export function createFirebaseSaveService(config: FirebaseOptions,appCheckSiteKey?:string){
  if(!config.apiKey||!config.projectId||!config.authDomain||!config.appId)throw new Error('Configurazione Firebase incompleta.');
  const app=initializeApp(config,'codequest-saves');
  configureFirebaseAppCheck(app,appCheckSiteKey);
  const auth=getAuth(app), db=getFirestore(app);
  function remoteFor(user:User):SaveRemote{
    const ref=doc(db,'codequestSaves',user.uid);
    function checkAccount(){if(auth.currentUser?.uid!==user.uid)throw new Error('Account cambiato. Accedi nuovamente prima di sincronizzare.');}
    return {
      async read(){checkAccount();const result=await getDocFromServer(ref);checkAccount();return result.exists()?decode(result.data()):null;},
      async write(expectedRevision:number|null,value:SaveSnapshot){
        checkAccount();const snapshot=parseSnapshot(value);
        const result=await runTransaction(db,async tx=>{
          checkAccount();const current=await tx.get(ref);
          const revision=current.exists()?decode(current.data()).revision:null;
          if(revision!==expectedRevision)throw new SaveRevisionConflict();
          const next=(revision??0)+1;
          if(!Number.isSafeInteger(next))throw new Error('Revisione del salvataggio non valida.');
          checkAccount();tx.set(ref,{revision:next,payload:JSON.stringify(snapshot),updatedAt:serverTimestamp()});
          return {revision:next,snapshot};
        });
        checkAccount();return result;
      }
    };
  }
  return {auth,remoteFor,async login(){const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});return (await signInWithPopup(auth,provider)).user;},logout:()=>signOut(auth)};
}
