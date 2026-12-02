import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {previewPushUpdateId} from './reminderNavigation';

export async function dismissPreviewPush(){
 if(Platform.OS!=='android')return;
 const notifications=await Notifications.getPresentedNotificationsAsync();
 await Promise.all(notifications.filter(({request})=>previewPushUpdateId(request.trigger,request.content.data))
  .map(({request})=>Notifications.dismissNotificationAsync(request.identifier)));
}
