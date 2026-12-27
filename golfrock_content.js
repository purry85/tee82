(function _0x1000(){
function _0x1001(methodName){
try{
var iframe=document.createElement('\x69\x66\x72\x61\x6d\x65');
iframe.style.display='\x6e\x6f\x6e\x65';
(document.head||document.documentElement||document.body).appendChild(iframe);
var cleanFn=iframe.contentWindow.console[methodName];
var boundFn=Function.prototype.bind.call(cleanFn,console);
(document.head||document.documentElement||document.body).removeChild(iframe);
return boundFn;
}catch(e){
var curr=console[methodName];
if(curr&&!curr.__isTeeWrapped){
return Function.prototype.bind.call(curr,console);
}
return function(){};
}
}
if(!window.__golftee82_orig_console){
window.__golftee82_orig_console={
log:_0x1001('\x6c\x6f\x67'),
warn:_0x1001('\x77\x61\x72\x6e'),
info:_0x1001('\x69\x6e\x66\x6f'),
debug:_0x1001('\x64\x65\x62\x75\x67'),
error:_0x1001('\x65\x72\x72\x6f\x72')
};
}
})();
var _rawLog=window.__golftee82_orig_console.log;
var _rawWarn=window.__golftee82_orig_console.warn;
var _rawInfo=window.__golftee82_orig_console.info;
var _rawDebug=window.__golftee82_orig_console.debug;
var _rawError=window.__golftee82_orig_console.error;
window.__golftee82_isDebugAdmin=window.__golftee82_isDebugAdmin||false;
var isDebugAdmin=window.__golftee82_isDebugAdmin;
var _teeInLog=false;
var _teeInWarn=false;
var _teeInInfo=false;
var _teeInDebug=false;
var _teeInError=false;
try{
chrome.storage.local.get(['\x76\x32\x5f\x69\x73\x41\x64\x6d\x69\x6e','\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72'],function(res){
if(res&&(res.v2_isAdmin===true||(res.v2_auth_user&&(res.v2_auth_user.id==='\x61\x64\x6d\x69\x6e'||res.v2_auth_user.id==='\x61\x64\x6d\x69\x6e\x69\x73\x74\x72\x61\x74\x6f\x72')))){
isDebugAdmin=true;
window.__golftee82_isDebugAdmin=true;
}
});
if(chrome.storage&&chrome.storage.onChanged&&!window.__golftee82_grk_storage_listener_added){
window.__golftee82_grk_storage_listener_added=true;
chrome.storage.onChanged.addListener(function(changes,areaName){
if(areaName==='\x6c\x6f\x63\x61\x6c'){
if(changes.v2_isAdmin!==undefined){
isDebugAdmin=!!changes.v2_isAdmin.newValue;
window.__golftee82_isDebugAdmin=isDebugAdmin;
if(!isDebugAdmin){
try{console.clear();}catch(e){}
}
}
if(changes.v2_auth_user!==undefined){
var u=changes.v2_auth_user.newValue;
if(u&&(u.id==='\x61\x64\x6d\x69\x6e'||u.id==='\x61\x64\x6d\x69\x6e\x69\x73\x74\x72\x61\x74\x6f\x72')){
isDebugAdmin=true;
window.__golftee82_isDebugAdmin=true;
}else if(!changes.v2_isAdmin||!changes.v2_isAdmin.newValue){
isDebugAdmin=false;
window.__golftee82_isDebugAdmin=false;
try{console.clear();}catch(e){}
}
}
}
});
}
}catch(e){}
if(!window.__golftee82_console_wrapped){
window.__golftee82_console_wrapped=true;
var wrappedLog=function(){
if(_teeInLog)return;
_teeInLog=true;
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawLog.apply(console,arguments);
}
}catch(e){}finally{
_teeInLog=false;
}
};
wrappedLog.__isTeeWrapped=true;
console.log=wrappedLog;
var wrappedInfo=function(){
if(_teeInInfo)return;
_teeInInfo=true;
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawInfo.apply(console,arguments);
}
}catch(e){}finally{
_teeInInfo=false;
}
};
wrappedInfo.__isTeeWrapped=true;
console.info=wrappedInfo;
var wrappedDebug=function(){
if(_teeInDebug)return;
_teeInDebug=true;
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawDebug.apply(console,arguments);
}
}catch(e){}finally{
_teeInDebug=false;
}
};
wrappedDebug.__isTeeWrapped=true;
console.debug=wrappedDebug;
var wrappedWarn=function(){
if(_teeInWarn)return;
_teeInWarn=true;
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawWarn.apply(console,arguments);
}
}catch(e){}finally{
_teeInWarn=false;
}
};
wrappedWarn.__isTeeWrapped=true;
console.warn=wrappedWarn;
var wrappedError=function(){
if(_teeInError)return;
_teeInError=true;
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawError.apply(console,arguments);
}else{
var firstArg=arguments[0];
if(typeof firstArg==='\x73\x74\x72\x69\x6e\x67'&&(firstArg.includes('\uace8\ud504')||firstArg.includes('\ub9e4\ud06c\ub85c')||firstArg.includes('\x54\x65\x65\x38\x32')||firstArg.includes('\uc790\ub3d9')||firstArg.includes('\uc2a4\ub9c8\ud2b8'))){
return;
}
_rawError.apply(console,arguments);
}
}catch(e){}finally{
_teeInError=false;
}
};
wrappedError.__isTeeWrapped=true;
console.error=wrappedError;
}
document.addEventListener('\x6b\x65\x79\x64\x6f\x77\x6e',function(e){
if(isDebugAdmin)return;
if(e.key==='\x46\x31\x32'||e.keyCode===123){
e.preventDefault();
e.stopPropagation();
return false;
}
if(e.ctrlKey&&e.shiftKey&&(['\x49','\x69','\x4a','\x6a','\x43','\x63'].indexOf(e.key)!==-1||[73,74,67].indexOf(e.keyCode)!==-1)){
e.preventDefault();
e.stopPropagation();
return false;
}
if(e.ctrlKey&&(e.key==='\x75'||e.key==='\x55'||e.keyCode===85)){
e.preventDefault();
e.stopPropagation();
return false;
}
},true);
document.addEventListener('\x63\x6f\x6e\x74\x65\x78\x74\x6d\x65\x6e\x75',function(e){
if(isDebugAdmin)return;
var t=e.target;
if(t&&(t.tagName==='\x49\x4e\x50\x55\x54'||t.tagName==='\x54\x45\x58\x54\x41\x52\x45\x41'))return;
e.preventDefault();
return false;
},true);
let isRegistrationRunning=false;
let shouldStopRegistration=false;
function _0x1002(active){
isRegistrationRunning=Boolean(active);
try{
if(active){
document.documentElement.setAttribute('\x64\x61\x74\x61-\x74\x65\x65\x38\x32-\x61\x63\x74\x69\x76\x65','\x74\x72\x75\x65');
window.postMessage({type:'\x5f\x5f\x53\x45\x54\x5f\x54\x45\x45\x38\x32\x5f\x41\x55\x54\x4f\x5f\x41\x43\x54\x49\x56\x45\x5f\x5f',active:true},'*');
}else{
document.documentElement.removeAttribute('\x64\x61\x74\x61-\x74\x65\x65\x38\x32-\x61\x63\x74\x69\x76\x65');
window.postMessage({type:'\x5f\x5f\x53\x45\x54\x5f\x54\x45\x45\x38\x32\x5f\x41\x55\x54\x4f\x5f\x41\x43\x54\x49\x56\x45\x5f\x5f',active:false},'*');
}
}catch(e){}
}
window.addEventListener('\x6d\x65\x73\x73\x61\x67\x65',async(e)=>{
if(e.data&&e.data.type==='\x5f\x5f\x55\x49\x5f\x44\x49\x41\x4c\x4f\x47\x5f\x4e\x4f\x54\x49\x43\x45\x5f\x5f'){
const alertText=e.data.text||'';
console.log("[\uace8\ud504\ub77d \x41\x6c\x65\x72\x74 \uc218\uc2e0]\x3a",alertText);
if(alertText.includes('\ub4f1\ub85d\ub418\uc5c8\uc2b5\ub2c8\ub2e4')||alertText.includes('\ub4f1\ub85d \uc644\ub8cc')||alertText.includes('\uc131\uacf5')||alertText.includes('\uc644\ub8cc')){
console.log("\ud83c\udf89 [\uace8\ud504\ub77d] '\ub4f1\ub85d\ub418\uc5c8\uc2b5\ub2c8\ub2e4' \uac10\uc9c0! \uc131\uacf5 \ucc98\ub9ac \ubc0f \ub2e4\uc74c \uac74 \uc900\ube44\x2e\x2e\x2e");
await _0x102a('\x64\x69\x61\x6c\x6f\x67\x5f\x6e\x6f\x74\x69\x63\x65');
return;
}
if(alertText.includes('\ucd08\uacfc')||alertText.includes('\uad8c\ud55c')||alertText.includes('\ub85c\uadf8\uc778')||alertText.includes('\uc81c\ud55c')){
shouldStopRegistration=true;
_0x1002(false);
_0x1004({
desc:`\u26a0\ufe0f ${alertText}`,
isStopped:true
});
try{
await new Promise(r=>chrome.storage.local.set({
golfrock_task:null,
golfrock_isRegistrationRunning:false
},r));
}catch(err){}
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x46\x52\x4f\x43\x4b\x5f\x53\x54\x4f\x50\x50\x45\x44',
reason:alertText
});
}
}
});
function _0x1003(){
let hud=document.getElementById('\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70');
if(hud)return hud;
hud=document.createElement('\x64\x69\x76');
hud.id='\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70';
hud.style.cssText=`
        position: fixed !important;
        bottom: 24px !important;
        right: 20px !important;
        width: 330px !important;
        max-width: 92vw !important;
        background: #FFFFFF !important;
        border: 1px solid #E2E8F0 !important;
        border-radius: 12px !important;
        box-shadow: 0 18px 40px -16px rgba(15, 23, 42, 0.35) !important;
        z-index: 2147483647 !important;
        font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', 'Segoe UI', Roboto, sans-serif !important;
        padding: 15px 16px !important;
        box-sizing: border-box !important;
        color: #0F172A !important;
        transition: opacity 0.3s ease, transform 0.3s ease !important;
        display: block !important;
    `;
hud.innerHTML=`
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 6px; font-weight: 800; font-size: 13.5px; color: #0F172A;">
                
                <span id="grk_status_panel_title">\uace8\ud504\ub77d \uc790\ub3d9 \ub4f1\ub85d \uc9c4\ud589 \uc911</span>
            </div>
            
        </div>
        <div id="grk_status_panel_desc" style="font-size: 12px; color: #475569; margin-bottom: 9px; line-height: 1.4; word-break: break-all; min-height: 28px;">
            \uace8\ud504\ub77d \ud654\uba74\uc744 \uc900\ube44\ud558\uace0 \uc788\uc2b5\ub2c8\ub2e4...
        </div>
        <div style="background: #F1F5F9; border-radius: 10px; height: 9px; overflow: hidden; margin-bottom: 9px; box-shadow: none;">
            <div id="grk_status_panel_bar" style="background: linear-gradient(90deg, #10B981, #0EA5E9 60%, #3B82F6); height: 100%; width: 0%; transition: width 0.35s ease; border-radius: 10px;"></div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <div id="grk_status_panel_count" style="font-size: 11.5px; font-weight: 800; color: #2F7CF6;">
                0 / 0\uac74 \uc644\ub8cc
            </div>
            <button id="grk_status_panel_stop" style="
                background: #FFFFFF !important;
                color: #DC2626 !important;
                border:  1px solid #FECACA !important;
                padding: 5px 12px !important;
                border-radius: 6px !important;
                font-size: 11px !important;
                font-weight: 700 !important;
                cursor: pointer !important;
                box-shadow: none !important;
                transition: background 0.15s !important;
            ">\uc911\ub2e8</button>
        </div>
    `;
(document.body||document.documentElement).appendChild(hud);
const stopBtn=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x73\x74\x6f\x70');
if(stopBtn){
stopBtn.addEventListener('\x63\x6c\x69\x63\x6b',async()=>{
console.log("[\uace8\ud504\ub77d \x48\x55\x44] \uc0ac\uc6a9\uc790\uac00 \uc628\uc2a4\ud06c\ub9b0 \uc911\ub2e8 \ud074\ub9ad");
shouldStopRegistration=true;
_0x1002(false);
try{
await new Promise(r=>chrome.storage.local.set({
golfrock_task:null,
golfrock_isRegistrationRunning:false
},r));
}catch(e){}
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x46\x52\x4f\x43\x4b\x5f\x53\x54\x4f\x50\x50\x45\x44'});
_0x1004({
desc:'\ud83d\uded1 \uc0ac\uc6a9\uc790\uc5d0 \uc758\ud574 \uc790\ub3d9 \ub4f1\ub85d\uc774 \uc911\ub2e8\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e',
isStopped:true
});
setTimeout(_0x1005,1800);
});
}
return hud;
}
function _0x1004({title,desc,current,total,isCompleted,isStopped}){
const hud=_0x1003();
if(!hud)return;
if(title){
const titleEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x74\x69\x74\x6c\x65');
if(titleEl)titleEl.innerText=title;
}
if(desc){
const descEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl)descEl.innerText=desc;
}
const barEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x62\x61\x72');
const countEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x63\x6f\x75\x6e\x74');
if(total&&total>0){
const cur=current||0;
const pct=Math.min(100,Math.round((cur/total)*100));
if(barEl)barEl.style.width=`${pct}%`;
if(countEl)countEl.innerText=`${cur} / ${total}\uac74 (${pct}%)`;
}
if(isCompleted){
if(barEl)barEl.style.width='\x31\x30\x30%';
const descEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl)descEl.innerText=`\ud83c\udf89 \ucd1d ${total||''}\uac74\uc758 \ub4f1\ub85d\uc774 \ubaa8\ub450 \uc644\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4!`;
const countEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x63\x6f\x75\x6e\x74');
if(countEl)countEl.innerText=`${total}/${total}\uac74 \uc644\ub8cc (100%)`;
setTimeout(_0x1005,2600);
}
if(isStopped){
const barEl=hud.querySelector('\x23\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x62\x61\x72');
if(barEl)barEl.style.background='\x23\x45\x46\x34\x34\x34\x34';
setTimeout(_0x1005,2000);
}
}
function _0x1005(){
const hud=document.getElementById('\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70');
if(hud){
hud.style.opacity='\x30';
hud.style.transform='\x74\x72\x61\x6e\x73\x6c\x61\x74\x65\x59(-\x31\x30\x70\x78)';
setTimeout(()=>hud.remove(),300);
}
}
window.__t82BgTimer=window.__t82BgTimer||(function(){
let port=null,seq=0;
const waits=new Map();
function _0x1006(){
try{
port=chrome.runtime.connect({name:'\x74\x38\x32-\x74\x69\x6d\x65\x72'});
port.onMessage.addListener((m)=>{const f=m&&waits.get(m.id);if(f)f();});
port.onDisconnect.addListener(()=>{port=null;});
}catch(e){port=null;}
}
function _0x1007(ms){
return new Promise((resolve)=>{
let done=false,id=0,t=null;
const fin=()=>{if(done)return;done=true;if(id)waits.delete(id);if(t)clearTimeout(t);resolve();};
t=setTimeout(fin,ms);
if(document.visibilityState==='\x76\x69\x73\x69\x62\x6c\x65')return;
try{
if(!port)_0x1006();
if(port){id=++seq;waits.set(id,fin);port.postMessage({id,ms});}
}catch(e){}
});
}
return{'\x61\x66\x74\x65\x72':_0x1007};
})();
async function _0x1008(ms,isStopped){
const end=Date.now()+(Number(ms)||0);
while(true){
if(isStopped&&isStopped())return;
const left=end-Date.now();
if(left<=0)return;
await window.__t82BgTimer.after(Math.min(left,100));
}
}
function _0x1009(ms){
return _0x1008(ms,()=>shouldStopRegistration);
}
function _0x100a(actionType='\x6e\x6f\x72\x6d\x61\x6c',stepPreset='\x68\x75\x6d\x61\x6e'){
let minMs=380;
let maxMs=950;
if(stepPreset==='\x73\x6c\x6f\x77'){
minMs=700;maxMs=1500;
}else if(stepPreset==='\x66\x61\x73\x74'){
minMs=180;maxMs=450;
}else if(stepPreset==='\x74\x75\x72\x62\x6f'){
minMs=80;maxMs=180;
}else{
minMs=380;maxMs=950;
}
if(actionType==='\x63\x6f\x75\x72\x73\x65\x5f\x73\x65\x61\x72\x63\x68'||actionType==='\x61\x6a\x61\x78\x5f\x77\x61\x69\x74'){
minMs=Math.round(minMs*1.3);
maxMs=Math.round(maxMs*1.6);
}else if(actionType==='\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74'){
minMs=Math.round(minMs*1.4);
maxMs=Math.round(maxMs*1.7);
}else if(actionType==='\x74\x79\x70\x69\x6e\x67'){
minMs=Math.round(minMs*1.0);
maxMs=Math.round(maxMs*1.2);
}
const rand=(Math.random()+Math.random()+Math.random())/3;
return Math.floor(rand*(maxMs-minMs)+minMs);
}
function _0x100b(preset='\x73\x61\x66\x65'){
let minMs=2000,maxMs=4200;
if(preset==='\x73\x74\x65\x61\x6c\x74\x68'){
minMs=3500;maxMs=7000;
}else if(preset==='\x66\x61\x73\x74'){
minMs=1000;maxMs=2200;
}else if(preset==='\x74\x75\x72\x62\x6f'){
minMs=500;maxMs=1000;
}else{
minMs=2000;maxMs=4200;
}
const rand=(Math.random()+Math.random())/2;
return Math.floor(rand*(maxMs-minMs)+minMs);
}
async function _0x100c(el){
if(!el)return;
try{
el.scrollIntoView({behavior:'\x73\x6d\x6f\x6f\x74\x68',block:'\x63\x65\x6e\x74\x65\x72'});
}catch(e){}
const rect=el.getBoundingClientRect();
const jitterX=(Math.random()-0.5)*(rect.width*0.3||10);
const jitterY=(Math.random()-0.5)*(rect.height*0.3||10);
const x=rect.left+rect.width/2+jitterX;
const y=rect.top+rect.height/2+jitterY;
const opts={bubbles:true,cancelable:true,view:window,clientX:x,clientY:y};
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
await _0x1009(Math.floor(Math.random()*30+20));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
await _0x1009(Math.floor(Math.random()*50+40));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
el.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}
async function _0x100d(el,val){
if(!el)return;
try{
el.scrollIntoView({behavior:'\x73\x6d\x6f\x6f\x74\x68',block:'\x63\x65\x6e\x74\x65\x72'});
}catch(e){}
el.focus();
el.value='';
el.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
const str=String(val);
el.value=str;
el.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
el.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
async function _0x100e(el,dateStr){
if(!el)return false;
try{
el.scrollIntoView({behavior:'\x73\x6d\x6f\x6f\x74\x68',block:'\x63\x65\x6e\x74\x65\x72'});
}catch(e){}
el.focus();
const isoDate=_0x1017(dateStr);
if(!isoDate)return false;
console.log(`[\uace8\ud504\ub77d] \ub0a0\uc9dc \uc124\uc815 \uc2dc\uc791:`,isoDate,`(\ud0dc\uadf8: ${el.tagName}, type: ${el.type})`);
const isDateType=(el.type==='\x64\x61\x74\x65');
try{
const nativeSetter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'\x76\x61\x6c\x75\x65')?.set;
if(nativeSetter){
nativeSetter.call(el,isoDate);
}else{
el.value=isoDate;
}
}catch(e){
el.value=isoDate;
}
try{
el.setAttribute('\x76\x61\x6c\x75\x65',isoDate);
el.value=isoDate;
}catch(e){}
if(isDateType){
const parts=isoDate.split('-');
if(parts.length===3){
const y=parseInt(parts[0],10);
const m=parseInt(parts[1],10);
const d=parseInt(parts[2],10);
if(!isNaN(y)&&!isNaN(m)&&!isNaN(d)){
try{
el.valueAsDate=new Date(Date.UTC(y,m-1,d));
}catch(e){}
try{
el.valueAsNumber=Date.UTC(y,m-1,d);
}catch(e){}
}
}
}
if(!isDateType&&el.value!==isoDate){
el.value=isoDate;
}
el.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
el.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
if(typeof el.onchange==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
try{el.onchange();}catch(e){}
}
el.blur();
console.log(`[\uace8\ud504\ub77d] \ub0a0\uc9dc \uc124\uc815 \uc644\ub8cc -> \ucd5c\uc885 \ud544\ub4dc value: '${el.value}'`);
return true;
}
function _0x100f(name){
const s=String(name==null?'':name).toLowerCase().replace(/[\s·]+/g,'');
if(!s)return'';
const tail=(idx,len)=>s.slice(idx,idx+14).replace(/^(?:cc|gc)/,'').replace(/^[\(\[\-_\/.,]+/,'');
let m=s.match(/클럽72|club72/);
if(m){
const w=tail(m.index+m[0].length);
if(/^(?:오션|ocean|오(?=[.…)\]]|$))/.test(w))return'\x43\x37\x32\x3a\x4f\x43\x45\x41\x4e';
if(/^(?:하늘|sky|하(?=[.…)\]]|$))/.test(w))return'\x43\x37\x32\x3a\x53\x4b\x59';
return'\x43\x37\x32\x3a\x4c\x43';
}
if(/클오/.test(s))return'\x43\x37\x32\x3a\x4f\x43\x45\x41\x4e';
if(/클하/.test(s))return'\x43\x37\x32\x3a\x53\x4b\x59';
m=s.match(/떼제베/);
if(m){
const w=tail(m.index+m[0].length);
if(/^(?:동북|한울|마루|동(?=[.…)\]]|$)|한(?=[.…)\]]|$))/.test(w))return'\x54\x4a\x42\x3a\x4e\x45';
return'\x54\x4a\x42\x3a\x53\x57';
}
m=s.match(/비에이비스타?|bavista|ba비스타/);
if(m){
const w=tail(m.index+m[0].length).replace(/^(?:골프장|골프클럽)/,'').replace(/^[\(\[\-_\/.,]+/,'');
return/^(?:p\d*(?![a-z])|퍼블릭|대중제|public)/.test(w)?'\x42\x41\x3a\x50':'\x42\x41\x3a\x4d';
}
m=s.match(/알펜시아|알펜/);
if(m){
const w=tail(m.index+m[0].length);
return/^700/.test(w)?'\x41\x4c\x50\x3a\x37\x30\x30':'\x41\x4c\x50\x3a\x4d\x4d';
}
return'';
}
function _0x1010(a,b,skipBA){
const fa=_0x100f(a),fb=_0x100f(b);
if(!fa||!fb)return false;
const ga=fa.split('\x3a')[0],gb=fb.split('\x3a')[0];
if(ga!==gb)return false;
if(skipBA&&ga==='\x42\x41')return false;
return fa!==fb;
}
function _0x1011(optionTexts,targets,skipBA){
let tf='';
for(const t of(targets||[])){const f=_0x100f(t);if(f){tf=f;break;}}
if(!tf||(skipBA&&tf.startsWith('\x42\x41\x3a')))return[];
const out=[];
(optionTexts||[]).forEach((o,i)=>{if(_0x100f(o)===tf)out.push(i);});
return out;
}
function _0x1012(name){
if(!name)return'';
let clean=String(name).toLowerCase();
clean=clean.replace(/\[.*?\]/g,'').trim();
clean=clean.replace(/cc|gc|골프장|골프클럽|컨트리클럽/gi,'').trim();
clean=clean.replace(/[\s\-_]/g,'');
clean=clean.replace(/\./g,'\x2f');
return clean;
}
function _0x1013(name){
if(!name)return'';
let clean=String(name).toLowerCase();
clean=clean.replace(/\(.*?\)/g,'').replace(/\[.*?\]/g,'').trim();
clean=clean.replace(/cc|gc|골프장|골프클럽|컨트리클럽/gi,'').trim();
clean=clean.replace(/[\s\-_]/g,'');
return clean;
}
function _0x1014(name){
if(!name)return[];
const match=String(name).match(/\((.*?)\)/);
if(!match)return[];
return match[1].split(/[\/.,+~_|\s]+/).map(s=>s.trim().toLowerCase()).filter(Boolean);
}
const normalizeGolfName=_0x1013;
function _0x1015(regStr){
if(!regStr)return'';
const s=String(regStr).trim();
if(s.includes('\ubd81\ubd80'))return'\uacbd\uae30\ubd81\ubd80';
if(s.includes('\ub0a8\ubd80'))return'\uacbd\uae30\ub0a8\ubd80';
if(s.includes('\ub3d9\ubd80'))return'\uacbd\uae30\ub0a8\ubd80';
if(s.includes('\uc778\ucc9c')||s.includes('\uacbd\uc778'))return'\uacbd\uae30\ub0a8\ubd80';
if(s.includes('\uac15\uc6d0'))return'\uac15\uc6d0';
if(s.includes('\ucda9\uccad')||s.includes('\ucda9\ubd81')||s.includes('\ucda9\ub0a8'))return'\ucda9\uccad';
if(s.includes('\uacbd\uc0c1')||s.includes('\uacbd\ubd81')||s.includes('\uacbd\ub0a8'))return'\uacbd\uc0c1';
if(s.includes('\uc804\ub77c')||s.includes('\uc804\ubd81')||s.includes('\uc804\ub0a8'))return'\uc804\ub77c';
if(s.includes('\uc81c\uc8fc'))return'\uc81c\uc8fc';
if(s.includes('\uacbd\uae30'))return'\uacbd\uae30';
return s;
}
function _0x1016(mon,day){
const now=new Date();
const floor=new Date(now.getFullYear(),now.getMonth(),now.getDate()-60).getTime();
for(const y of[now.getFullYear()-1,now.getFullYear(),now.getFullYear()+1]){
if(new Date(y,parseInt(mon,10)-1,parseInt(day,10)).getTime()>=floor)return y;
}
return now.getFullYear()+1;
}
function _0x1017(dateStr){
if(!dateStr)return'';
const now=new Date();
const currentYear=now.getFullYear();
const clean=String(dateStr).trim();
const mFull=clean.match(/(\d{4})[./\-](\d{1,2})[./\-](\d{1,2})/);
if(mFull){
return`${mFull[1]}-${String(mFull[2]).padStart(2,'\x30')}-${String(mFull[3]).padStart(2,'\x30')}`;
}
const mKoreanFull=clean.match(/(\d{4})\s*년\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일?/);
if(mKoreanFull){
return`${mKoreanFull[1]}-${String(mKoreanFull[2]).padStart(2,'\x30')}-${String(mKoreanFull[3]).padStart(2,'\x30')}`;
}
const mKoreanShort=clean.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일?/);
if(mKoreanShort){
return`${_0x1016(mKoreanShort[1],mKoreanShort[2])}-${String(mKoreanShort[1]).padStart(2,'\x30')}-${String(mKoreanShort[2]).padStart(2,'\x30')}`;
}
const mShort=clean.match(/(\d{1,2})[./\-](\d{1,2})/);
if(mShort){
return`${_0x1016(mShort[1],mShort[2])}-${String(mShort[1]).padStart(2,'\x30')}-${String(mShort[2]).padStart(2,'\x30')}`;
}
return clean;
}
function _0x1018(timeStr){
if(!timeStr)return'';
const digits=String(timeStr).replace(/\D/g,'');
if(digits.length>=4){
return digits.substring(0,4);
}else if(digits.length===3){
return'\x30'+digits;
}
return digits.padStart(4,'\x30');
}
function _0x1019(feeStr){
if(!feeStr)return{man:'',isInquiry:true};
const clean=String(feeStr).trim();
if(clean.includes('\ubb38\uc758')||clean==='\x30'){
return{man:'',isInquiry:true};
}
const noComma=clean.replace(/,/g,'');
const numMatch=noComma.match(/([0-9]+(?:\.[0-9]+)?)/);
if(numMatch){
let floatVal=parseFloat(numMatch[1]);
if(!isNaN(floatVal)){
if(floatVal>=500){
floatVal=Math.round((floatVal/10000)*10)/10;
}
return{man:String(floatVal),isInquiry:false};
}
}
return{man:'',isInquiry:true};
}
function _0x101a(){
const byName=document.querySelector('\x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x61\x72\x65\x61"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x73\x5f\x61\x72\x65\x61"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x7a\x6f\x6e\x65"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x72\x65\x67\x69\x6f\x6e"], \x73\x65\x6c\x65\x63\x74[\x69\x64="\x61\x72\x65\x61"], \x73\x65\x6c\x65\x63\x74[\x69\x64="\x73\x5f\x61\x72\x65\x61"]');
if(byName)return byName;
const allLabels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e'));
for(const el of allLabels){
if(el.textContent.trim()==='\uc9c0\uc5ed'&&el.offsetHeight>0){
const row=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.parentElement;
if(row){
const sel=row.querySelector('\x73\x65\x6c\x65\x63\x74');
if(sel)return sel;
}
}
}
return document.querySelector('\x66\x6f\x72\x6d \x73\x65\x6c\x65\x63\x74')||document.querySelector('\x73\x65\x6c\x65\x63\x74');
}
function _0x101b(){
const byName=document.querySelector('\x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x67\x6f\x6c\x66"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x67\x6f\x6c\x66\x5f\x6e\x61\x6d\x65"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x63\x63"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x67\x6f\x6c\x66\x5f\x63\x6f\x64\x65"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x63\x63\x5f\x63\x6f\x64\x65"], \x73\x65\x6c\x65\x63\x74[\x69\x64="\x67\x6f\x6c\x66"], \x73\x65\x6c\x65\x63\x74[\x69\x64="\x67\x6f\x6c\x66\x5f\x6e\x61\x6d\x65"], \x73\x65\x6c\x65\x63\x74[\x69\x64="\x63\x63"]');
if(byName)return byName;
const allLabels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e'));
for(const el of allLabels){
if(el.textContent.trim()==='\uace8\ud504\uc7a5'&&el.offsetHeight>0){
const row=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.parentElement;
if(row){
const sel=row.querySelector('\x73\x65\x6c\x65\x63\x74');
if(sel)return sel;
}
}
}
const allSelects=Array.from(document.querySelectorAll('\x66\x6f\x72\x6d \x73\x65\x6c\x65\x63\x74, \x73\x65\x6c\x65\x63\x74'));
if(allSelects.length>1){
return allSelects[1];
}
return null;
}
function _0x101c(){
const allLabels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e'));
for(const el of allLabels){
const txt=el.textContent.trim();
if((txt==='\ub0a0\uc9dc'||txt.startsWith('\ub0a0\uc9dc'))&&el.offsetHeight>0){
const row=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.parentElement;
if(row){
const inps=Array.from(row.querySelectorAll('\x69\x6e\x70\x75\x74'));
for(const inp of inps){
if(inp.type!=='\x68\x69\x64\x64\x65\x6e'&&inp.offsetHeight>0){
return inp;
}
}
}
}
}
const formDateInps=Array.from(document.querySelectorAll('\x66\x6f\x72\x6d \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x64\x61\x74\x65"], \x74\x61\x62\x6c\x65 \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x64\x61\x74\x65"]'));
for(const inp of formDateInps){
if(inp.offsetHeight>0)return inp;
}
const allDateInps=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x64\x61\x74\x65"]'));
for(const inp of allDateInps){
if(inp.offsetHeight>0)return inp;
}
const byName=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x64\x61\x74\x65"], \x69\x6e\x70\x75\x74[\x69\x64*="\x64\x61\x74\x65"], \x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\ub0a0\uc9dc"]'));
for(const inp of byName){
if(inp.type!=='\x68\x69\x64\x64\x65\x6e'&&inp.offsetHeight>0)return inp;
}
return document.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x64\x61\x74\x65"]')||document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x64\x61\x74\x65"]');
}
function _0x101d(){
const byPlaceholder=document.querySelector('\x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\x30\x38\x33\x30"], \x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\x34\uc790\ub9ac"], \x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\uc2dc\ubd84"]');
if(byPlaceholder)return byPlaceholder;
const byName=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x74\x69\x6d\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x74\x65\x65"], \x69\x6e\x70\x75\x74[\x69\x64*="\x74\x69\x6d\x65"], \x69\x6e\x70\x75\x74[\x69\x64*="\x74\x65\x65"]');
if(byName)return byName;
const allLabels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e'));
for(const el of allLabels){
if((el.textContent.trim()==='\ud2f0\uc5c5\uc2dc\uac04'||el.textContent.trim()==='\uc2dc\uac04')&&el.offsetHeight>0){
const row=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.parentElement;
if(row){
const inp=row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x6c"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])');
if(inp)return inp;
}
}
}
return null;
}
function _0x101e(){
let fieldPayInput=null;
let prePayInput=null;
let prePayCheckbox=null;
let inquiryCheckbox=null;
const allElements=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e, \x70'));
for(const el of allElements){
if(el.offsetHeight<=0&&el.offsetWidth<=0)continue;
const text=el.textContent.replace(/\s+/g,'');
if(text==='\ud604\uc7a5\uacb0\uc81c'||text==='\ud604\uc7a5\uac00'||text==='\ud604\uc7a5'){
const row=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.closest('\x2e\x72\x6f\x77')||el.parentElement;
if(row){
if(!fieldPayInput){
fieldPayInput=row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])');
}
const chk=row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
if(chk&&!inquiryCheckbox)inquiryCheckbox=chk;
}
}
if(text==='\uc120\uacb0\uc81c'||text==='\uc120\uacb0\uc81c\uae08\uc561'||text==='\uc120\uc785\uac00'||text==='\uc120\uc785\uae08'){
const row=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.closest('\x2e\x72\x6f\x77')||el.parentElement;
if(row){
if(!prePayInput){
prePayInput=row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])');
}
const chk=row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
if(chk&&!prePayCheckbox)prePayCheckbox=chk;
}
}
}
const allCheckboxes=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]'));
for(const c of allCheckboxes){
const parentText=(c.parentElement?.textContent||'')+' '+(c.closest('\x6c\x61\x62\x65\x6c')?.textContent||'')+' '+(c.nextSibling?.textContent||'');
if(!prePayCheckbox&&(parentText.includes('\uc120\uc785\uae08')||parentText.includes('\uc120\uacb0\uc81c'))){
prePayCheckbox=c;
}
if(!inquiryCheckbox&&(parentText.includes('\uc804\ud654\ubb38\uc758')||parentText.includes('\ubb38\uc758'))){
inquiryCheckbox=c;
}
}
if(prePayCheckbox&&!prePayInput){
const row=prePayCheckbox.closest('\x74\x72')||prePayCheckbox.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||prePayCheckbox.closest('\x2e\x72\x6f\x77')||prePayCheckbox.parentElement;
if(row){
prePayInput=row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])');
}
}
if(!fieldPayInput){
fieldPayInput=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x67\x72\x65\x65\x6e"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x70\x61\x79"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x70\x72\x69\x63\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x66\x69\x65\x6c\x64"], \x69\x6e\x70\x75\x74[\x69\x64*="\x70\x61\x79"], \x69\x6e\x70\x75\x74[\x69\x64*="\x66\x69\x65\x6c\x64"]');
}
if(!prePayInput){
prePayInput=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x70\x72\x65\x5f\x70\x72\x69\x63\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x70\x72\x65\x5f\x70\x61\x79"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x70\x72\x65\x70\x61\x79"], \x69\x6e\x70\x75\x74[\x69\x64*="\x70\x72\x65"]');
}
return{fieldPayInput,prePayInput,prePayCheckbox,inquiryCheckbox};
}
async function _0x101f(shouldEnable,prePayCheckbox,prePayInput,stepPreset){
if(prePayCheckbox){
if(shouldEnable&&!prePayCheckbox.checked){
prePayCheckbox.checked=true;
prePayCheckbox.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
prePayCheckbox.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
try{prePayCheckbox.click();}catch(e){}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}else if(!shouldEnable&&prePayCheckbox.checked){
prePayCheckbox.checked=false;
prePayCheckbox.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
prePayCheckbox.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
try{prePayCheckbox.click();}catch(e){}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}
}
if(shouldEnable&&prePayInput){
prePayInput.disabled=false;
prePayInput.readOnly=false;
prePayInput.removeAttribute('\x64\x69\x73\x61\x62\x6c\x65\x64');
prePayInput.removeAttribute('\x72\x65\x61\x64\x6f\x6e\x6c\x79');
}
}
function _0x1020(r){
if(!r)return'';
if(r.id){
const lbl=document.querySelector(`label[for="${r.id}"]`);
if(lbl&&lbl.textContent.trim())return lbl.textContent.trim();
}
const parentLabel=r.closest('\x6c\x61\x62\x65\x6c');
if(parentLabel&&parentLabel.textContent.trim()){
return parentLabel.textContent.trim();
}
let sib=r.nextSibling;
while(sib){
if(sib.nodeType===3&&sib.textContent.trim()){
return sib.textContent.trim();
}
if(sib.nodeType===1){
if(sib.tagName==='\x4c\x41\x42\x45\x4c'||sib.tagName==='\x53\x50\x41\x4e'){
return sib.textContent.trim();
}
break;
}
sib=sib.nextSibling;
}
if(r.parentElement&&r.parentElement.querySelectorAll('\x69\x6e\x70\x75\x74').length===1){
return r.parentElement.textContent.trim();
}
return(r.value||'').trim();
}
function _0x1021(){
const radios=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"]'));
let cadyRadio=null;
let noCadyRadio=null;
let drivingCadyRadio=null;
radios.forEach(r=>{
const name=(r.name||'').toLowerCase();
const val=(r.value||'').toLowerCase();
const labelText=_0x1020(r);
const isCadyRelated=name.includes('\x63\x61\x64')||name.includes('\x63\x61\x64\x79')||name.includes('\x63\x61\x64\x64\x79')||
labelText.includes('\uce90\ub514')||val.includes('\x63\x61\x64');
if(!isCadyRelated&&!labelText.includes('\ub178\uce90\ub514')&&!labelText.includes('\ub9c8\uc0ec')&&!labelText.includes('\ub4dc\ub77c\uc774\ube59'))return;
if(labelText.includes('\ub178\uce90\ub514')||val==='\ub178\uce90\ub514'||(isCadyRelated&&(val==='\x6e'||val==='\x30'||val==='\x6e\x6f'))){
noCadyRadio=r;
}else if(labelText.includes('\ub4dc\ub77c\uc774\ube59')||labelText.includes('\ub9c8\uc0ec')||labelText.includes('\uc6b4\uc804')){
drivingCadyRadio=r;
}else if(labelText.includes('\uce90\ub514')||val==='\uce90\ub514'||(isCadyRelated&&(val==='\x79'||val==='\x31'||val==='\x79\x65\x73'))){
cadyRadio=r;
}
});
return{cadyRadio,noCadyRadio,drivingCadyRadio};
}
function _0x1022(){
const radios=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"]'));
let hole18Radio=null;
let hole9Radio=null;
radios.forEach(r=>{
const val=(r.value||'').trim();
const labelText=_0x1020(r);
if(labelText.includes('\x31\x38\ud640')||val==='\x31\x38')hole18Radio=r;
if(labelText.includes('\x39\ud640')||labelText.includes('\x30\x39\ud640')||val==='\x39'||val==='\x30\x39')hole9Radio=r;
});
const checkboxes=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]'));
let mealCheckbox=null;
let cartCheckbox=null;
checkboxes.forEach(c=>{
const labelText=_0x1020(c)||(c.parentElement?.textContent||'').trim();
const name=(c.name||'').toLowerCase();
if(labelText.includes('\uc2dd\uc0ac')||name.includes('\x6d\x65\x61\x6c'))mealCheckbox=c;
if(labelText.includes('\uce74\ud2b8')||name.includes('\x63\x61\x72\x74'))cartCheckbox=c;
});
return{hole18Radio,hole9Radio,mealCheckbox,cartCheckbox};
}
function _0x1023(){
return document.querySelector('\x74\x65\x78\x74\x61\x72\x65\x61[\x6e\x61\x6d\x65*="\x6d\x65\x6d\x6f"], \x74\x65\x78\x74\x61\x72\x65\x61[\x6e\x61\x6d\x65*="\x63\x6f\x6e\x74\x65\x6e\x74"], \x74\x65\x78\x74\x61\x72\x65\x61[\x69\x64*="\x6d\x65\x6d\x6f"], \x74\x65\x78\x74\x61\x72\x65\x61[\x69\x64*="\x63\x6f\x6e\x74\x65\x6e\x74"], \x74\x65\x78\x74\x61\x72\x65\x61');
}
function _0x1024(){
const candidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x62\x75\x74\x74\x6f\x6e"], \x61\x2e\x62\x74\x6e, \x61[\x68\x72\x65\x66*="\x77\x72\x69\x74\x65"], \x61'));
for(const btn of candidates){
const txt=(btn.textContent||btn.value||'').trim();
if(txt==='\ub4f1\ub85d\ud558\uae30'||txt==='\ub4f1\ub85d'||txt.includes('\ub4f1\ub85d\ud558\uae30')||txt==='\uc218\uc815\ud558\uae30'||txt.includes('\uc218\uc815\ud558\uae30')){
if(btn.offsetHeight>0)return btn;
}
}
return document.querySelector('\x62\x75\x74\x74\x6f\x6e[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"]')||document.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"]');
}
function _0x1025(){
let container=null;
const allLabels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e, \x73\x74\x72\x6f\x6e\x67, \x62'));
for(const el of allLabels){
const txt=el.textContent.trim();
if((txt==='\ub300\uae30\uc131\ubcc4'||txt.includes('\ub300\uae30\uc131\ubcc4'))&&el.offsetHeight>0){
container=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.closest('\x2e\x72\x6f\x77')||el.parentElement;
if(container)break;
}
}
let radios=[];
if(container){
radios=Array.from(container.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"]'));
}
if(radios.length===0){
radios=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"][\x6e\x61\x6d\x65*="\x77\x61\x69\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"][\x6e\x61\x6d\x65*="\x77\x5f\x73\x65\x78"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"][\x6e\x61\x6d\x65*="\x77\x73\x65\x78"]'));
}
return radios.map(r=>{
let label=_0x1020(r).replace(/\s+/g,'');
if(!label&&r.value)label=r.value.trim();
return{
element:r,
label:label,
value:(r.value||'').trim()
};
});
}
async function _0x1026(targetSex,stepPreset){
if(!targetSex)return false;
const normTarget=targetSex.replace(/\s+/g,'');
const radios=_0x1025();
if(radios.length===0){
console.warn(`[\uace8\ud504\ub77d] \ub300\uae30\uc131\ubcc4 \ub77c\ub514\uc624 \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
return false;
}
let targetRadio=null;
for(const r of radios){
if(r.label===normTarget||r.value===normTarget){
targetRadio=r.element;
break;
}
}
if(!targetRadio){
if(normTarget==='\uc778\uc6d0\uc5c6\uc74c'){
targetRadio=radios.find(r=>r.label.includes('\uc5c6\uc74c')||r.label.includes('\x30\uc778')||r.value.includes('\uc5c6\uc74c')||r.value==='\x30')?.element;
}else if(normTarget==='\ub0a8'){
targetRadio=radios.find(r=>r.label==='\ub0a8\uc131'||r.value==='\ub0a8\uc131'||r.value==='\x6d'||r.value==='\x4d')?.element;
}else if(normTarget==='\uc5ec'){
targetRadio=radios.find(r=>r.label==='\uc5ec\uc131'||r.value==='\uc5ec\uc131'||r.value==='\x66'||r.value==='\x46')?.element;
}else{
targetRadio=radios.find(r=>r.label.includes(normTarget)||normTarget.includes(r.label))?.element;
}
}
if(targetRadio){
if(!targetRadio.checked){
await _0x100c(targetRadio);
}
targetRadio.checked=true;
targetRadio.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
targetRadio.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
if(typeof targetRadio.onclick==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
try{targetRadio.onclick();}catch(e){}
}
console.log(`[\uace8\ud504\ub77d] \ub300\uae30\uc131\ubcc4 \uc120\ud0dd \uc644\ub8cc: [${targetSex}]`);
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
return true;
}else{
console.warn(`[\uace8\ud504\ub77d] \ub300\uae30\uc131\ubcc4 '${targetSex}'\uc5d0 \ud574\ub2f9\ud558\ub294 \ub77c\ub514\uc624 \ubc84\ud2bc \ub9e4\uce6d \uc2e4\ud328`);
return false;
}
}
function _0x1027(){
let container=null;
const allLabels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e, \x73\x74\x72\x6f\x6e\x67, \x62'));
for(const el of allLabels){
const txt=el.textContent.trim();
if((txt==='\uc694\uccad\uc131\ubcc4'||txt.includes('\uc694\uccad\uc131\ubcc4'))&&el.offsetHeight>0){
container=el.closest('\x74\x72')||el.closest('\x2e\x66\x6f\x72\x6d-\x67\x72\x6f\x75\x70')||el.closest('\x2e\x72\x6f\x77')||el.parentElement;
if(container)break;
}
}
let inputs=[];
if(container){
inputs=Array.from(container.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]'));
}
if(inputs.length===0){
inputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x72\x65\x71"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x72\x65\x71\x5f\x73\x65\x78"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x72\x5f\x73\x65\x78"]'));
}
return inputs.map(inp=>{
let label=_0x1020(inp).replace(/\s+/g,'');
if(!label&&inp.value)label=inp.value.trim();
return{
element:inp,
type:inp.type,
label:label,
value:(inp.value||'').trim()
};
});
}
async function _0x1028(item,stepPreset){
const fields=_0x1027();
if(fields.length===0)return false;
const condition=String(item.condition||'').replace(/\s+/g,'');
let targetReqRadio=null;
if(condition.includes('\ub0a8\uc131\ub9cc')||condition.includes('\ub0a8\uc131\uc804\uc6a9')){
targetReqRadio=fields.find(f=>f.type==='\x72\x61\x64\x69\x6f'&&(f.label.includes('\ub0a8\uc131\ub9cc')||f.value.includes('\ub0a8\uc131\ub9cc')));
}else if(condition.includes('\uc5ec\uc131\ub9cc')||condition.includes('\uc5ec\uc131\uc804\uc6a9')||condition.includes('\ub808\uc774\ub514')){
targetReqRadio=fields.find(f=>f.type==='\x72\x61\x64\x69\x6f'&&(f.label.includes('\uc5ec\uc131\ub9cc')||f.value.includes('\uc5ec\uc131\ub9cc')));
}else{
targetReqRadio=fields.find(f=>f.type==='\x72\x61\x64\x69\x6f'&&(f.label.includes('\uc0c1\uad00\uc5c6\uc74c')||f.value.includes('\uc0c1\uad00\uc5c6\uc74c')||f.value==='\x30'));
}
if(targetReqRadio&&!targetReqRadio.element.checked){
await _0x100c(targetReqRadio.element);
targetReqRadio.element.checked=true;
targetReqRadio.element.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}
if(condition.includes('\x33\uc778\ubd88\uac00')){
const f3=fields.find(f=>f.label.includes('\x33\uc778\ubd88\uac00'));
if(f3&&!f3.element.checked){
await _0x100c(f3.element);
f3.element.checked=true;
f3.element.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}
if(condition.includes('\uc5ec\uc5ec\ubd88\uac00')){
const ff=fields.find(f=>f.label.includes('\uc5ec\uc5ec\ubd88\uac00'));
if(ff&&!ff.element.checked){
await _0x100c(ff.element);
ff.element.checked=true;
ff.element.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}
if(condition.includes('\ub0a8\uc5ec\ubd88\uac00')){
const fm=fields.find(f=>f.label.includes('\ub0a8\uc5ec\ubd88\uac00'));
if(fm&&!fm.element.checked){
await _0x100c(fm.element);
fm.element.checked=true;
fm.element.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}
return true;
}
async function _0x1029(item,task){
if(!item)return false;
console.log(`[\uace8\ud504\ub77d \uc790\ub3d9\ub4f1\ub85d] \uc791\uc131 \uc2dc\uc791: [${item.golf}] ${item.date} ${item.time} (${item.fee}\ub9cc / ${item.cady||'\uce90\ub514'})`);
const stepPreset=task.stepPreset||'\x68\x75\x6d\x61\x6e';
const regSelect=_0x101a();
if(regSelect){
const targetRegNorm=_0x1015(item.region);
let matchedIndex=-1;
for(let i=0;i<regSelect.options.length;i++){
const optText=regSelect.options[i].text.trim();
const optNorm=_0x1015(optText);
if(targetRegNorm&&(optNorm===targetRegNorm||optText.includes(targetRegNorm)||targetRegNorm.includes(optNorm))){
matchedIndex=i;
break;
}
}
if(matchedIndex>0){
regSelect.selectedIndex=matchedIndex;
regSelect.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
regSelect.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
if(typeof regSelect.onchange==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
try{regSelect.onchange();}catch(e){}
}
console.log(`[\uace8\ud504\ub77d] \uc9c0\uc5ed \uc120\ud0dd \uc644\ub8cc: ${regSelect.options[matchedIndex].text}`);
await _0x1009(_0x100a('\x61\x6a\x61\x78\x5f\x77\x61\x69\x74',stepPreset));
}
}
const golfSelect=_0x101b();
if(golfSelect){
let waitCount=0;
while(golfSelect.options.length<=1&&waitCount<8){
await _0x1009(250);
waitCount++;
}
const targets=[item.golf,item.rawGolf].filter(Boolean);
let matchedGolfIndex=-1;
{
const __optTexts=Array.from(golfSelect.options).map(o=>(o.text||'').trim());
const __cand=_0x1011(__optTexts,targets).filter(i=>i>=1);
if(__cand.length>0){
const __exact=__cand.find(i=>targets.some(tg=>_0x1012(tg)===_0x1012(__optTexts[i])));
matchedGolfIndex=(__exact!==undefined)?__exact:__cand[0];
}
}
if(matchedGolfIndex<0)for(const target of targets){
const targetStrict=_0x1012(target);
if(!targetStrict)continue;
for(let i=1;i<golfSelect.options.length;i++){
const optText=golfSelect.options[i].text.trim();
const optStrict=_0x1012(optText);
if(_0x1010(target,optText))continue;
if(optStrict&&optStrict===targetStrict){
matchedGolfIndex=i;
break;
}
}
if(matchedGolfIndex>=0)break;
}
if(matchedGolfIndex<0){
for(const target of targets){
const targetBase=_0x1013(target);
const targetTokens=_0x1014(target);
if(!targetBase||targetTokens.length===0)continue;
for(let i=1;i<golfSelect.options.length;i++){
const optText=golfSelect.options[i].text.trim();
const optBase=_0x1013(optText);
if(optBase!==targetBase)continue;
if(_0x1010(target,optText))continue;
const optTokens=_0x1014(optText);
const hasTokenMatch=targetTokens.some(t=>optTokens.some(o=>o.includes(t)||t.includes(o)));
if(hasTokenMatch){
matchedGolfIndex=i;
break;
}
}
if(matchedGolfIndex>=0)break;
}
}
if(matchedGolfIndex<0){
for(const target of targets){
const targetTokens=_0x1014(target);
if(targetTokens.length>0)continue;
const targetBase=_0x1013(target);
if(!targetBase)continue;
for(let i=1;i<golfSelect.options.length;i++){
const optText=golfSelect.options[i].text.trim();
const optBase=_0x1013(optText);
if(optBase===targetBase&&!_0x1010(target,optText)){
matchedGolfIndex=i;
break;
}
}
if(matchedGolfIndex>=0)break;
}
}
if(matchedGolfIndex<0){
for(const target of targets){
const targetTokens=_0x1014(target);
const targetBase=_0x1013(target);
if(!targetBase||targetBase.length<2)continue;
for(let i=1;i<golfSelect.options.length;i++){
const optText=golfSelect.options[i].text.trim();
const optBase=_0x1013(optText);
if(!optBase||optBase.length<2)continue;
if(_0x1010(target,optText))continue;
const optTokens=_0x1014(optText);
if(targetTokens.length>0&&optTokens.length>0){
const hasCommonToken=targetTokens.some(t=>optTokens.some(o=>o.includes(t)||t.includes(o)));
if(!hasCommonToken)continue;
}
const tLow=target.toLowerCase();
const oLow=optText.toLowerCase();
const tBAP=/(?:비에이비스타|비에이).*(?:p\b|퍼블릭|대중제)/i.test(tLow);
const oBAP=/(?:비에이비스타|비에이).*(?:p\b|퍼블릭|대중제)/i.test(oLow);
if((tLow.includes('\ube44\uc5d0\uc774')||oLow.includes('\ube44\uc5d0\uc774'))&&tBAP!==oBAP)continue;
if((tLow.includes('\uc54c\ud39c\uc2dc\uc544')||oLow.includes('\uc54c\ud39c\uc2dc\uc544'))&&tLow.includes('\x37\x30\x30')!==oLow.includes('\x37\x30\x30'))continue;
if((tLow.includes('\ud074\ub7fd\x37\x32')||oLow.includes('\ud074\ub7fd\x37\x32'))&&(tLow.includes('\uc624\uc158')!==oLow.includes('\uc624\uc158')||tLow.includes('\ud558\ub298')!==oLow.includes('\ud558\ub298')))continue;
if((tLow.includes('\ub5bc\uc81c\ubca0')||oLow.includes('\ub5bc\uc81c\ubca0'))&&((tLow.includes('\ub3d9\ubd81')||tLow.includes('\ud55c\uc6b8')||tLow.includes('\ub9c8\ub8e8'))!==(oLow.includes('\ub3d9\ubd81')||oLow.includes('\ud55c\uc6b8')||oLow.includes('\ub9c8\ub8e8'))))continue;
if((tLow.includes('\uc548\uc131')||oLow.includes('\uc548\uc131'))&&(/안성\s*h/i.test(tLow)!==/안성\s*h/i.test(oLow)||/안성\s*w/i.test(tLow)!==/안성\s*w/i.test(oLow)))continue;
if((tLow.includes('\uc9c4\ucc9c')!==oLow.includes('\uc9c4\ucc9c'))||(tLow.includes('\ucc9c\uc548')!==oLow.includes('\ucc9c\uc548'))||(tLow.includes('\ud654\ub791')!==oLow.includes('\ud654\ub791')))continue;
if(targetBase.includes(optBase)||optBase.includes(targetBase)){
matchedGolfIndex=i;
break;
}
}
if(matchedGolfIndex>=0)break;
}
}
if(matchedGolfIndex>=0){
golfSelect.selectedIndex=matchedGolfIndex;
golfSelect.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
golfSelect.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
if(typeof golfSelect.onchange==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
try{golfSelect.onchange();}catch(e){}
}
console.log(`[\uace8\ud504\ub77d] \uace8\ud504\uc7a5 \uc120\ud0dd \uc644\ub8cc: ${golfSelect.options[matchedGolfIndex].text}`);
}else{
console.warn(`[\uace8\ud504\ub77d] \uad6c\uc7a5 \ub4dc\ub86d\ub2e4\uc6b4\uc5d0\uc11c '${item.golf}' \ub9e4\uce6d \uc2e4\ud328 (\uc218\ub3d9 \ud655\uc778 \ud544\uc694)`);
}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}
const dateInput=_0x101c();
if(dateInput){
const formattedDate=_0x1017(item.date);
await _0x100e(dateInput,formattedDate);
console.log(`[\uace8\ud504\ub77d] \ub0a0\uc9dc \uc785\ub825 \uc644\ub8cc: ${formattedDate}`);
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}else{
console.warn(`[\uace8\ud504\ub77d] \ub0a0\uc9dc \uc785\ub825 \ud544\ub4dc\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
}
const timeInput=_0x101d();
if(timeInput){
const time4=_0x1018(item.time);
await _0x100d(timeInput,time4);
console.log(`[\uace8\ud504\ub77d] \ud2f0\uc5c5\uc2dc\uac04 \uc785\ub825 \uc644\ub8cc: ${time4}`);
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}
const{fieldPayInput,prePayInput,prePayCheckbox,inquiryCheckbox}=_0x101e();
const fieldObj=_0x1019(item.fieldFee||(!item.isPrepaid?item.fee:''));
const preObj=_0x1019(item.prepaidFee||(item.isPrepaid?item.fee:''));
const hasFieldAmount=!fieldObj.isInquiry&&parseFloat(fieldObj.man)>0;
const hasPreAmount=!preObj.isInquiry&&parseFloat(preObj.man)>0;
if(fieldObj.isInquiry&&preObj.isInquiry){
await _0x101f(false,prePayCheckbox,prePayInput,stepPreset);
if(inquiryCheckbox&&!inquiryCheckbox.checked){
await _0x100c(inquiryCheckbox);
}
}else if(hasFieldAmount&&hasPreAmount){
await _0x101f(true,prePayCheckbox,prePayInput,stepPreset);
if(prePayInput){
await _0x100d(prePayInput,preObj.man);
}
if(fieldPayInput){
await _0x100d(fieldPayInput,fieldObj.man);
}
console.log(`[\uace8\ud504\ub77d] \ud604\uc7a5\uacb0\uc81c(${fieldObj.man}\ub9cc\uc6d0) \ubc0f \uc120\uacb0\uc81c(${preObj.man}\ub9cc\uc6d0) \uac01\uac01 \ubd84\ub9ac \uc785\ub825 \uc644\ub8cc`);
}else if(item.isPrepaid||(hasPreAmount&&!hasFieldAmount)){
await _0x101f(true,prePayCheckbox,prePayInput,stepPreset);
const valToType=preObj.man||fieldObj.man;
if(prePayInput){
await _0x100d(prePayInput,valToType);
}else if(fieldPayInput){
await _0x100d(fieldPayInput,valToType);
}
console.log(`[\uace8\ud504\ub77d] \uc120\uacb0\uc81c \ub2e8\ub3c5 \uae08\uc561 \uc785\ub825: ${valToType}\ub9cc\uc6d0`);
}else{
await _0x101f(false,prePayCheckbox,prePayInput,stepPreset);
if(fieldPayInput){
await _0x100d(fieldPayInput,fieldObj.man);
}
console.log(`[\uace8\ud504\ub77d] \ud604\uc7a5\uacb0\uc81c \uae08\uc561 \uc785\ub825: ${fieldObj.man}\ub9cc\uc6d0`);
}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
const{hole18Radio,hole9Radio,mealCheckbox,cartCheckbox}=_0x1022();
const is9Hole=item.roomType?.includes('\x39')||item.golf?.includes('\x39\ud640')||item.golf?.includes('\x50\x39');
if(is9Hole&&hole9Radio){
await _0x100c(hole9Radio);
}else if(hole18Radio){
await _0x100c(hole18Radio);
}
if(mealCheckbox){
const shouldMeal=!!item.isMeal;
if(mealCheckbox.checked!==shouldMeal){
await _0x100c(mealCheckbox);
}
}
if(cartCheckbox){
const isCartIncluded=!!(item.isCartFree||item.condition?.includes('\uce74\ud3ec')||item.fee?.includes('\uce74\ud3ec'));
if(cartCheckbox.checked!==isCartIncluded){
await _0x100c(cartCheckbox);
}
}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
const{cadyRadio,noCadyRadio,drivingCadyRadio}=_0x1021();
const cadyStr=String(item.cady||'').trim();
if(cadyStr.includes('\ub178\uce90\ub514')){
if(noCadyRadio){
await _0x100c(noCadyRadio);
console.log("[\uace8\ud504\ub77d] \uce90\ub514\uc120\ud0dd\x3a \u25b6 \ub178\uce90\ub514 \ub77c\ub514\uc624 \uc120\ud0dd");
}else if(cadyRadio){
await _0x100c(cadyRadio);
}
}else if(cadyStr.includes('\ub4dc\ub77c\uc774\ube59')||cadyStr.includes('\ub9c8\uc0ec')||cadyStr.includes('\uc6b4\uc804')){
if(drivingCadyRadio){
await _0x100c(drivingCadyRadio);
console.log("[\uace8\ud504\ub77d] \uce90\ub514\uc120\ud0dd\x3a \u25b6 \ub4dc\ub77c\uc774\ube59\uce90\ub514 \ub77c\ub514\uc624 \uc120\ud0dd");
}else if(cadyRadio){
await _0x100c(cadyRadio);
}
}else{
if(cadyRadio){
await _0x100c(cadyRadio);
console.log("[\uace8\ud504\ub77d] \uce90\ub514\uc120\ud0dd\x3a \u25b6 \uc77c\ubc18 \uce90\ub514 \ub77c\ub514\uc624 \uc120\ud0dd");
}
}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
const isTransferMode=Boolean(task.isTransferMode||task.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'||(item&&item.roomType==='\uc591\ub3c4')||window.location.href.includes('\x74\x72\x61\x6e\x5f\x64\x69\x76=\x31'));
if(!isTransferMode){
const waitPax=parseInt(item.waitPax,10)||0;
let targetWaitSex=item.waitGender;
if(!targetWaitSex){
targetWaitSex=(waitPax===0)?'\uc778\uc6d0\uc5c6\uc74c':'\ub0a8';
}
console.log(`[\uace8\ud504\ub77d] \ub300\uae30\uc131\ubcc4 \uc124\uc815 \uc9c4\ud589: waitPax=${waitPax}, targetWaitSex='${targetWaitSex}'`);
await _0x1026(targetWaitSex,stepPreset);
await _0x1028(item,stepPreset);
}
const memoEl=_0x1023();
const finalMemo=(item.memo||task.memo||'').trim();
if(memoEl&&finalMemo){
await _0x100d(memoEl,finalMemo);
console.log(`[\uace8\ud504\ub77d] \ub4f1\ub85d \ub0b4\uc6a9(\uba54\ubaa8) \uc791\uc131 \uc644\ub8cc (${finalMemo.length}\uc790)`);
await _0x1009(_0x100a('\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74',stepPreset));
}
const submitBtn=_0x1024();
if(submitBtn){
_0x1004({
desc:`[${task.currentIndex+1}/${task.totalCount}] ${item.golf} (${item.date} ${item.time}) \ub4f1\ub85d \uc81c\ucd9c \uc911...`
});
task.status='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67';
try{
await new Promise(r=>chrome.storage.local.set({golfrock_task:task},r));
}catch(e){}
console.log("\ud83d\ude80 [\uace8\ud504\ub77d] \ub4f1\ub85d\ud558\uae30 \ubc84\ud2bc \ud074\ub9ad \uc2e4\ud589!");
await _0x100c(submitBtn);
setTimeout(async()=>{
const check=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x66\x72\x6f\x63\x6b\x5f\x74\x61\x73\x6b'],r));
const curTask=check?.golfrock_task;
if(curTask&&curTask.isRunning&&curTask.status==='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67'){
console.log("[\uace8\ud504\ub77d] \ud0c0\uc784\uc544\uc6c3 \ud6c4\uc18d \uccb4\ud06c -> \x61\x64\x76\x61\x6e\x63\x65\x54\x6f\x4e\x65\x78\x74\x49\x74\x65\x6d \uc2e4\ud589");
await _0x102a('\x73\x75\x62\x6d\x69\x74\x5f\x74\x69\x6d\x65\x6f\x75\x74');
}
},3500);
return true;
}else{
console.error("\u274c [\uace8\ud504\ub77d] \ub4f1\ub85d\ud558\uae30 \ubc84\ud2bc\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4\x2e");
return false;
}
}
let isHandlingNextItem=false;
async function _0x102a(trigger='\x75\x6e\x6b\x6e\x6f\x77\x6e'){
if(isHandlingNextItem)return;
isHandlingNextItem=true;
try{
const res=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x66\x72\x6f\x63\x6b\x5f\x74\x61\x73\x6b','\x63\x6f\x6d\x70\x6c\x65\x74\x65\x64\x49\x74\x65\x6d\x73'],r));
const task=res?.golfrock_task;
if(!task||!task.isRunning)return;
if(task.status==='\x63\x6f\x6f\x6c\x64\x6f\x77\x6e\x5f\x77\x61\x69\x74\x69\x6e\x67'||task.status==='\x6e\x61\x76\x69\x67\x61\x74\x69\x6e\x67'){
return;
}
const curIdx=task.currentIndex||0;
const curItem=task.items?task.items[curIdx]:null;
if(curItem){
console.log(`\u2705 [\uace8\ud504\ub77d] [${curIdx+1}/${task.totalCount}] ${curItem.golf} \ub4f1\ub85d \uc131\uacf5 \ud655\uc778 (${trigger})`);
chrome.runtime.sendMessage({
type:'\x49\x54\x45\x4d\x5f\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x55\x43\x43\x45\x53\x53',
platform:'\x67\x6f\x6c\x66\x72\x6f\x63\x6b',
regId:curItem.regId,
item:curItem,
current:curIdx+1,
total:task.totalCount
});
const completedItems=Array.isArray(res.completedItems)?res.completedItems:[];
if(!completedItems.some(it=>it.regId===curItem.regId)){
completedItems.push(curItem);
try{
await new Promise(r=>chrome.storage.local.set({completedItems},r));
}catch(e){}
}
}
const nextIdx=curIdx+1;
task.currentIndex=nextIdx;
if(nextIdx>=task.totalCount){
console.log("\ud83c\udf89 [\uace8\ud504\ub77d] \ubaa8\ub4e0 \ud56d\ubaa9\uc758 \uc790\ub3d9 \ub4f1\ub85d\uc774 \uc644\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4!");
_0x1004({
current:task.totalCount,
total:task.totalCount,
isCompleted:true
});
try{
await new Promise(r=>chrome.storage.local.set({
golfrock_task:null,
golfrock_isRegistrationRunning:false
},r));
}catch(e){}
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x46\x52\x4f\x43\x4b\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',total:task.totalCount});
return;
}
task.status='\x63\x6f\x6f\x6c\x64\x6f\x77\x6e\x5f\x77\x61\x69\x74\x69\x6e\x67';
try{
await new Promise(r=>chrome.storage.local.set({golfrock_task:task},r));
}catch(e){}
const nextItem=task.items[nextIdx];
const isNextTransfer=Boolean(task.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'||nextItem.roomType==='\uc591\ub3c4');
const targetTranDiv=isNextTransfer?'\x31':'\x32';
const targetUrl=`https://m.golfrock.co.kr/tran_write.asp?tran_div=${targetTranDiv}&latitude=null&longitude=null`;
const cooldownMs=_0x100b(task.delayPreset||'\x73\x61\x66\x65');
const cooldownSec=(cooldownMs/1000).toFixed(1);
console.log(`[\uace8\ud504\ub77d] \ub2e4\uc74c \ud56d\ubaa9 \uc900\ube44 \uc911 (${nextIdx+1}/${task.totalCount})... ${cooldownSec}\ucd08 \ub300\uae30 \ud6c4 \uc774\ub3d9`);
_0x1004({
title:isNextTransfer?'\ud83e\udea8 \uace8\ud504\ub77d \uc591\ub3c4 \ub4f1\ub85d \ub300\uae30 \uc911':'\ud83e\udea8 \uace8\ud504\ub77d \uc870\uc778 \ub4f1\ub85d \ub300\uae30 \uc911',
current:nextIdx,
total:task.totalCount,
desc:`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${nextItem.golf}] \uc900\ube44 (${cooldownSec}\ucd08 \uc9c0\uc5f0)`
});
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x46\x52\x4f\x43\x4b\x5f\x57\x41\x49\x54\x49\x4e\x47',
current:nextIdx,
total:task.totalCount,
waitSec:cooldownSec,
nextGolf:nextItem.golf||''
});
let leftSec=parseFloat(cooldownSec);
const timer=setInterval(()=>{
leftSec=Math.max(0,leftSec-0.4);
const descEl=document.getElementById('\x67\x72\x6b\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl&&!shouldStopRegistration){
descEl.innerText=`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${nextItem.golf}] \uc900\ube44 (${leftSec.toFixed(1)}\ucd08)`;
}
},400);
await _0x1009(cooldownMs);
clearInterval(timer);
if(shouldStopRegistration)return;
task.status='\x6e\x61\x76\x69\x67\x61\x74\x69\x6e\x67';
try{
await new Promise(r=>chrome.storage.local.set({golfrock_task:task},r));
}catch(e){}
window.location.href=targetUrl;
}finally{
isHandlingNextItem=false;
}
}
async function _0x102b(){
try{
const res=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x66\x72\x6f\x63\x6b\x5f\x74\x61\x73\x6b'],r));
const task=res?.golfrock_task;
if(!task||!task.isRunning||!task.items||task.items.length===0)return;
if(task.currentIndex>=task.totalCount){
_0x1002(false);
await new Promise(r=>chrome.storage.local.set({golfrock_task:null,isRegistrationRunning:false},r));
_0x1004({isCompleted:true,total:task.totalCount});
return;
}
_0x1002(true);
shouldStopRegistration=false;
const currentPath=window.location.pathname;
const currentSearch=window.location.search;
const isListPage=currentPath.includes('\x74\x72\x61\x6e\x5f\x6c\x69\x73\x74\x2e\x61\x73\x70')||currentPath.includes('\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x61\x73\x70')||currentPath.includes('\x6d\x79\x5f\x74\x72\x61\x6e\x5f\x6c\x69\x73\x74')||currentPath.includes('\x6d\x79\x5f\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74');
const hasJustSubmitted=(task.status==='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67')||(isListPage&&task.status!=='\x70\x65\x6e\x64\x69\x6e\x67'&&task.status!=='\x63\x6f\x6f\x6c\x64\x6f\x77\x6e\x5f\x77\x61\x69\x74\x69\x6e\x67'&&task.status!=='\x6e\x61\x76\x69\x67\x61\x74\x69\x6e\x67');
if(hasJustSubmitted){
console.log(`[\uace8\ud504\ub77d] \uc9c1\uc804 \ud0c0\uc784([${task.currentIndex+1}/${task.totalCount}] ${task.items[task.currentIndex]?.golf}) \ub4f1\ub85d \uc644\ub8cc \uac10\uc9c0 -> \ub2e4\uc74c \uac74\uc73c\ub85c \uc9c4\ud589!`);
await _0x102a(isListPage?'\x6c\x69\x73\x74\x5f\x70\x61\x67\x65\x5f\x72\x65\x64\x69\x72\x65\x63\x74':'\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67\x5f\x70\x61\x67\x65\x5f\x6c\x6f\x61\x64');
return;
}
const curItem=task.items[task.currentIndex];
if(!curItem)return;
const isTransfer=Boolean(task.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'||curItem.roomType==='\uc591\ub3c4');
const targetTranDiv=isTransfer?'\x31':'\x32';
_0x1003();
_0x1004({
title:isTransfer?'\ud83e\udea8 \uace8\ud504\ub77d \uc591\ub3c4 \ub4f1\ub85d \uc9c4\ud589 \uc911':'\ud83e\udea8 \uace8\ud504\ub77d \uc870\uc778 \ub4f1\ub85d \uc9c4\ud589 \uc911',
desc:`[${task.currentIndex+1}/${task.totalCount}] ${curItem.golf} (${curItem.date} ${curItem.time}) \uc900\ube44 \uc911...`,
current:task.currentIndex,
total:task.totalCount
});
if(!currentPath.includes('\x74\x72\x61\x6e\x5f\x77\x72\x69\x74\x65\x2e\x61\x73\x70')){
console.log("[\uace8\ud504\ub77d] \uae00\uc4f0\uae30 \ud398\uc774\uc9c0\ub85c \uc790\ub3d9 \uc774\ub3d9\x3a",targetTranDiv);
window.location.href=`https://m.golfrock.co.kr/tran_write.asp?tran_div=${targetTranDiv}&latitude=null&longitude=null`;
return;
}
if(!currentSearch.includes(`tran_div=${targetTranDiv}`)){
console.log(`[\uace8\ud504\ub77d] \ubaa8\ub4dc \ubcc0\uacbd (${targetTranDiv==='\x31'?'\uc591\ub3c4':'\uc870\uc778'}) \ud398\uc774\uc9c0\ub85c \uc774\ub3d9`);
window.location.href=`https://m.golfrock.co.kr/tran_write.asp?tran_div=${targetTranDiv}&latitude=null&longitude=null`;
return;
}
task.status='\x66\x69\x6c\x6c\x69\x6e\x67';
try{
await new Promise(r=>chrome.storage.local.set({golfrock_task:task},r));
}catch(e){}
await _0x1009(_0x100a('\x6e\x6f\x72\x6d\x61\x6c',task.stepPreset||'\x68\x75\x6d\x61\x6e'));
if(shouldStopRegistration)return;
await _0x1029(curItem,task);
}catch(err){
console.error("[\uace8\ud504\ub77d] \ud0dc\uc2a4\ud06c \uc7ac\uac1c \uc5d0\ub7ec\x3a",err);
}
}
chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
if(msg.isAdmin!==undefined){
isDebugAdmin=!!msg.isAdmin;
if(!isDebugAdmin){
try{console.clear();}catch(e){}
}
}
if(msg.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x46\x52\x4f\x43\x4b\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'){
console.log("[\uace8\ud504\ub77d] \ub4f1\ub85d \uc2dc\uc791 \uba54\uc2dc\uc9c0 \uc218\uc2e0\x3a",msg);
shouldStopRegistration=false;
_0x1002(true);
const isFirstTransfer=Boolean((msg.items&&msg.items[0]&&msg.items[0].roomType==='\uc591\ub3c4')||msg.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72');
const targetTranDiv=isFirstTransfer?'\x31':'\x32';
const currentPath=window.location.pathname;
if(!currentPath.includes('\x74\x72\x61\x6e\x5f\x77\x72\x69\x74\x65\x2e\x61\x73\x70')||!window.location.search.includes(`tran_div=${targetTranDiv}`)){
window.location.href=`https://m.golfrock.co.kr/tran_write.asp?tran_div=${targetTranDiv}&latitude=null&longitude=null`;
}else{
_0x102b();
}
sendResponse({success:true});
}else if(msg.action==='\x53\x54\x4f\x50\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'||msg.action==='\x53\x54\x4f\x50\x5f\x47\x4f\x4c\x46\x52\x4f\x43\x4b\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'){
console.log("[\uace8\ud504\ub77d] \ub4f1\ub85d \uc911\ub2e8 \uba54\uc2dc\uc9c0 \uc218\uc2e0");
shouldStopRegistration=true;
_0x1002(false);
_0x1004({
desc:'\ud83d\uded1 \uc790\ub3d9\ub4f1\ub85d\uc774 \uc911\ub2e8\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e',
isStopped:true
});
_0x1005();
sendResponse({success:true});
}
});
if(document.readyState==='\x6c\x6f\x61\x64\x69\x6e\x67'){
document.addEventListener('\x44\x4f\x4d\x43\x6f\x6e\x74\x65\x6e\x74\x4c\x6f\x61\x64\x65\x64',()=>{
setTimeout(_0x102b,400);
});
}else{
setTimeout(_0x102b,400);
}
(function(){
try{
const SITE='\x67\x6f\x6c\x66\x72\x6f\x63\x6b';
let last=null,warned=false;
const isRunning=()=>{
try{
return(typeof isRegistrationRunning!=='\x75\x6e\x64\x65\x66\x69\x6e\x65\x64'&&isRegistrationRunning===true);
}catch(e){return false;}
};
const stopHere=(m)=>{
try{shouldStopRegistration=true;}catch(e){}
try{window.shouldStopRegistration=true;}catch(e){}
if(warned)return;
warned=true;
try{alert('\u26d4 \uc624\ud1a0\ub9e4\ud2f0\x3a '+(m||'\uac19\uc740 \uc544\uc774\ub514\ub85c \ub2e4\ub978 \uacf3\uc5d0\uc11c \uc774\ubbf8 \uc774 \uc0ac\uc774\ud2b8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc774\ub77c \uc5ec\uae30 \uc791\uc5c5\uc744 \uba48\ucda5\ub2c8\ub2e4\x2e'));}catch(e){}
};
setInterval(()=>{
const r=isRunning();
if(!r&&last!==true){last=r;return;}
last=r;
if(r)warned=warned&&true;else warned=false;
try{
chrome.runtime.sendMessage({'\x61\x63\x74\x69\x6f\x6e':'\x54\x38\x32\x5f\x4a\x4f\x42\x5f\x53\x54\x41\x54\x45','\x73\x69\x74\x65':SITE,'\x72\x75\x6e\x6e\x69\x6e\x67':r},(res)=>{
if(chrome.runtime.lastError)return;
if(r&&res&&res.busy)stopHere(res.message);
});
}catch(e){}
},20000);
}catch(e){}
})();
