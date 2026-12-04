import {reminderIds} from '../domain/reminders';

type ReminderRequest={identifier:string;trigger:unknown};

export function reminderDestination(request:ReminderRequest){
 const trigger=request.trigger;
 if(!trigger||typeof trigger!=='object'||!('type' in trigger))return null;
 if(trigger.type!=='daily'&&trigger.type!=='weekly')return null;
 if(request.identifier===reminderIds[0])return 'register';
 if(request.identifier===reminderIds[1])return 'sos';
 return null;
}

export function previewPushUpdateId(trigger:unknown,data:unknown):string|null{
 if(!trigger||typeof trigger!=='object'||!('type' in trigger)||trigger.type!=='push')return null;
 if(!data||typeof data!=='object'||!('kind' in data)||data.kind!=='preview-ota'||!('updateId' in data))return null;
 return typeof data.updateId==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(data.updateId)?data.updateId.toLowerCase():null;
}
