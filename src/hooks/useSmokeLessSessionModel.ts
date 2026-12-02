import {googleOnboardingPending,takeGoogleOnboarding} from '../onboardingGoogleHandoff';
import {completeOnboarding} from '../domain/onboarding';
import {useAccountDeletion} from './useAccountDeletion';
import {useActionPlans} from './useActionPlans';
import {usePersonalJourney} from './usePersonalJourney';
import {useEffect,useMemo,useRef,useState} from 'react';
import {useLiveClock} from './useLiveClock';
import {useCloudSync} from './useCloudSync';
import {useLocalSession} from './useLocalSession';
import {useConfirmationDialog} from './useConfirmationDialog';
import {getDashboardMetrics} from '../utils/dashboardMetrics';
import {useOnboardingFlow} from './useOnboardingFlow';
import {useCigaretteRegistration} from './useCigaretteRegistration';
import {useAccountFlow} from './useAccountFlow';
import {useSosFlow} from './useSosFlow';
import {useSettingsFlow} from './useSettingsFlow';
import {useSessionNavigation} from './useSessionNavigation';
import {useSessionActions} from './useSessionActions';
import {type Data,EMPTY} from '../domain';
import type {AccountUser} from '../authService';

export function useSmokeLessSessionModel(sessionUser:AccountUser|null,verifyCurrentUid:()=>string|null){
 const [data,setData]=useState<Data>(EMPTY),[ready,setReady]=useState(false),[loadError,setLoadError]=useState<string|null>(null);
 const {tab,setTab,goBack,resetToHome}=useSessionNavigation();
 const clock=useLiveClock();
 const actionPlans=useActionPlans(sessionUser?.uid??null);
 const journey=usePersonalJourney(sessionUser?.uid??null);
 const {dialog,setDialog,showMessage,ask}=useConfirmationDialog();
 const {sosProps,startSos,stopSos}=useSosFlow(setData,resetToHome);
 const {backup,setBackup,onChangeMode,onExportBackup,onRestoreBackup}=useSettingsFlow({data,setData,ask,showMessage});
 const {onStep,setOnStep,mode,setMode,speed,setSpeed,scheduled,setScheduled,quitDay,setQuitDay,baseline,setBaseline,packSize,setPackSize,packPrice,setPackPrice,begin}=useOnboardingFlow(setData,showMessage);
 const hadProfileRef=useRef(false);
 useEffect(()=>{
  if(!ready)return;
  if(!data.profile && hadProfileRef.current && !sessionUser)setOnStep(0);
  hadProfileRef.current=!!data.profile;
 },[ready,data.profile,sessionUser,setOnStep]);
 const {registerOpen,setRegisterOpen,feeling,setFeeling,cigTrigger,setCigTrigger,register,openRegister,skipRegister}=useCigaretteRegistration(setData);
 const {storageRef,loadedDataRef,sessionReady}=useLocalSession({sessionUser,data,setData,ready,setReady,setLoadError,showMessage});
 const {accountUser,emailVerified,verificationBusy,accountBusy,accountMode,setAccountMode,accountEmail,setAccountEmail,accountPassword,setAccountPassword,migrationBusy,cloudPreviewBusy,cloudPreviewResult,previewCloud,requestCloudImport,verificationAction,sendSignedInPasswordReset,accountAction,googleAccountAction,linkGoogleAction,inspectCloudData,requestGuestReset,requestGuestMigration}=useAccountFlow({sessionUser,verifyCurrentUid,data,setData,storageRef,loadedDataRef,setTab,showMessage,ask});
 const deletion=useAccountDeletion({uid:sessionUser?.uid??null,verifyCurrentUid,storageRef,busyElsewhere:migrationBusy||cloudPreviewBusy||accountBusy,ask,showMessage});
 const dataRef=useRef(data);dataRef.current=data;
 const {syncStatus,syncPhase,retrySync}=useCloudSync({data,setData,dataRef,ready:sessionReady&&deletion.ready,sessionUser,migrationBusy,cloudPreviewBusy,verifyCurrentUid});

 const [applyingGoogleOnboarding,setApplyingGoogleOnboarding]=useState(()=>!!sessionUser&&googleOnboardingPending());
 useEffect(()=>{
  if(!applyingGoogleOnboarding||!sessionUser||!sessionReady||!deletion.ready||syncPhase!=='synced')return;
  const uid=sessionUser.uid;
  let active=true;
  const isCurrent=()=>active&&verifyCurrentUid()===uid;
  void takeGoogleOnboarding(uid,isCurrent).then(profile=>{
   if(!isCurrent())return;
   if(profile)setData(current=>completeOnboarding(current,profile));
   setApplyingGoogleOnboarding(false);
  });
  return()=>{active=false;};
 },[applyingGoogleOnboarding,sessionUser?.uid,sessionReady,deletion.ready,syncPhase]);

  const {p,today,todayCount,goal,sorted,last,duration,planWeek,confirmedDays,withinDays,todayReduction,recentCravings,cravingTriggers,cigaretteTriggers,weekly}=useMemo(()=>getDashboardMetrics(data,clock),[data,clock]);
 
 const {remove,go:goToTab,changeProfile,changeDailyTarget,period,setPeriod}=useSessionActions({setData,ask,setTab});
 const go=(next:typeof tab)=>{if(tab==='sos'&&next!=='sos')stopSos();goToTab(next);};
 const navigateBack=()=>{if(tab==='sos')stopSos();return goBack();};
 const previousTabRef=useRef(tab);
 useEffect(()=>{
  if(previousTabRef.current==='sos'&&tab!=='sos')stopSos();
  previousTabRef.current=tab;
 },[tab]);

 const updateState=useRef({uid:sessionUser?.uid??null,allowed:false});
 updateState.current={
  uid:sessionUser?.uid??null,
  allowed:tab==='updates'&&sessionReady&&deletion.ready&&!loadError&&!dialog&&!registerOpen&&
   !accountBusy&&!verificationBusy&&!migrationBusy&&!cloudPreviewBusy&&!applyingGoogleOnboarding&&syncPhase!=='syncing',
 };
 const prepareUpdateReload=async()=>{
  const uid=updateState.current.uid;
  const safe=()=>updateState.current.allowed&&updateState.current.uid===uid&&verifyCurrentUid()===uid;
  if(!safe())return false;
  await storageRef.current.flush();
  const snapshot=storageRef.current.getSnapshot();
  const savedUid=snapshot?.session.kind==='account'?snapshot.session.uid:null;
  return safe()&&savedUid===uid&&snapshot?.data===dataRef.current;
 };

 return {prepareUpdateReload,applyingGoogleOnboarding,deletion,actionPlans,journey,data,setData,ready:sessionReady,loadError,tab,goBack:navigateBack,resetToHome,clock,dialog,setDialog,ask,sosProps,startSos,backup,setBackup,onChangeMode,onExportBackup,onRestoreBackup,onStep,setOnStep,mode,setMode,speed,setSpeed,scheduled,setScheduled,quitDay,setQuitDay,baseline,setBaseline,packSize,setPackSize,packPrice,setPackPrice,begin,registerOpen,setRegisterOpen,feeling,setFeeling,cigTrigger,setCigTrigger,register,openRegister,skipRegister,accountUser,emailVerified,verificationBusy,accountBusy,accountMode,setAccountMode,accountEmail,setAccountEmail,accountPassword,setAccountPassword,migrationBusy,cloudPreviewBusy,cloudPreviewResult,previewCloud,requestCloudImport,verificationAction,sendSignedInPasswordReset,accountAction,googleAccountAction,linkGoogleAction,inspectCloudData,requestGuestReset,requestGuestMigration,syncStatus,syncPhase,retrySync,p,today,todayCount,goal,sorted,last,duration,planWeek,confirmedDays,withinDays,todayReduction,recentCravings,cravingTriggers,cigaretteTriggers,weekly,remove,go,changeProfile,changeDailyTarget,period,setPeriod};
}
