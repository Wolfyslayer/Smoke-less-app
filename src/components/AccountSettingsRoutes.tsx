import React from 'react';
import {ProfileScreen} from '../screens/ProfileScreen';
import {AccountSecurityScreen} from '../screens/AccountSecurityScreen';
import {getSignInMethods} from '../authService';
import {AccountScreen} from '../screens/AccountScreen';
import {SettingsScreen} from '../screens/SettingsScreen';
import {BackupScreen} from '../screens/BackupScreen';
import {JourneyScreen} from '../screens/JourneyScreen';
import {AboutScreen} from '../screens/AboutScreen';
import {SettingsPlanSection} from '../screens/SettingsPlanSection';
import {AccountCloudActions} from './AccountCloudActions';
import type {Tab} from '../hooks/useSessionNavigation';
import type {useSmokeLessSessionModel} from '../hooks/useSmokeLessSessionModel';
type SessionModel=ReturnType<typeof useSmokeLessSessionModel>;
export function AccountSettingsRoutes({model}:{model:SessionModel}){
 const {data,tab,p,accountUser,syncStatus,go,emailVerified,verificationBusy,accountBusy,cloudPreviewResult,cloudPreviewBusy,migrationBusy,accountMode,accountEmail,accountPassword,verificationAction,requestGuestMigration,previewCloud,requestCloudImport,setAccountEmail,setAccountPassword,accountAction,googleAccountAction,linkGoogleAction,setAccountMode,sendSignedInPasswordReset,inspectCloudData,onChangeMode,changeDailyTarget,goal,todayCount,requestGuestReset}=model;
 if(!p)return null;
 const navigate=(next:Tab)=>{if(next==='sos')model.startSos();go(next);};
 return <>
  {tab==='profile'?<ProfileScreen accountEmail={accountUser?accountUser.email||'':null} syncPhase={model.syncPhase} onNavigate={navigate}/>:null}
  {tab==='journey'?<JourneyScreen profile={p} todayCount={todayCount} dailyGoal={goal} onNavigate={navigate}/>:null}
  {tab==='about'?<AboutScreen onNavigate={navigate}/>:null}
  {tab==='plan-settings'?<SettingsPlanSection profile={p} goal={goal} onChangeMode={onChangeMode} onChangeDailyTarget={changeDailyTarget}/>:null}
 {tab==='account'?<AccountScreen accountUser={accountUser} emailVerified={emailVerified} verificationBusy={verificationBusy} accountBusy={accountBusy} migrationBusy={migrationBusy} accountMode={accountMode} accountEmail={accountEmail} accountPassword={accountPassword} onVerification={verificationAction} onEmailChange={setAccountEmail} onPasswordChange={setAccountPassword} onAccountAction={accountAction} googleConfigured={!!process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim()} onGoogleSignIn={()=>googleAccountAction(process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID??'','profile')} onToggleAccountMode={()=>setAccountMode(v=>v==='login'?'signup':'login')} onOpenSecurity={()=>go('account-security')} onOpenData={()=>go('backup')}/>:null}
 {tab==='account-security'&&accountUser?<AccountSecurityScreen key={accountUser.uid} email={accountUser.email}
  {...getSignInMethods(accountUser.uid)} googleConfigured={!!process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim()}
  busy={accountBusy} deletionEnabled={model.deletion.enabled} deletionBusy={accountBusy||migrationBusy||cloudPreviewBusy}
  onPasswordReset={sendSignedInPasswordReset} onLinkGoogle={linkGoogleAction} onDelete={model.deletion.request}/>:null}
{tab==='backup'?<BackupScreen accountEmail={accountUser?accountUser.email||'':null} syncStatus={syncStatus} syncPhase={model.syncPhase} onGuestReset={requestGuestReset} onOpenAccount={()=>go('account')} onRetrySync={model.retrySync} cloudActions={<AccountCloudActions busy={accountBusy} migrationBusy={migrationBusy} cloudBusy={cloudPreviewBusy} result={cloudPreviewResult} onMigrate={requestGuestMigration} onPreview={previewCloud} onImport={requestCloudImport} onInspect={inspectCloudData}/>}/>:null}
 {tab==='settings'||tab==='appearance'||tab==='notifications'||tab==='widgets'||tab==='updates'||tab==='feedback'?<SettingsScreen prepareUpdateReload={model.prepareUpdateReload} data={data} tab={tab==='settings'?undefined:tab} onNavigate={navigate}/>:null}
 </>;
}
