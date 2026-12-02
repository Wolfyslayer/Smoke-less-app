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
