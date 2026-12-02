const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript');
function setup(variant='preview',notificationOfferId=null,otaId=null){
 const actions=[],events=[];let asked=null;
 const React={createElement:(type,props,...children)=>({type,props:{...props,children}}),Fragment:'fragment',useRef:value=>({current:value}),useEffect:effect=>effect(),useSyncExternalStore:(subscribe,snapshot)=>snapshot()};
 const service={info:{version:'6.0.0',build:10,runtime:'fingerprint'},getSnapshot:()=>({status:'ready',otaAvailable:true,notificationOfferId,otaId,lastCheck:100000,message:'Test'}),subscribe:()=>()=>{},consumeNotificationOffer:id=>events.push(['consume',id]),check:async manual=>{events.push(['check',manual])},download:()=>events.push(['download']),openNative:()=>events.push(['native'])};
 const deps={'react':React,'react-native':{Text:'text',View:'view'},'expo-constants':{expoConfig:{extra:{appVariant:variant}}},'../updates/previewUpdateClient':{getPreviewUpdateService:()=>{events.push(['client']);return service;}},'../theme':{useThemeColors:()=>({})},'./ui':{AppCard:({children})=>({type:'card',props:{children}}),AppButton:props=>{actions.push(props);return null;}},'./ConfirmationDialog':{ConfirmationDialog:()=>null},'../hooks/useConfirmationDialog':{useConfirmationDialog:()=>({dialog:null,setDialog(){},ask:(title,message,confirm,label,cancelLabel)=>asked={title,message,confirm,label,cancelLabel}})}};
 const context={exports:{},require:id=>{assert(id in deps,id);return deps[id]}};vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/components/PreviewUpdateSettings.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.React,esModuleInterop:true}}).outputText,context);
 function walk(node){if(!node||typeof node!=='object')return;if(Array.isArray(node)){node.forEach(walk);return;}if(typeof node.type==='function')walk(node.type(node.props));else walk(node.props?.children);}
 const root=context.exports.PreviewUpdateSettings();walk(root);return {actions,events,get asked(){return asked},root};
}
test('OTA download and native link both require our confirmation before acting',()=>{
 for(const [title,event] of [['Hämta appuppdatering','download'],['Öppna betaportalen','native']]){const s=setup();assert.deepEqual(s.events,[['client']]);s.actions.find(a=>a.title===title).onPress();assert.deepEqual(s.events,[['client']]);assert(s.asked);s.asked.confirm();assert.deepEqual(s.events.at(-1),[event]);}
});
test('manual check opens the install offer with a Later option and production never constructs the client',async()=>{
 const preview=setup();preview.actions.find(a=>a.title==='Sök efter uppdateringar').onPress();await new Promise(setImmediate);
 assert.deepEqual(preview.events.at(-1),['check',true]);
 assert.equal(preview.asked.label,'Installera uppdatering');assert.equal(preview.asked.cancelLabel,'Senare');const prod=setup('production');assert.equal(prod.root,null);assert.deepEqual(prod.events,[]);
});

test('notification opens an install offer only for the freshly offered ID',async()=>{
 const id='da12e56f-504f-403f-9905-c2497013aaad';
 for(const matching of [true,false]){
  const preview=setup('preview',id,matching?id:'other');
  await new Promise(setImmediate);
  assert.deepEqual(preview.events,[['client'],['consume',id],['check',true]]);
  assert.equal(!!preview.asked,matching);
 }
});
