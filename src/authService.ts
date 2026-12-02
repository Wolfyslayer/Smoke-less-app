export type AccountUser={uid:string;email:string|null;emailVerified:boolean};
export function observeUser(callback:(user:AccountUser|null)=>void){callback(null);return ()=>{}}
const unavailable=()=>{throw new Error('Kontoinloggning är tillgänglig i Android-appen. Här kan du fortsätta utan konto.')};
export async function signUp(_email:string,_password:string){unavailable()}
export async function signIn(_email:string,_password:string){unavailable()}
export async function resetPassword(_email:string){unavailable()}
export async function signOut(){unavailable()}

export async function sendVerificationEmail(){unavailable()}
export async function refreshEmailVerification():Promise<boolean>{unavailable();return false}

/** Native Google sign-in is unavailable in Expo Go and on web. */
export async function signInWithGoogleCredential(_idToken:string):Promise<string>{return unavailable()}

export async function linkGoogleToEmailAccount(_idToken:string,_password:string,_expectedUid:string):Promise<void>{unavailable()}

export function getSignInMethods(_uid:string){return {hasPassword:false,hasGoogle:false};}
