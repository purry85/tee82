async function _0x1000(){
return;
}
chrome.runtime.onInstalled.addListener((details)=>{
console.log("[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \ud655\uc7a5\ud504\ub85c\uadf8\ub7a8 \uc124\uce58\x2f\uc5c5\ub370\uc774\ud2b8 \uac10\uc9c0\x3a",details?.reason);
_0x1000();
const currentVersion=chrome.runtime.getManifest()?.version||'';
const isRealVersionChange=details&&details.reason==='\x75\x70\x64\x61\x74\x65'&&
details.previousVersion&&details.previousVersion!==currentVersion;
if(isRealVersionChange){
try{
chrome.storage.local.get(['\x76\x32\x5f\x69\x73\x41\x64\x6d\x69\x6e','\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72'],(res)=>{
const user=res?.v2_auth_user;
const adminIds=['\x61\x64\x6d\x69\x6e','\x61\x64\x6d\x69\x6e\x69\x73\x74\x72\x61\x74\x6f\x72','\x67\x6f\x6c\x66\x6d\x6f\x6e\x5f\x61\x64\x6d\x69\x6e','\x70\x75\x72\x72\x79','\x70\x75\x72\x72\x79\x38\x35','\x79\x65\x62\x62\x61'];
const adminTokens=['\uad00\ub9ac\uc790','\x61\x64\x6d\x69\x6e','\ub9c8\uc2a4\ud130','\x6d\x61\x73\x74\x65\x72','\ucd5c\uace0\uad00\ub9ac\uc790','\uac1c\ubc1c\uc790'];
let isAdmin=false;
if(user){
const id=String(user.id||'').trim().toLowerCase();
const tokens=String(user.features||'').toLowerCase().split(/[,+\/\s|;]+/).filter(Boolean);
isAdmin=user.isAdmin===true||adminIds.includes(id)||tokens.some(t=>adminTokens.includes(t));
}
if(isAdmin){
console.log("[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \uad00\ub9ac\uc790 \uacc4\uc815 \uac10\uc9c0 -> \uc5c5\ub370\uc774\ud2b8 \uc2dc \ub85c\uadf8\uc778 \uc720\uc9c0 (\ub85c\uadf8\uc544\uc6c3 \uc81c\uc678)");
return;
}
chrome.storage.local.remove(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72','\x76\x32\x5f\x6c\x61\x62\x4d\x6f\x64\x65\x41\x63\x74\x69\x76\x65','\x76\x32\x5f\x69\x73\x41\x64\x6d\x69\x6e','\x76\x32\x5f\x6d\x75\x6c\x74\x69\x46\x65\x61\x74\x75\x72\x65\x41\x63\x74\x69\x76\x65']);
chrome.storage.local.set({v2_auth_invalidated_at:Date.now()});
});
}catch(e){}
}
});
chrome.runtime.onStartup.addListener(()=>{
_0x1000();
});
_0x1000();
const LAUNCH_MODE_KEY='\x76\x32\x5f\x6c\x61\x75\x6e\x63\x68\x5f\x6d\x6f\x64\x65';
let currentLaunchMode='\x70\x6f\x70\x75\x70';
function _0x1001(){
try{
if(navigator.userAgentData&&navigator.userAgentData.mobile)return true;
return/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||'');
}catch(e){return false;}
}
function _0x1002(mode){
if(_0x1001())mode='\x73\x69\x64\x65\x70\x61\x6e\x65\x6c';
if(mode!=='\x73\x69\x64\x65\x70\x61\x6e\x65\x6c'&&mode!=='\x77\x69\x6e\x64\x6f\x77')mode='\x70\x6f\x70\x75\x70';
if(mode==='\x73\x69\x64\x65\x70\x61\x6e\x65\x6c'&&_0x1001()&&!(chrome.sidePanel&&typeof chrome.sidePanel.setPanelBehavior==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'))mode='\x6d\x6f\x62\x69\x6c\x65\x74\x61\x62';
if(mode==='\x6d\x6f\x62\x69\x6c\x65\x74\x61\x62'){
currentLaunchMode=mode;
if(chrome.action&&typeof chrome.action.setPopup==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')chrome.action.setPopup({popup:''});
return;
}
if(mode==='\x73\x69\x64\x65\x70\x61\x6e\x65\x6c'&&!(chrome.sidePanel&&typeof chrome.sidePanel.setPanelBehavior==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'))mode='\x70\x6f\x70\x75\x70';
currentLaunchMode=mode;
if(chrome.sidePanel&&typeof chrome.sidePanel.setPanelBehavior==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:mode==='\x73\x69\x64\x65\x70\x61\x6e\x65\x6c'}).catch((err)=>{
console.warn('[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \x73\x65\x74\x50\x61\x6e\x65\x6c\x42\x65\x68\x61\x76\x69\x6f\x72 \uc124\uc815\x3a',err);
});
}
if(chrome.action&&typeof chrome.action.setPopup==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
chrome.action.setPopup({popup:mode==='\x70\x6f\x70\x75\x70'?'\x70\x6f\x70\x75\x70\x2e\x68\x74\x6d\x6c':''});
}
}
function _0x1003(){
return new Promise((resolve)=>{
try{chrome.storage.local.get([LAUNCH_MODE_KEY],(res)=>resolve((res&&res[LAUNCH_MODE_KEY])||'\x70\x6f\x70\x75\x70'));}
catch(e){resolve('\x70\x6f\x70\x75\x70');}
});
}
try{
chrome.runtime.onInstalled.addListener((details)=>{
if(!details||details.reason!=='\x69\x6e\x73\x74\x61\x6c\x6c')return;
chrome.storage.local.get([LAUNCH_MODE_KEY],(res)=>{
if(res&&res[LAUNCH_MODE_KEY])return;
const o={};
o[LAUNCH_MODE_KEY]='\x73\x69\x64\x65\x70\x61\x6e\x65\x6c';
chrome.storage.local.set(o);
});
});
}catch(e){}
try{
chrome.storage.local.get([LAUNCH_MODE_KEY],(res)=>{
_0x1002(res&&res[LAUNCH_MODE_KEY]);
});
chrome.storage.onChanged.addListener((changes,area)=>{
if(area==='\x6c\x6f\x63\x61\x6c'&&changes[LAUNCH_MODE_KEY])_0x1002(changes[LAUNCH_MODE_KEY].newValue);
});
}catch(e){}
async function _0x1004(){
const target=chrome.runtime.getURL('\x70\x6f\x70\x75\x70\x2e\x68\x74\x6d\x6c?\x6d\x6f\x64\x65=\x77\x69\x6e\x64\x6f\x77');
try{
const wins=await chrome.windows.getAll({populate:true,windowTypes:['\x70\x6f\x70\x75\x70']});
const found=wins.find(w=>(w.tabs||[]).some(t=>(t.url||'').startsWith(target)));
if(found){
await chrome.windows.update(found.id,{focused:true,state:'\x6e\x6f\x72\x6d\x61\x6c'});
return;
}
}catch(e){}
let w=530,h=900,left,top=40;
try{
const cur=await chrome.windows.getLastFocused();
if(cur&&cur.width&&cur.height){
h=Math.min(1050,Math.max(600,cur.height-20));
left=Math.max(0,(cur.left||0)+cur.width-w-20);
top=Math.max(0,(cur.top||0)+10);
}
}catch(e){}
const opts={url:target,type:'\x70\x6f\x70\x75\x70',width:w,height:h,top};
if(typeof left==='\x6e\x75\x6d\x62\x65\x72')opts.left=left;
chrome.windows.create(opts);
}
if(chrome.action&&chrome.action.onClicked){
chrome.action.onClicked.addListener(async()=>{
const saved=await _0x1003();
if(saved!==currentLaunchMode)_0x1002(saved);
if(currentLaunchMode==='\x6d\x6f\x62\x69\x6c\x65\x74\x61\x62'){
const url=chrome.runtime.getURL('\x73\x69\x64\x65\x70\x61\x6e\x65\x6c\x2e\x68\x74\x6d\x6c?\x6d\x6f\x64\x65=\x74\x61\x62');
chrome.tabs.query({},(tabs)=>{
const t=(tabs||[]).find(x=>(x.url||'').startsWith(chrome.runtime.getURL('\x73\x69\x64\x65\x70\x61\x6e\x65\x6c\x2e\x68\x74\x6d\x6c')));
if(t)chrome.tabs.update(t.id,{active:true});
else chrome.tabs.create({url});
});
}else if(currentLaunchMode==='\x77\x69\x6e\x64\x6f\x77'){
_0x1004();
}else if(currentLaunchMode==='\x70\x6f\x70\x75\x70'){
chrome.action.setPopup({popup:'\x70\x6f\x70\x75\x70\x2e\x68\x74\x6d\x6c'});
if(typeof chrome.action.openPopup==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')chrome.action.openPopup().catch(()=>{});
}
});
}
chrome.runtime.onMessage.addListener((message,sender,sendResponse)=>{
if(message.action==='\x4f\x50\x45\x4e\x5f\x53\x49\x44\x45\x5f\x50\x41\x4e\x45\x4c'){
chrome.tabs.query({active:true,currentWindow:true},(tabs)=>{
if(tabs&&tabs[0]&&chrome.sidePanel&&typeof chrome.sidePanel.open==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
chrome.sidePanel.open({windowId:tabs[0].windowId}).then(()=>{
sendResponse({success:true});
}).catch((err)=>{
console.error("\uc0ac\uc774\ub4dc\ud328\ub110 \uc5f4\uae30 \uc2e4\ud328\x3a",err);
sendResponse({success:false,error:err.message});
});
}else{
sendResponse({success:false});
}
});
return true;
}
if(message.action==='\x43\x41\x4c\x4c\x5f\x47\x45\x4d\x49\x4e\x49\x5f\x4f\x43\x52'){
const{modelName,payload,apiKey}=message;
const cleanKey=(apiKey||'').trim();
const url=`https://generativelanguage.googleapis.com/v1beta/models/${modelName||'\x67\x65\x6d\x69\x6e\x69-\x33\x2e\x35-\x66\x6c\x61\x73\x68-\x6c\x69\x74\x65'}:generateContent`;
fetch(url,{
method:'\x50\x4f\x53\x54',
headers:{
'\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e',
'\x58-\x67\x6f\x6f\x67-\x61\x70\x69-\x6b\x65\x79':cleanKey
},
body:JSON.stringify(payload)
})
.then(async(resp)=>{
if(resp.ok){
const data=await resp.json();
sendResponse({success:true,data});
}else{
const errTxt=await resp.text();
let errMsg=`\uad6c\uae00 HTTP ${resp.status}`;
try{
const ej=JSON.parse(errTxt);
if(ej.error&&ej.error.message)errMsg=`[Google AI ${resp.status}] ${ej.error.message}`;
else errMsg=`[Google AI ${resp.status}] ${errTxt.slice(0,120)}`;
}catch(e){errMsg=`[Google AI ${resp.status}] ${errTxt.slice(0,120)}`;}
sendResponse({success:false,error:errMsg});
}
})
.catch((err)=>{
sendResponse({success:false,error:`[\ub124\ud2b8\uc6cc\ud06c \ud1b5\uc2e0 \uc624\ub958] ${err.message}`});
});
return true;
}
});
const __t82TimerPorts=new Map();
chrome.runtime.onConnect.addListener((port)=>{
if(!port||port.name!=='\x74\x38\x32-\x74\x69\x6d\x65\x72')return;
const tabId=port.sender&&port.sender.tab?port.sender.tab.id:null;
if(tabId!==null){
__t82TimerPorts.set(tabId,(__t82TimerPorts.get(tabId)||0)+1);
try{chrome.tabs.update(tabId,{autoDiscardable:false}).catch(()=>{});}catch(e){}
}
let alive=true;
port.onMessage.addListener((msg)=>{
if(!msg||typeof msg.id!=='\x6e\x75\x6d\x62\x65\x72')return;
const ms=Math.max(0,Math.min(Number(msg.ms)||0,120000));
setTimeout(()=>{if(alive){try{port.postMessage({id:msg.id});}catch(e){}}},ms);
});
port.onDisconnect.addListener(()=>{
alive=false;
if(tabId===null)return;
const n=(__t82TimerPorts.get(tabId)||1)-1;
if(n<=0){
__t82TimerPorts.delete(tabId);
try{chrome.tabs.update(tabId,{autoDiscardable:true}).catch(()=>{});}catch(e){}
}else{
__t82TimerPorts.set(tabId,n);
}
});
});
function _0x1005(a,b){
const pa=String(a).split('\x2e').map(n=>parseInt(n,10)||0);
const pb=String(b).split('\x2e').map(n=>parseInt(n,10)||0);
for(let i=0;i<Math.max(pa.length,pb.length);i++){
const d=(pa[i]||0)-(pb[i]||0);
if(d)return d>0?1:-1;
}
return 0;
}
async function _0x1006(){
try{
const cur=chrome.runtime.getManifest().version;
const res=await fetch('\x68\x74\x74\x70\x73\x3a\x2f\x2f\x72\x61\x77\x2e\x67\x69\x74\x68\x75\x62\x75\x73\x65\x72\x63\x6f\x6e\x74\x65\x6e\x74\x2e\x63\x6f\x6d\x2f\x70\x75\x72\x72\x79\x38\x35\x2f\x74\x65\x65\x38\x32\x2f\x6d\x61\x69\x6e\x2f\x76\x65\x72\x73\x69\x6f\x6e\x2e\x6a\x73\x6f\x6e?\x5f\x74='+Date.now(),{cache:'\x6e\x6f-\x73\x74\x6f\x72\x65'});
if(!res.ok)return;
const info=await res.json();
const latest=String((info&&info.version)||'').trim();
if(!latest||_0x1005(latest,cur)<=0){
chrome.action.setBadgeText({text:''});
return;
}
chrome.action.setBadgeBackgroundColor({color:'\x23\x45\x46\x34\x34\x34\x34'});
chrome.action.setBadgeText({text:'\x4e\x45\x57'});
chrome.action.setTitle({title:'\uc624\ud1a0\ub9e4\ud2f0 \uc0c8 \ubc84\uc804 '+latest+' \uc774 \ub098\uc654\uc2b5\ub2c8\ub2e4 (\ub20c\ub7ec\uc11c \uc5c5\ub370\uc774\ud2b8)'});
try{chrome.notifications.clear('\x74\x38\x32-\x75\x70\x64\x61\x74\x65');}catch(e2){}
}catch(e){}
}
try{
if(chrome.alarms){
chrome.alarms.create('\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x63\x68\x65\x63\x6b',{periodInMinutes:5,delayInMinutes:1});
chrome.alarms.onAlarm.addListener((a)=>{if(a&&a.name==='\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x63\x68\x65\x63\x6b')_0x1006();});
}
chrome.runtime.onStartup.addListener(()=>_0x1006());
chrome.runtime.onInstalled.addListener(()=>{try{chrome.action.setBadgeText({text:''});}catch(e){}_0x1006();});
chrome.notifications.onClicked.addListener((id)=>{
if(id!=='\x74\x38\x32-\x75\x70\x64\x61\x74\x65')return;
try{chrome.notifications.clear(id);}catch(e){}
_0x1004();
});
}catch(e){}
const T82_UPD_WATCH_KEY='\x74\x38\x32\x5f\x75\x70\x64\x61\x74\x65\x5f\x77\x61\x74\x63\x68';
async function _0x1007(){
const t='?\x5f\x74='+Date.now();
const[vj,mf]=await Promise.all([
fetch(chrome.runtime.getURL('\x76\x65\x72\x73\x69\x6f\x6e\x2e\x6a\x73\x6f\x6e')+t,{cache:'\x6e\x6f-\x73\x74\x6f\x72\x65'}).then(r=>r.json()),
fetch(chrome.runtime.getURL('\x6d\x61\x6e\x69\x66\x65\x73\x74\x2e\x6a\x73\x6f\x6e')+t,{cache:'\x6e\x6f-\x73\x74\x6f\x72\x65'}).then(r=>r.json())
]);
return[String((vj&&vj.version)||'').trim(),String((mf&&mf.version)||'').trim()];
}
async function _0x1008(){
try{
const st=await chrome.storage.local.get([T82_UPD_WATCH_KEY]);
const w=st&&st[T82_UPD_WATCH_KEY];
if(!w)return;
if(Date.now()>w.until){await chrome.storage.local.remove(T82_UPD_WATCH_KEY);return;}
const[a,b]=await _0x1007();
let doneStamp=0;
try{const dr=await fetch(chrome.runtime.getURL('\x75\x70\x64\x61\x74\x65\x5f\x64\x6f\x6e\x65\x2e\x6a\x73\x6f\x6e')+'?\x5f\x74='+Date.now(),{cache:'\x6e\x6f-\x73\x74\x6f\x72\x65'});if(dr.ok)doneStamp=Number((await dr.json()).time)||0;}catch(e){}
const stampDone=w.start&&doneStamp>=w.start-2000;
if((a&&b&&_0x1005(a,w.fromVer)>0&&_0x1005(b,w.fromVer)>0)||stampDone){
await new Promise(r=>setTimeout(r,2500));
const again=await chrome.storage.local.get([T82_UPD_WATCH_KEY]);
if(!again||!again[T82_UPD_WATCH_KEY])return;
await chrome.storage.local.remove(T82_UPD_WATCH_KEY);
chrome.notifications.create('\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x64\x6f\x6e\x65',{
type:'\x62\x61\x73\x69\x63',
iconUrl:'\x69\x63\x6f\x6e\x31\x32\x38\x2e\x70\x6e\x67',
title:'\uc624\ud1a0\ub9e4\ud2f0 \uc5c5\ub370\uc774\ud2b8 \uc644\ub8cc (\x56\x65\x72 '+b+')',
message:'[\ud655\uc778]\uc744 \ub204\ub974\uba74 \uc0c8 \ubc84\uc804\uc774 \uc801\uc6a9\ub429\ub2c8\ub2e4\x2e',
buttons:[{title:'\ud655\uc778 (\uc0c8 \ubc84\uc804 \uc801\uc6a9)'}],
priority:2,
requireInteraction:true
});
return;
}
}catch(e){}
setTimeout(_0x1008,2000);
}
try{
chrome.runtime.onMessage.addListener((msg)=>{
if(!msg)return;
if(msg.action==='\x54\x38\x32\x5f\x57\x41\x54\x43\x48\x5f\x55\x50\x44\x41\x54\x45'){
chrome.storage.local.set({[T82_UPD_WATCH_KEY]:{fromVer:String(msg.fromVer||chrome.runtime.getManifest().version),start:Date.now(),until:Date.now()+5*60*1000}})
.then(()=>setTimeout(_0x1008,2000));
}else if(msg.action==='\x54\x38\x32\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x45\x45\x4e'||msg.action==='\x54\x38\x32\x5f\x55\x50\x44\x41\x54\x45\x5f\x41\x50\x50\x4c\x49\x45\x44'){
chrome.storage.local.remove(T82_UPD_WATCH_KEY);
}
});
if(chrome.alarms){
chrome.alarms.create('\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x77\x61\x74\x63\x68',{periodInMinutes:0.5});
chrome.alarms.onAlarm.addListener((a)=>{if(a&&a.name==='\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x77\x61\x74\x63\x68')_0x1008();});
}
const __t82ApplyUpdate=()=>{try{chrome.notifications.clear('\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x64\x6f\x6e\x65');}catch(e){}chrome.runtime.reload();};
chrome.notifications.onClicked.addListener((id)=>{if(id==='\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x64\x6f\x6e\x65')__t82ApplyUpdate();});
chrome.notifications.onButtonClicked.addListener((id)=>{if(id==='\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x64\x6f\x6e\x65')__t82ApplyUpdate();});
chrome.runtime.onInstalled.addListener(()=>{
try{chrome.notifications.clear('\x74\x38\x32-\x75\x70\x64\x61\x74\x65-\x64\x6f\x6e\x65');}catch(e){}
chrome.storage.local.remove(T82_UPD_WATCH_KEY);
});
}catch(e){}
try{
const T82_JOB_SITES=['\x67\x6f\x6c\x66\x6d\x6f\x6e','\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74','\x67\x6f\x6c\x66\x72\x6f\x63\x6b','\x67\x6f\x6c\x66\x6c\x61\x6e\x64','\x67\x6f\x6c\x66\x74\x6f\x70','\x67\x6f\x6c\x66\x70\x61\x6e\x67'];
const __t82Jobs={};
const T82_JOB_RENEW_MS=30*1000;
let __t82BrowserIdWait=null;
function _0x1009(){
if(!__t82BrowserIdWait)__t82BrowserIdWait=_0x100a().catch(e=>{__t82BrowserIdWait=null;throw e;});
return __t82BrowserIdWait;
}
async function _0x100a(){
const s=await chrome.storage.local.get(['\x74\x38\x32\x5f\x62\x72\x6f\x77\x73\x65\x72\x5f\x69\x64']);
if(s.t82_browser_id)return s.t82_browser_id;
const id='\x42'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
await chrome.storage.local.set({t82_browser_id:id});
return id;
}
function _0x100b(){
try{
const ua=String(navigator.userAgent||'');
const os=/Android/i.test(ua)?'\x41\x6e\x64\x72\x6f\x69\x64 \ud734\ub300\ud3f0':(/iPhone|iPad/i.test(ua)?'\x69\x50\x68\x6f\x6e\x65':(/Mac OS X/i.test(ua)?'\x4d\x61\x63':(/Windows/i.test(ua)?'\x57\x69\x6e\x64\x6f\x77\x73 \x50\x43':'\x50\x43')));
const br=/Edg\//.test(ua)?'\uc5e3\uc9c0':(/Whale\//.test(ua)?'\uc6e8\uc77c':(/OPR\//.test(ua)?'\uc624\ud398\ub77c':(/Chrome\//.test(ua)?'\ud06c\ub86c':'\ube0c\ub77c\uc6b0\uc800')));
return os+' \u00b7 '+br;
}catch(e){return'';}
}
let __t82PcTagWait=null;
function _0x100c(){
if(!__t82PcTagWait)__t82PcTagWait=(async()=>{
try{
const res=await fetch(chrome.runtime.getURL('\x6d\x61\x63\x68\x69\x6e\x65\x2e\x6a\x73\x6f\x6e'),{'\x63\x61\x63\x68\x65':'\x6e\x6f-\x73\x74\x6f\x72\x65'});
if(!res.ok)return'';
const d=await res.json();
const mid=d&&d.machineId?String(d.machineId).trim():'';
if(!mid||mid==='\x50\x43\x5f\x35\x64\x61\x34\x39\x64\x38\x64\x32\x34\x66\x30\x34\x36\x64\x35\x39\x65\x63\x63\x65\x31\x33\x36\x33\x37\x63\x31\x65\x33\x64\x36')return'';
let h=0;
for(let i=0;i<mid.length;i++)h=(h*31+mid.charCodeAt(i))>>>0;
return h.toString(36).slice(-4);
}catch(e){return'';}
})();
return __t82PcTagWait;
}
async function _0x100d(owner){
let v='';
try{v=chrome.runtime.getManifest().version;}catch(e){}
const pc=await _0x100c();
return _0x100b()+(v?' \u00b7 \x76'+v:'')+' \u00b7 '+(pc||'----')+'\x2f'+String(owner||'').slice(-4);
}
function _0x100e(label){
const m=String(label||'').match(/·\s*([0-9a-z-]{4})\/[0-9A-Za-z]{1,4}(?=\s*$|\s*·\s*로그인)/);
return m&&m[1]!=='----'?m[1]:'';
}
async function _0x100f(owner){
let id='';
try{const u=(await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72'])).v2_auth_user;id=u&&u.id?String(u.id):'';}catch(e){}
return(await _0x100d(owner))+(id?' \u00b7 \ub85c\uadf8\uc778 \uc544\uc774\ub514 '+id:'');
}
async function _0x1010(r,owner){
const here=await _0x100f(owner);
let t=r.message+(r.holder?'\n\uc791\uc5c5 \uc911\uc778 \uacf3\x3a '+r.holder:'')+'\n\uc774 \uacf3\x3a '+here;
const a=_0x100e(r.holder),b=_0x100e(here);
if(a&&a===b)t+='\n(\uac19\uc740 \x50\x43 \uc785\ub2c8\ub2e4\x2e \uc774 \x50\x43\uc758 \ub2e4\ub978 \ud06c\ub86c \ud504\ub85c\ud544\u00b7\ucc3d\uc774\ub098, \uc624\ud1a0\ub9e4\ud2f0\uac00 \ub450 \uac1c \uc124\uce58\ub418\uc5b4 \uc788\ub294\uc9c0 \ud655\uc778\ud558\uc138\uc694)';
else if(r.holder&&!/·\s*v\d/.test(r.holder))t+='\n(\uc0c1\ub300 \ucabd \uc624\ud1a0\ub9e4\ud2f0\uac00 \uc608\uc804 \ubc84\uc804\uc785\ub2c8\ub2e4)';
return t;
}
async function _0x1011(op,site,owner,auth){
try{
const s=await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72','\x74\x38\x32\x5f\x6a\x6f\x62\x5f\x61\x70\x69']);
const u=auth||s.v2_auth_user,api=s.t82_job_api;
if(!u||!u.id||!u.pw||!api)return{success:true,skipped:true};
const ctl=new AbortController();
const t=setTimeout(()=>ctl.abort(),8000);
try{
const res=await fetch(api+'?\x61\x63\x74\x69\x6f\x6e=\x6a\x6f\x62\x5f\x6c\x6f\x63\x6b&\x5f\x74='+Date.now(),{
method:'\x50\x4f\x53\x54',headers:{'\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e;\x63\x68\x61\x72\x73\x65\x74=\x75\x74\x66-\x38'},redirect:'\x66\x6f\x6c\x6c\x6f\x77',signal:ctl.signal,
body:JSON.stringify({action:'\x6a\x6f\x62\x5f\x6c\x6f\x63\x6b',op:op,site:site,owner:owner,label:await _0x100d(owner),id:u.id,password:u.pw})
});
const text=await res.text();
try{return JSON.parse(text);}catch(e){return{success:true,offline:true};}
}finally{clearTimeout(t);}
}catch(e){
return{success:true,offline:true};
}
}
function _0x1012(site){
const j=__t82Jobs[site];
if(!j)return;
if(j.releaseTimer)clearTimeout(j.releaseTimer);
delete __t82Jobs[site];
_0x1011('\x72\x65\x6c\x65\x61\x73\x65',site,j.owner,j.auth);
}
async function _0x1013(site,tabId,force){
const owner=await _0x1009();
if(force&&__t82Jobs[site]){
if(__t82Jobs[site].releaseTimer)clearTimeout(__t82Jobs[site].releaseTimer);
delete __t82Jobs[site];
}
const prev=__t82Jobs[site];
if(prev&&prev.tabId!==tabId){
const alive=await new Promise(r=>chrome.tabs.get(prev.tabId,t=>r(!chrome.runtime.lastError&&!!t)));
const recent=Date.now()-(prev.lastSeen||prev.lastBeat||0)<45*1000;
const ended=!!prev.releaseTimer;
if(alive&&recent&&!ended)return{success:false,code:'\x4a\x4f\x42\x5f\x42\x55\x53\x59',where:'\x74\x61\x62',message:'\uc774 \ube0c\ub77c\uc6b0\uc800\uc758 \ub2e4\ub978 \ud0ed\uc5d0\uc11c \uc774\ubbf8 \uc774 \uc0ac\uc774\ud2b8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc785\ub2c8\ub2e4\x2e'};
if(prev.releaseTimer)clearTimeout(prev.releaseTimer);
delete __t82Jobs[site];
}
const r=await _0x1011(force?'\x66\x6f\x72\x63\x65':'\x61\x63\x71\x75\x69\x72\x65',site,owner);
if(r&&r.success){
if(!r.admin){
let auth=null;
try{
const au=(await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72'])).v2_auth_user;
if(au&&au.id&&au.pw)auth={'\x69\x64':au.id,'\x70\x77':au.pw};
}catch(e){}
if(__t82Jobs[site]&&__t82Jobs[site].releaseTimer)clearTimeout(__t82Jobs[site].releaseTimer);
__t82Jobs[site]={'\x74\x61\x62\x49\x64':tabId,'\x6f\x77\x6e\x65\x72':owner,'\x6c\x61\x73\x74\x42\x65\x61\x74':Date.now(),'\x6c\x61\x73\x74\x53\x65\x65\x6e':Date.now(),'\x72\x65\x6c\x65\x61\x73\x65\x54\x69\x6d\x65\x72':null,'\x61\x75\x74\x68':auth};
}
return{success:true,admin:!!r.admin};
}
if(!r||r.code!=='\x4a\x4f\x42\x5f\x42\x55\x53\x59')return{success:true,unchecked:true};
const here=await _0x100f(owner);
return{success:false,code:'\x4a\x4f\x42\x5f\x42\x55\x53\x59',where:'\x73\x65\x72\x76\x65\x72',holder:r.holder||'','\x68\x65\x72\x65':here,'\x73\x61\x6d\x65\x50\x63':!!_0x100e(r.holder)&&_0x100e(r.holder)===_0x100e(here),'\x62\x65\x61\x74':r.beat||'','\x66\x6f\x72\x63\x65\x64':r.forced===true,message:r.message||'\uc774\ubbf8 \ub2e4\ub978 \uacf3\uc5d0\uc11c \uc774 \uc0ac\uc774\ud2b8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc785\ub2c8\ub2e4\x2e'};
}
const T82_JOB_BUSY_KEY='\x74\x38\x32\x5f\x6a\x6f\x62\x5f\x62\x75\x73\x79\x5f\x73\x65\x65\x6e';
async function _0x1014(site,tabId,r){
if(!r||r.where!=='\x73\x65\x72\x76\x65\x72')return true;
if(r.forced)return true;
const all=(await chrome.storage.local.get([T82_JOB_BUSY_KEY]))[T82_JOB_BUSY_KEY]||{};
const now=Date.now();
let w=all[site];
if(!w||w.tabId!==tabId||now-w.last>150*1000)w={'\x74\x61\x62\x49\x64':tabId,'\x61\x74':now,'\x6c\x61\x73\x74':now,'\x62\x65\x61\x74':r.beat||''};
const real=r.beat?(!!w.beat&&w.beat!==r.beat):(now-w.at>100*1000);
w.last=now;
if(r.beat&&!w.beat)w.beat=r.beat;
if(real)delete all[site];else all[site]=w;
await chrome.storage.local.set({[T82_JOB_BUSY_KEY]:all});
return real;
}
async function _0x1015(site){
const all=(await chrome.storage.local.get([T82_JOB_BUSY_KEY]))[T82_JOB_BUSY_KEY];
if(all&&all[site]){delete all[site];await chrome.storage.local.set({[T82_JOB_BUSY_KEY]:all});}
}
chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
if(!msg||typeof msg!=='\x6f\x62\x6a\x65\x63\x74')return;
if(msg.action==='\x54\x38\x32\x5f\x4a\x4f\x42\x5f\x41\x43\x51\x55\x49\x52\x45'){
const site=String(msg.site||'');
if(!T82_JOB_SITES.includes(site)||typeof msg.tabId!=='\x6e\x75\x6d\x62\x65\x72'){sendResponse({success:true});return;}
(async()=>{
if(msg.api)await chrome.storage.local.set({t82_job_api:String(msg.api)});
sendResponse(await _0x1013(site,msg.tabId,msg.force===true));
})();
return true;
}
if(msg.action==='\x54\x38\x32\x5f\x4a\x4f\x42\x5f\x53\x54\x41\x54\x45'){
const site=String(msg.site||'');
const tabId=sender&&sender.tab?sender.tab.id:null;
if(!T82_JOB_SITES.includes(site)||tabId===null){sendResponse({ok:true});return;}
(async()=>{
const j=__t82Jobs[site];
if(msg.running){
if(j&&j.tabId===tabId){
j.lastSeen=Date.now();
if(j.releaseTimer){clearTimeout(j.releaseTimer);j.releaseTimer=null;}
if(Date.now()-j.lastBeat<T82_JOB_RENEW_MS){sendResponse({ok:true});return;}
}
const r=await _0x1013(site,tabId);
if(r.success){await _0x1015(site);sendResponse({ok:true});return;}
if(!(await _0x1014(site,tabId,r))){sendResponse({ok:true,waiting:true});return;}
sendResponse({ok:false,busy:true,message:(await _0x1010(r,await _0x1009()))+'\n\uc5ec\uae30 \uc791\uc5c5\uc740 \uba48\ucda5\ub2c8\ub2e4\x2e'});
}else{
if(j&&j.tabId===tabId&&!j.releaseTimer){
j.releaseTimer=setTimeout(()=>{const cur=__t82Jobs[site];if(cur&&cur.releaseTimer)_0x1012(site);},25000);
}
sendResponse({ok:true});
}
})();
return true;
}
});
chrome.tabs.onRemoved.addListener((tabId)=>{
for(const site of Object.keys(__t82Jobs))if(__t82Jobs[site].tabId===tabId)_0x1012(site);
});
}catch(e){}
try{
const T82_LOGOUT_VOICE='\x67\x6f\x6c\x66\x6d\x6f\x6e\x5f\x6c\x6f\x67\x6f\x75\x74\x5f\x76\x6f\x69\x63\x65\x2e\x6d\x70\x33';
let __t82OffscreenCloseTimer=null;
async function _0x1016(src){
if(!chrome.offscreen||!chrome.offscreen.createDocument)return{'\x70\x6c\x61\x79\x65\x64':false,'\x65\x72\x72\x6f\x72':'\x6e\x6f \x6f\x66\x66\x73\x63\x72\x65\x65\x6e'};
try{
let has=false;
try{
if(chrome.runtime.getContexts){
const ctx=await chrome.runtime.getContexts({'\x63\x6f\x6e\x74\x65\x78\x74\x54\x79\x70\x65\x73':['\x4f\x46\x46\x53\x43\x52\x45\x45\x4e\x5f\x44\x4f\x43\x55\x4d\x45\x4e\x54']});
has=Array.isArray(ctx)&&ctx.length>0;
}
}catch(e){}
if(!has){
try{
await chrome.offscreen.createDocument({'\x75\x72\x6c':'\x6f\x66\x66\x73\x63\x72\x65\x65\x6e\x5f\x61\x75\x64\x69\x6f\x2e\x68\x74\x6d\x6c','\x72\x65\x61\x73\x6f\x6e\x73':['\x41\x55\x44\x49\x4f\x5f\x50\x4c\x41\x59\x42\x41\x43\x4b'],'\x6a\x75\x73\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e':'\uace8\ud504\ubaac \ub85c\uadf8\uc544\uc6c3 \uc74c\uc131 \uc548\ub0b4'});
}catch(e){if(!/single offscreen|already/i.test(String(e&&e.message)))throw e;}
}
const r=await new Promise((resolve)=>{
chrome.runtime.sendMessage({'\x61\x63\x74\x69\x6f\x6e':'\x54\x38\x32\x5f\x4f\x46\x46\x53\x43\x52\x45\x45\x4e\x5f\x50\x4c\x41\x59','\x73\x72\x63':src},(res)=>{
if(chrome.runtime.lastError)resolve({'\x70\x6c\x61\x79\x65\x64':false,'\x65\x72\x72\x6f\x72':chrome.runtime.lastError.message});
else resolve(res||{'\x70\x6c\x61\x79\x65\x64':false});
});
});
clearTimeout(__t82OffscreenCloseTimer);
__t82OffscreenCloseTimer=setTimeout(()=>{try{chrome.offscreen.closeDocument();}catch(e){}},20000);
return r;
}catch(e){
return{'\x70\x6c\x61\x79\x65\x64':false,'\x65\x72\x72\x6f\x72':String(e&&e.message||e)};
}
}
chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
if(!msg||typeof msg!=='\x6f\x62\x6a\x65\x63\x74')return;
if(msg.type==='\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x53\x45\x53\x53\x49\x4f\x4e\x5f\x45\x58\x50\x49\x52\x45\x44'){
_0x1016(T82_LOGOUT_VOICE).then(sendResponse);
return true;
}
if(msg.action==='\x54\x38\x32\x5f\x4f\x46\x46\x53\x43\x52\x45\x45\x4e\x5f\x44\x4f\x4e\x45'){
clearTimeout(__t82OffscreenCloseTimer);
try{chrome.offscreen.closeDocument();}catch(e){}
}
});
}catch(e){}
try{
const T82_SESS_ALARM='\x74\x38\x32-\x73\x65\x73\x73\x69\x6f\x6e-\x63\x68\x65\x63\x6b';
const T82_SITE_URLS=['*\x3a\x2f\x2f*\x2e\x67\x6f\x6c\x66\x6d\x6f\x6e\x2e\x6e\x65\x74\x2f*','*\x3a\x2f\x2f\x67\x6f\x6c\x66\x6d\x6f\x6e\x2e\x6e\x65\x74\x2f*','*\x3a\x2f\x2f*\x2e\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f*','*\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f*','*\x3a\x2f\x2f*\x2e\x67\x6f\x6c\x66\x72\x6f\x63\x6b\x2e\x63\x6f\x2e\x6b\x72\x2f*','*\x3a\x2f\x2f\x67\x6f\x6c\x66\x72\x6f\x63\x6b\x2e\x63\x6f\x2e\x6b\x72\x2f*',
'*\x3a\x2f\x2f*\x2e\x67\x6f\x6c\x66\x6c\x61\x6e\x64\x2e\x63\x6f\x2e\x6b\x72\x2f*','*\x3a\x2f\x2f\x67\x6f\x6c\x66\x6c\x61\x6e\x64\x2e\x63\x6f\x2e\x6b\x72\x2f*','*\x3a\x2f\x2f*\x2e\x67\x6f\x6c\x66\x74\x6f\x70\x2e\x6b\x72\x2f*'];
let __t82SessBusy=false;
async function _0x1017(){
if(__t82SessBusy)return;
__t82SessBusy=true;
try{
const s=await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72','\x74\x38\x32\x5f\x61\x75\x74\x68\x5f\x61\x70\x69']);
const u=s.v2_auth_user,api=s.t82_auth_api;
if(!u||!u.id||!u.deviceId||!api)return;
const ctl=new AbortController();
const tm=setTimeout(()=>ctl.abort(),10000);
let r=null;
try{
const res=await fetch(api+'?\x61\x63\x74\x69\x6f\x6e=\x73\x65\x73\x73\x69\x6f\x6e\x5f\x63\x68\x65\x63\x6b&\x5f\x74='+Date.now(),{
method:'\x50\x4f\x53\x54',headers:{'\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e;\x63\x68\x61\x72\x73\x65\x74=\x75\x74\x66-\x38'},redirect:'\x66\x6f\x6c\x6c\x6f\x77',signal:ctl.signal,
body:JSON.stringify({'\x61\x63\x74\x69\x6f\x6e':'\x73\x65\x73\x73\x69\x6f\x6e\x5f\x63\x68\x65\x63\x6b','\x69\x64':u.id,'\x64\x65\x76\x69\x63\x65\x49\x64':u.deviceId,'\x73\x65\x73\x73\x69\x6f\x6e\x54\x6f\x6b\x65\x6e':u.sessionToken||''})
});
r=JSON.parse(await res.text());
}catch(e){return;}finally{clearTimeout(tm);}
try{
if(r&&typeof r.stamp==='\x73\x74\x72\x69\x6e\x67'&&r.stamp){
const old=(await chrome.storage.local.get(['\x74\x38\x32\x5f\x75\x70\x64\x5f\x73\x74\x61\x6d\x70'])).t82_upd_stamp||'';
if(old!==r.stamp)await chrome.storage.local.set({'\x74\x38\x32\x5f\x75\x70\x64\x5f\x73\x74\x61\x6d\x70':r.stamp});
}
}catch(e){}
if(u.isAdmin===true)return;
if(!r||r.code!=='\x43\x4f\x4e\x43\x55\x52\x52\x45\x4e\x54\x5f\x4c\x4f\x47\x49\x4e')return;
if(u.pw){
const ctl2=new AbortController();
const tm2=setTimeout(()=>ctl2.abort(),20000);
try{
const res2=await fetch(api+'?\x61\x63\x74\x69\x6f\x6e=\x76\x65\x72\x69\x66\x79&\x5f\x74='+Date.now(),{
method:'\x50\x4f\x53\x54',headers:{'\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e;\x63\x68\x61\x72\x73\x65\x74=\x75\x74\x66-\x38'},redirect:'\x66\x6f\x6c\x6c\x6f\x77',signal:ctl2.signal,
body:JSON.stringify({'\x61\x63\x74\x69\x6f\x6e':'\x76\x65\x72\x69\x66\x79','\x69\x64':u.id,'\x70\x61\x73\x73\x77\x6f\x72\x64':u.pw,'\x64\x65\x76\x69\x63\x65\x49\x64':u.deviceId,'\x73\x65\x73\x73\x69\x6f\x6e\x54\x6f\x6b\x65\x6e':u.sessionToken||'','\x6e\x65\x77\x4c\x6f\x67\x69\x6e':'','\x61\x70\x70\x56\x65\x72\x73\x69\x6f\x6e':chrome.runtime.getManifest().version})
});
const r2=JSON.parse(await res2.text());
if(!r2||r2.code!=='\x43\x4f\x4e\x43\x55\x52\x52\x45\x4e\x54\x5f\x4c\x4f\x47\x49\x4e')return;
r=r2;
}catch(e){return;}finally{clearTimeout(tm2);}
}
const now2=await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72']);
if(!now2.v2_auth_user||now2.v2_auth_user.deviceId!==u.deviceId||now2.v2_auth_user.sessionToken!==u.sessionToken)return;
await chrome.storage.local.remove(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72','\x76\x32\x5f\x69\x73\x41\x64\x6d\x69\x6e','\x76\x32\x5f\x6d\x75\x6c\x74\x69\x46\x65\x61\x74\x75\x72\x65\x41\x63\x74\x69\x76\x65']);
await chrome.storage.local.set({'\x76\x32\x5f\x61\x75\x74\x68\x5f\x69\x6e\x76\x61\x6c\x69\x64\x61\x74\x65\x64\x5f\x61\x74':Date.now(),'\x74\x38\x32\x5f\x73\x65\x73\x73\x69\x6f\x6e\x5f\x6b\x69\x63\x6b\x65\x64':{'\x61\x74':Date.now(),'\x6d\x65\x73\x73\x61\x67\x65':r.message||'','\x62\x79':r.kickedBy||''}});
try{
const tabs=await chrome.tabs.query({'\x75\x72\x6c':T82_SITE_URLS});
for(const t of tabs){try{chrome.tabs.sendMessage(t.id,{'\x61\x63\x74\x69\x6f\x6e':'\x53\x54\x4f\x50\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'},()=>void chrome.runtime.lastError);}catch(e){}}
}catch(e){}
try{
chrome.notifications.create('\x74\x38\x32-\x73\x65\x73\x73\x69\x6f\x6e-\x6b\x69\x63\x6b\x65\x64',{
'\x74\x79\x70\x65':'\x62\x61\x73\x69\x63','\x69\x63\x6f\x6e\x55\x72\x6c':'\x69\x63\x6f\x6e\x31\x32\x38\x2e\x70\x6e\x67','\x70\x72\x69\x6f\x72\x69\x74\x79':2,
'\x74\x69\x74\x6c\x65':'\uc624\ud1a0\ub9e4\ud2f0 \ub85c\uadf8\uc544\uc6c3',
'\x6d\x65\x73\x73\x61\x67\x65':'\uac19\uc740 \uc544\uc774\ub514\ub85c \ub2e4\ub978 \ucef4\ud4e8\ud130\uc5d0\uc11c \ub85c\uadf8\uc778\ub418\uc5b4 \uc774 \ucef4\ud4e8\ud130\ub294 \ub85c\uadf8\uc544\uc6c3\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e \uc9c4\ud589 \uc911\uc774\ub358 \uc791\uc5c5\ub3c4 \uba48\ucdc4\uc2b5\ub2c8\ub2e4\x2e'+(r.kickedBy?' (\ub85c\uadf8\uc778\ud55c \uacf3\x3a '+r.kickedBy+')':'')
});
}catch(e){}
}finally{
__t82SessBusy=false;
}
}
const __t82SessEnsureAlarm=()=>{
try{
chrome.alarms.get(T82_SESS_ALARM,(a)=>{if(!a)chrome.alarms.create(T82_SESS_ALARM,{'\x70\x65\x72\x69\x6f\x64\x49\x6e\x4d\x69\x6e\x75\x74\x65\x73':0.5});});
}catch(e){}
};
__t82SessEnsureAlarm();
chrome.runtime.onStartup.addListener(__t82SessEnsureAlarm);
chrome.runtime.onInstalled.addListener(__t82SessEnsureAlarm);
let __t82CourseOrderAt=0;
async function _0x1018(force){
try{
if(!force&&Date.now()-__t82CourseOrderAt<10*60*1000)return;
const s=await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72','\x74\x38\x32\x5f\x61\x75\x74\x68\x5f\x61\x70\x69','\x76\x32\x5f\x61\x75\x74\x68\x5f\x61\x70\x69\x5f\x75\x72\x6c']);
const u=s.v2_auth_user,api=s.t82_auth_api||s.v2_auth_api_url;
if(!u||!u.id||!u.pw||!api)return;
__t82CourseOrderAt=Date.now();
const res=await fetch(api+'?\x61\x63\x74\x69\x6f\x6e=\x67\x65\x74\x5f\x63\x6f\x75\x72\x73\x65\x5f\x6f\x72\x64\x65\x72&\x5f\x74='+Date.now(),{
method:'\x50\x4f\x53\x54',headers:{'\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e;\x63\x68\x61\x72\x73\x65\x74=\x75\x74\x66-\x38'},redirect:'\x66\x6f\x6c\x6c\x6f\x77',
body:JSON.stringify({'\x61\x63\x74\x69\x6f\x6e':'\x67\x65\x74\x5f\x63\x6f\x75\x72\x73\x65\x5f\x6f\x72\x64\x65\x72','\x69\x64':u.id,'\x70\x61\x73\x73\x77\x6f\x72\x64':u.pw})
});
const data=JSON.parse(await res.text());
if(!data||data.success!==true||!Array.isArray(data.orders)){console.warn('[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \ucf54\uc2a4 \uc21c\uc11c \ubc1b\uae30 \uc2e4\ud328\x3a',data&&data.message);return;}
const list=data.orders.map(o=>({'\x6e\x61\x6d\x65':String(o.name||''),'\x6f\x72\x64\x65\x72':String(o.order||'')})).filter(o=>o.name&&o.order);
await chrome.storage.local.set({'\x74\x38\x32\x5f\x63\x6f\x75\x72\x73\x65\x5f\x6f\x72\x64\x65\x72':list});
}catch(e){console.warn('[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \ucf54\uc2a4 \uc21c\uc11c \ubc1b\uae30 \uc624\ub958\x3a',e);}
}
chrome.alarms.onAlarm.addListener((al)=>{if(al&&al.name===T82_SESS_ALARM){_0x1017();_0x1018(false);}});
chrome.storage.onChanged.addListener((ch,area)=>{if(area==='\x6c\x6f\x63\x61\x6c'&&ch.v2_auth_user&&ch.v2_auth_user.newValue)setTimeout(()=>_0x1018(true),2000);});
setTimeout(()=>_0x1018(true),3000);
let __t82KmaOffUntil=0;
chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
if(!msg||msg.type!=='\x54\x38\x32\x5f\x4b\x4d\x41\x5f\x57\x45\x41\x54\x48\x45\x52')return;
(async()=>{
try{
if(Date.now()<__t82KmaOffUntil){sendResponse({'\x6f\x6b':false,'\x72\x65\x61\x73\x6f\x6e':'\x6f\x66\x66'});return;}
const s=await chrome.storage.local.get(['\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72','\x74\x38\x32\x5f\x61\x75\x74\x68\x5f\x61\x70\x69','\x76\x32\x5f\x61\x75\x74\x68\x5f\x61\x70\x69\x5f\x75\x72\x6c']);
const u=s.v2_auth_user,api=s.t82_auth_api||s.v2_auth_api_url;
if(!u||!u.id||!u.pw||!api){sendResponse({'\x6f\x6b':false,'\x72\x65\x61\x73\x6f\x6e':'\x6c\x6f\x67\x69\x6e'});return;}
const pts=(Array.isArray(msg.points)?msg.points:[]).slice(0,12)
.map(p=>({'\x6e\x61\x6d\x65':String(p.name||''),'\x6c\x61\x74':Number(p.lat),'\x6c\x6f\x6e':Number(p.lon)}));
const res=await fetch(api+'?\x61\x63\x74\x69\x6f\x6e=\x67\x65\x74\x5f\x77\x65\x61\x74\x68\x65\x72&\x5f\x74='+Date.now(),{
method:'\x50\x4f\x53\x54',headers:{'\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e;\x63\x68\x61\x72\x73\x65\x74=\x75\x74\x66-\x38'},redirect:'\x66\x6f\x6c\x6c\x6f\x77',
body:JSON.stringify({'\x61\x63\x74\x69\x6f\x6e':'\x67\x65\x74\x5f\x77\x65\x61\x74\x68\x65\x72','\x69\x64':u.id,'\x70\x61\x73\x73\x77\x6f\x72\x64':u.pw,'\x64\x61\x79':String(msg.day||''),'\x70\x6f\x69\x6e\x74\x73':pts})
});
const data=JSON.parse(await res.text());
if(!data||data.success!==true||!data.days){
__t82KmaOffUntil=Date.now()+10*60*1000;
sendResponse({'\x6f\x6b':false,'\x72\x65\x61\x73\x6f\x6e':(data&&(data.code||data.message))||'\x66\x61\x69\x6c'});
return;
}
sendResponse({'\x6f\x6b':true,'\x64\x61\x79\x73':data.days});
}catch(e){
__t82KmaOffUntil=Date.now()+10*60*1000;
sendResponse({'\x6f\x6b':false,'\x72\x65\x61\x73\x6f\x6e':String(e&&e.message||e)});
}
})();
return true;
});
chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
if(!msg||msg.type!=='\x54\x38\x32\x5f\x47\x4f\x4c\x46\x5a\x4f\x4e\x5f\x54\x45\x45\x54\x49\x4d\x45')return;
(async()=>{
try{
const ymd=String(msg.date||'').replace(/[^0-9]/g,'').slice(0,8);
const seq=String(msg.seq||'').replace(/[^0-9]/g,'');
if(ymd.length!==8||!seq){sendResponse({'\x6f\x6b':false,'\x72\x65\x61\x73\x6f\x6e':'\x62\x61\x64'});return;}
const url='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x77\x77\x77\x2e\x67\x6f\x6c\x66\x7a\x6f\x6e\x63\x6f\x75\x6e\x74\x79\x2e\x63\x6f\x6d\x2f\x72\x65\x73\x65\x72\x76\x65\x2f\x6d\x75\x6c\x74\x69\x70\x6c\x65\x2f\x74\x65\x65\x74\x69\x6d\x65\x2f\x67\x65\x74\x4c\x69\x73\x74?\x73\x65\x6c\x65\x63\x74\x44\x61\x74\x65='+ymd+
'&\x73\x65\x6c\x65\x63\x74\x48\x6f\x6c\x65\x43\x6e\x74=&\x73\x65\x6c\x65\x63\x74\x50\x65\x72\x73\x6f\x6e\x43\x6e\x74=&\x73\x65\x6c\x65\x63\x74\x54\x69\x6d\x65\x53\x65\x63\x74\x69\x6f\x6e=&\x73\x65\x6c\x65\x63\x74\x43\x61\x64\x64\x69\x65\x54\x79\x70\x65=&\x67\x6f\x6c\x66\x63\x6c\x75\x62\x53\x65\x71\x41\x72\x72='+seq;
const res=await fetch(url,{'\x63\x72\x65\x64\x65\x6e\x74\x69\x61\x6c\x73':'\x69\x6e\x63\x6c\x75\x64\x65','\x68\x65\x61\x64\x65\x72\x73':{'\x58-\x52\x65\x71\x75\x65\x73\x74\x65\x64-\x57\x69\x74\x68':'\x58\x4d\x4c\x48\x74\x74\x70\x52\x65\x71\x75\x65\x73\x74','\x41\x63\x63\x65\x70\x74':'\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e'}});
if(res.status===401||res.status===403){sendResponse({'\x6f\x6b':false,'\x6c\x6f\x67\x69\x6e':true});return;}
const txt=await res.text();
let j=null;
try{j=JSON.parse(txt);}catch(e){}
if(!j||!j.data){sendResponse({'\x6f\x6b':false,'\x6c\x6f\x67\x69\x6e':/login|로그인/i.test(txt),'\x72\x65\x61\x73\x6f\x6e':'\x66\x6f\x72\x6d\x61\x74 '+res.status});return;}
const clubs=j.data.reserveDayTeetimeList||[];
const club=clubs.find(c=>String(c.golfclubSeq)===seq)||clubs[0]||{};
const times=(club.teetime||[]).map(t=>({
'\x74\x69\x6d\x65':String(t.bookgTime||''),'\x63\x6f\x75\x72\x73\x65':String(t.courseName||''),'\x70\x61\x72\x74':String(t.partName||''),
'\x61\x6d\x74\x34':String(t.amt4||''),'\x61\x6d\x74\x33':String(t.amt3||''),'\x61\x6d\x74\x32':String(t.amt2||''),'\x61\x6d\x74\x34\x4f\x72\x67':String(t.amt4Org||''),
'\x69\x6e\x77\x6f\x6e':String(t.inwonViewText||''),'\x63\x61\x64\x64\x69\x65':String(t.caddieScdNm||''),'\x68\x6f\x6c\x65':String(t.holeName||''),
'\x64\x69\x73\x63\x6f\x75\x6e\x74':String(t.discountName||'')
}));
sendResponse({'\x6f\x6b':true,'\x63\x6c\x75\x62':String(club.golfclubName||''),'\x74\x69\x6d\x65\x73':times});
}catch(e){
sendResponse({'\x6f\x6b':false,'\x72\x65\x61\x73\x6f\x6e':String(e&&e.message||e)});
}
})();
return true;
});
chrome.storage.onChanged.addListener((ch,area)=>{if(area==='\x6c\x6f\x63\x61\x6c'&&ch.v2_auth_user&&ch.v2_auth_user.newValue)setTimeout(_0x1017,3000);});
}catch(e){}
