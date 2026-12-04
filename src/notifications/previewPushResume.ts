import AsyncStorage from '@react-native-async-storage/async-storage';
import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {normalizeReminders} from '../domain/reminders';
import {REMINDER_SETTINGS_KEY} from '../reminderService';
import type {InstalledPreview} from '../updates/previewManifest';
import {reconcilePreviewPush,retryPendingPreviewPush} from './previewPushClient';

export async function refreshPreviewPush(info:InstalledPreview){
 if(Platform.OS!=='android')return;
 await retryPendingPreviewPush();
 const raw=await AsyncStorage.getItem(REMINDER_SETTINGS_KEY);
 const settings=normalizeReminders(raw?JSON.parse(raw):null);
 const permission=await Notifications.getPermissionsAsync();
 await reconcilePreviewPush(settings.master&&permission.granted,{
  zone:Intl.DateTimeFormat().resolvedOptions().timeZone,
  start_hour:settings.quiet?settings.quietStart:null,
  end_hour:settings.quiet?settings.quietEnd:null,
 },{
  runtime:info.runtime,
  getToken:async()=>(await Notifications.getExpoPushTokenAsync({projectId:info.projectId})).data,
 });
}
