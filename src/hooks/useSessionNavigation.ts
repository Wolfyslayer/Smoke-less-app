import {useCallback,useRef,useState,type Dispatch,type SetStateAction} from 'react';

export type SettingsTab='appearance'|'notifications'|'widgets'|'updates'|'feedback';

export type Tab='home'|'plan'|'register'|'stats'|'profile'|'account'|'account-security'|'sos'|'history'|'benefits'|'settings'|'backup'|'journey'|'about'|'plan-settings'|SettingsTab;

/**
 * Keep navigation history within the single Expo Router screen.
 * Repeated navigation to the current tab must not create duplicate entries.
 * History is scoped to the active signed-in/guest session.
 */
export function useSessionNavigation(){
 const [tab,setCurrentTab]=useState<Tab>('home');
 const historyRef=useRef<Tab[]>([]);
 const currentRef=useRef<Tab>('home');

 const setTab:Dispatch<SetStateAction<Tab>>=useCallback((action:SetStateAction<Tab>)=>{
  const next=typeof action==='function'?action(currentRef.current):action;
  if(next===currentRef.current)return;
  historyRef.current.push(currentRef.current);
  currentRef.current=next;
  setCurrentTab(next);
 },[]);

 const resetToHome=useCallback(()=>{
  historyRef.current=[];
  currentRef.current='home';
  setCurrentTab('home');
 },[]);

 const goBack=useCallback(()=>{
  const previous=historyRef.current.pop();
  if(!previous)return false;
  currentRef.current=previous;
  setCurrentTab(previous);
  return true;
 },[]);

 return {tab,setTab,goBack,resetToHome};
}
