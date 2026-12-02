import identity from '../../config/projectIdentity.json';

export type InstalledPreview={applicationId:string;version:string;build:number;runtime:string;channel:string;projectId:string};

export function validInstalledPreview(info:InstalledPreview){
 return info.applicationId===identity.preview.package&&info.projectId===identity.preview.projectId&&info.channel==='preview'&&
  Number.isSafeInteger(info.build)&&info.build>0&&typeof info.runtime==='string'&&info.runtime.length>0;
}
