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
if(chrome.storage&&chrome.storage.onChanged&&!window.__golftee82_glm_storage_listener_added){
window.__golftee82_glm_storage_listener_added=true;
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
console.warn("[\uace8\ub9c8\ucf13 \x41\x6c\x65\x72\x74 \uc218\uc2e0]\x3a",alertText);
if(alertText.includes('\ub4f1\ub85d\ub418\uc5c8\uc2b5\ub2c8\ub2e4')||alertText.includes('\ub4f1\ub85d \uc644\ub8cc')||alertText.includes('\uc131\uacf5')){
console.log("\ud83c\udf89 [\uace8\ub9c8\ucf13] '\ub4f1\ub85d\ub418\uc5c8\uc2b5\ub2c8\ub2e4' \uc54c\ub9bc \uc218\uc2e0! \uc131\uacf5 \uac10\uc9c0 \ubc0f \ub2e4\uc74c \uac74 \uc900\ube44\x2e\x2e\x2e");
setTimeout(async()=>{
const checkRes=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x74\x61\x73\x6b'],r));
const task=checkRes?.golmarket_task;
if(task&&task.isRunning&&task.status==='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67'){
console.log("[\uace8\ub9c8\ucf13] '\ub4f1\ub85d\ub418\uc5c8\uc2b5\ub2c8\ub2e4' \ud6c4\uc18d \ud398\uc774\uc9c0 \uc774\ub3d9 \uc2e4\ud589\x2e\x2e\x2e");
const nextItem=task.items?task.items[task.currentIndex+1]:null;
const isNextTransfer=Boolean((nextItem&&nextItem.roomType==='\uc591\ub3c4')||(task.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'));
if(isNextTransfer){
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}else{
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x77\x77\x77\x2e\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x70\x68\x70';
}
}
},1200);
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
golmarket_task:null,
golmarket_isRegistrationRunning:false
},r));
}catch(err){}
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44',
reason:alertText
});
}
}
});
function _0x1003(){
let hud=document.getElementById('\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70');
if(hud)return hud;
hud=document.createElement('\x64\x69\x76');
hud.id='\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70';
hud.style.cssText=`
        position: fixed !important;
        bottom: 24px !important;
        right: 24px !important;
        width: 320px !important;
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
                
                <span id="gm_status_panel_title">\uace8\ub9c8\ucf13 \uc790\ub3d9 \ub4f1\ub85d \uc9c4\ud589 \uc911</span>
            </div>
            
        </div>
        <div id="gm_status_panel_desc" style="font-size: 12px; color: #475569; margin-bottom: 9px; line-height: 1.4; word-break: break-all; min-height: 28px;">
            \uace8\ub9c8\ucf13 \ud654\uba74\uc744 \uc900\ube44\ud558\uace0 \uc788\uc2b5\ub2c8\ub2e4...
        </div>
        <div style="background: #F1F5F9; border-radius: 10px; height: 9px; overflow: hidden; margin-bottom: 9px; box-shadow: none;">
            <div id="gm_status_panel_bar" style="background: linear-gradient(90deg, #10B981, #0EA5E9 60%, #3B82F6); height: 100%; width: 0%; transition: width 0.35s ease; border-radius: 10px;"></div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <div id="gm_status_panel_count" style="font-size: 11.5px; font-weight: 800; color: #2F7CF6;">
                0 / 0\uac74 \uc644\ub8cc
            </div>
            <button id="gm_status_panel_stop" style="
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
const stopBtn=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x73\x74\x6f\x70');
if(stopBtn){
stopBtn.addEventListener('\x63\x6c\x69\x63\x6b',async()=>{
console.log("[\uace8\ub9c8\ucf13 \x48\x55\x44] \uc0ac\uc6a9\uc790\uac00 \uc628\uc2a4\ud06c\ub9b0 \uc911\ub2e8 \ud074\ub9ad");
shouldStopRegistration=true;
_0x1002(false);
try{
await new Promise(r=>chrome.storage.local.set({
golmarket_task:null,
golmarket_isRegistrationRunning:false
},r));
}catch(e){}
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44'});
_0x1004({
desc:'\ud83d\uded1 \uc0ac\uc6a9\uc790\uc5d0 \uc758\ud574 \uc790\ub3d9 \ub4f1\ub85d\uc774 \uc911\ub2e8\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e',
isStopped:true
});
setTimeout(_0x1005,1800);
});
}
return hud;
}
function _0x1004({title,desc,current,total,isCompleted,isStopped,waitSec,nextGolf}){
const hud=_0x1003();
if(!hud)return;
if(title){
const titleEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x74\x69\x74\x6c\x65');
if(titleEl)titleEl.innerText=title;
}
if(desc){
const descEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl)descEl.innerText=desc;
}
const barEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x62\x61\x72');
const countEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x63\x6f\x75\x6e\x74');
if(total&&total>0){
const cur=current||0;
const pct=Math.min(100,Math.round((cur/total)*100));
if(barEl)barEl.style.width=`${pct}%`;
if(countEl)countEl.innerText=`${cur} / ${total}\uac74 (${pct}%)`;
}
if(isCompleted){
if(barEl)barEl.style.width='\x31\x30\x30%';
const descEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl)descEl.innerText=`\ud83c\udf89 \ucd1d ${total||''}\uac74\uc758 \ub4f1\ub85d\uc774 \ubaa8\ub450 \uc644\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4!`;
const countEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x63\x6f\x75\x6e\x74');
if(countEl)countEl.innerText=`${total}/${total}\uac74 \uc644\ub8cc (100%)`;
setTimeout(_0x1005,2600);
}
if(isStopped){
const barEl=hud.querySelector('\x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x62\x61\x72');
if(barEl)barEl.style.background='\x23\x45\x46\x34\x34\x34\x34';
setTimeout(_0x1005,2000);
}
}
function _0x1005(){
const hud=document.getElementById('\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70');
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
if(actionType==='\x63\x6f\x75\x72\x73\x65\x5f\x73\x65\x61\x72\x63\x68'){
minMs=Math.round(minMs*1.3);
maxMs=Math.round(maxMs*1.5);
}else if(actionType==='\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74'){
minMs=Math.round(minMs*1.4);
maxMs=Math.round(maxMs*1.7);
}else if(actionType==='\x74\x79\x70\x69\x6e\x67'){
minMs=Math.round(minMs*1.1);
maxMs=Math.round(maxMs*1.25);
}else if(actionType==='\x63\x6c\x69\x63\x6b'){
minMs=Math.round(minMs*0.85);
maxMs=Math.round(maxMs*1.0);
}
const rand=(Math.random()+Math.random()+Math.random())/3;
return Math.floor(rand*(maxMs-minMs)+minMs);
}
function _0x100b(preset='\x73\x61\x66\x65'){
let minMs=2200,maxMs=4500;
if(preset==='\x73\x74\x65\x61\x6c\x74\x68'){
minMs=3500;maxMs=7000;
}else if(preset==='\x66\x61\x73\x74'){
minMs=1200;maxMs=2500;
}else if(preset==='\x74\x75\x72\x62\x6f'){
minMs=600;maxMs=1200;
}else{
minMs=2200;maxMs=4500;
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
const jitterX=(Math.random()-0.5)*(rect.width*0.3);
const jitterY=(Math.random()-0.5)*(rect.height*0.3);
const x=rect.left+rect.width/2+jitterX;
const y=rect.top+rect.height/2+jitterY;
const opts={bubbles:true,cancelable:true,view:window,clientX:x,clientY:y};
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
await _0x1009(Math.floor(Math.random()*40+30));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
await _0x1009(Math.floor(Math.random()*80+60));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
el.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}
function _0x100d(golfName){
if(!golfName)return'';
let clean=golfName.replace(/\(.*?\)/g,'').replace(/\[.*?\]/g,'').trim();
clean=clean.replace(/cc|gc/gi,'').trim();
clean=clean.replace(/[^\w\s가-힣0-9]/g,'').trim();
return clean||golfName;
}
const GOLMARKET_GOLF_NAME_MAP={
'\uace8\ud504\uc874\uc9c4\ucc9c':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc9c4\ucc9c',
'\uace8\ud504\uc874\ud654\ub791':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ud654\ub791',
'\uace8\ud504\uc874\uc1a1\ub3c4':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc1a1\ub3c4',
'\uace8\ud504\uc874\ucc9c\uc548':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ucc9c\uc548',
'\uace8\ud504\uc874 \uc9c4\ucc9c':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc9c4\ucc9c',
'\uace8\ud504\uc874 \ud654\ub791':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ud654\ub791',
'\uace8\ud504\uc874 \uc1a1\ub3c4':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc1a1\ub3c4',
'\uace8\ud504\uc874 \ucc9c\uc548':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ucc9c\uc548',
'\uace8\ud504\uc874\uce74\uc6b4\ud2f0\uc9c4\ucc9c':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc9c4\ucc9c',
'\uace8\ud504\uc874\uce74\uc6b4\ud2f0\ud654\ub791':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ud654\ub791',
'\uace8\ud504\uc874\uce74\uc6b4\ud2f0\uc1a1\ub3c4':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc1a1\ub3c4',
'\uace8\ud504\uc874\uce74\uc6b4\ud2f0\ucc9c\uc548':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ucc9c\uc548',
'\uace8\ud504\uc874\uc548\uc131\x48':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc548\uc131\x48',
'\uace8\ud504\uc874\uc548\uc131\x57':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc548\uc131\x57',
'\uace8\ud504\uc874\uce74\uc6b4\ud2f0\uc548\uc131\x48':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc548\uc131\x48',
'\uace8\ud504\uc874\uce74\uc6b4\ud2f0\uc548\uc131\x57':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc548\uc131\x57',
'\uace8\ud504\uc874\uc120\uc6b4':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc120\uc6b4',
'\uace8\ud504\uc874\uccad\ud1b5':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uccad\ud1b5',
'\uace8\ud504\uc874\uac10\ud3ec':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uac10\ud3ec',
'\uace8\ud504\uc874\uc21c\ucc9c':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc21c\ucc9c',
'\uace8\ud504\uc874\uc0ac\ucc9c':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc0ac\ucc9c',
'\uace8\ud504\uc874\uad6c\ubbf8':'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uad6c\ubbf8'
};
function _0x100e(golfName){
if(!golfName)return'';
const clean=String(golfName).trim();
if(GOLMARKET_GOLF_NAME_MAP[clean]){
return GOLMARKET_GOLF_NAME_MAP[clean];
}
const noSpace=clean.replace(/[\s\-_]/g,'');
for(const[k,v]of Object.entries(GOLMARKET_GOLF_NAME_MAP)){
if(k.replace(/[\s\-_]/g,'')===noSpace)return v;
}
if(/골프존.*진천/i.test(clean))return'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc9c4\ucc9c';
if(/골프존.*화랑/i.test(clean))return'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ud654\ub791';
if(/골프존.*송도/i.test(clean))return'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc1a1\ub3c4';
if(/골프존.*천안/i.test(clean))return'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \ucc9c\uc548';
if(/골프존.*안성\s*h/i.test(clean))return'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc548\uc131\x48';
if(/골프존.*안성\s*w/i.test(clean))return'\uace8\ud504\uc874\uce74\uc6b4\ud2f0 \uc548\uc131\x57';
return clean;
}
function _0x100f(feeStr){
if(!feeStr)return{won:'',isInquiry:true};
const clean=String(feeStr).trim();
if(clean.includes('\ubb38\uc758')||clean==='\x30'){
return{won:'',isInquiry:true};
}
const hasMan=clean.includes('\ub9cc');
const noComma=clean.replace(/,/g,'');
const numMatch=noComma.match(/([0-9]+(?:\.[0-9]+)?)/);
if(numMatch){
const floatVal=parseFloat(numMatch[1]);
if(!isNaN(floatVal)){
if(hasMan||floatVal<500){
return{won:String(Math.round(floatVal*10000)),isInquiry:false};
}else{
return{won:String(Math.round(floatVal)),isInquiry:false};
}
}
}
return{won:'',isInquiry:true};
}
function _0x1010(mon,day){
const now=new Date();
const floor=new Date(now.getFullYear(),now.getMonth(),now.getDate()-60).getTime();
for(const y of[now.getFullYear()-1,now.getFullYear(),now.getFullYear()+1]){
if(new Date(y,parseInt(mon,10)-1,parseInt(day,10)).getTime()>=floor)return y;
}
return now.getFullYear()+1;
}
function _0x1011(dateStr){
if(!dateStr)return'';
const now=new Date();
const currentYear=now.getFullYear();
const clean=dateStr.trim();
const mFull=clean.match(/(\d{4})[./-](\d{1,2})[./-](\d{1,2})/);
if(mFull){
return`${mFull[1]}-${mFull[2].padStart(2,'\x30')}-${mFull[3].padStart(2,'\x30')}`;
}
const mShort=clean.match(/(\d{1,2})[./-](\d{1,2})/);
if(mShort){
return`${_0x1010(mShort[1],mShort[2])}-${mShort[1].padStart(2,'\x30')}-${mShort[2].padStart(2,'\x30')}`;
}
return dateStr;
}
function _0x1012(){
const byName=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x67\x66\x5f\x6e\x61\x6d\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x67\x6f\x6c\x66\x5f\x6e\x61\x6d\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x67\x6f\x6c\x66"], \x69\x6e\x70\x75\x74[\x69\x64="\x67\x66\x5f\x6e\x61\x6d\x65"], \x69\x6e\x70\x75\x74[\x69\x64="\x67\x6f\x6c\x66\x5f\x6e\x61\x6d\x65"]');
if(byName)return byName;
const labels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c, \x64\x69\x76, \x73\x70\x61\x6e'));
for(const el of labels){
if(el.textContent.trim()==='\uace8\ud504\uc7a5'&&el.offsetHeight>0){
const tr=el.closest('\x74\x72')||el.parentElement;
if(tr){
const inp=tr.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])');
if(inp)return inp;
}
}
}
return document.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"]');
}
function _0x1013(){
const byName=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x64\x61\x74\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x62\x5f\x64\x61\x74\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x64\x61\x74\x65"], \x69\x6e\x70\x75\x74\x2e\x64\x61\x74\x65\x70\x69\x63\x6b\x65\x72, \x69\x6e\x70\x75\x74\x23\x64\x61\x74\x65\x70\x69\x63\x6b\x65\x72');
if(byName)return byName;
const labels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c'));
for(const el of labels){
if(el.textContent.trim().includes('\ubd80\ud0b9\uc77c\uc2dc')&&el.offsetHeight>0){
const tr=el.closest('\x74\x72')||el.parentElement;
if(tr){
const inps=Array.from(tr.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])'));
if(inps.length>0)return inps[0];
}
}
}
return null;
}
function _0x1014(){
const byName=document.querySelector('\x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x68\x6f\x75\x72"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x62\x5f\x68\x6f\x75\x72"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x68\x6f\x75\x72"]');
if(byName)return byName;
const selects=Array.from(document.querySelectorAll('\x73\x65\x6c\x65\x63\x74'));
for(const sel of selects){
const parentText=(sel.parentElement?.textContent||'');
if(parentText.includes('\uc2dc')||sel.closest('\x74\x72')?.textContent.includes('\ubd80\ud0b9\uc77c\uc2dc')){
return sel;
}
}
return selects[0]||null;
}
function _0x1015(){
const byName=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x6d\x69\x6e\x75\x74\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x62\x5f\x6d\x69\x6e\x75\x74\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x6d\x69\x6e\x75\x74\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x6d\x69\x6e"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x6d\x69\x6e\x75\x74\x65"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x62\x5f\x6d\x69\x6e\x75\x74\x65"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65="\x6d\x69\x6e\x75\x74\x65"], \x73\x65\x6c\x65\x63\x74[\x6e\x61\x6d\x65*="\x6d\x69\x6e"]');
if(byName)return byName;
const hourSel=_0x1014();
if(hourSel){
let el=hourSel.nextElementSibling;
while(el){
if(el.tagName&&(el.tagName.toLowerCase()==='\x69\x6e\x70\x75\x74'||el.tagName.toLowerCase()==='\x73\x65\x6c\x65\x63\x74')){
return el;
}
const nested=el.querySelector?el.querySelector('\x69\x6e\x70\x75\x74, \x73\x65\x6c\x65\x63\x74'):null;
if(nested)return nested;
el=el.nextElementSibling;
}
const parentTr=hourSel.closest('\x74\x72')||hourSel.parentElement;
if(parentTr){
const inps=Array.from(parentTr.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])'));
if(inps.length>1)return inps[inps.length-1];
const selects=Array.from(parentTr.querySelectorAll('\x73\x65\x6c\x65\x63\x74'));
if(selects.length>1)return selects[1];
}
}
const labels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c'));
for(const el of labels){
if(el.textContent.trim().includes('\ubd80\ud0b9\uc77c\uc2dc')){
const tr=el.closest('\x74\x72')||el.parentElement;
if(tr){
const inps=Array.from(tr.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])'));
if(inps.length>1)return inps[1];
}
}
}
return null;
}
function _0x1016(){
let priceInput=document.querySelector('\x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\x31\x30\x30\x30\x30\x30"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x70\x72\x69\x63\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x70\x61\x79"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x67\x66\x5f\x70\x72\x69\x63\x65"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x66\x65\x65"]');
let inquiryCheckbox=document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x69\x73\x5f\x69\x6e\x71\x75\x69\x72\x79"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x74\x65\x6c\x5f\x69\x6e\x71\x75\x69\x72\x79"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x63\x61\x6c\x6c\x5f\x69\x6e\x71\x75\x69\x72\x79"]');
if(!priceInput||!inquiryCheckbox){
const labels=Array.from(document.querySelectorAll('\x74\x68, \x74\x64, \x6c\x61\x62\x65\x6c'));
for(const el of labels){
if(el.textContent.trim()==='\uac00\uaca9'){
const tr=el.closest('\x74\x72')||el.parentElement;
if(tr){
if(!priceInput)priceInput=tr.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])');
if(!inquiryCheckbox){
const chks=tr.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
if(chks.length>0)inquiryCheckbox=chks[0];
}
}
}
}
}
return{priceInput,inquiryCheckbox};
}
function _0x1017(labelText,checked){
const targetClean=labelText.replace(/\s/g,'');
const labels=Array.from(document.querySelectorAll('\x6c\x61\x62\x65\x6c'));
for(const label of labels){
const text=label.textContent.trim().replace(/\s/g,'');
if(text===targetClean){
const chk=label.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]')||
(label.htmlFor?document.getElementById(label.htmlFor):null);
if(chk){
if(chk.checked!==checked){
chk.checked=checked;
chk.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
chk.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
return true;
}
}
}
const checkboxes=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]'));
for(const chk of checkboxes){
const val=(chk.value||'').trim().replace(/\s/g,'');
if(val===targetClean){
if(chk.checked!==checked){
chk.checked=checked;
chk.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
chk.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
return true;
}
}
for(const chk of checkboxes){
let sib=chk.nextSibling;
while(sib&&sib.nodeType===Node.TEXT_NODE&&!sib.textContent.trim()){
sib=sib.nextSibling;
}
if(sib){
const sibText=(sib.textContent||'').trim().replace(/\s/g,'');
if(sibText===targetClean){
if(chk.checked!==checked){
chk.checked=checked;
chk.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
chk.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
return true;
}
}
}
return false;
}
function _0x1018(){
return document.querySelector('\x74\x65\x78\x74\x61\x72\x65\x61[\x6e\x61\x6d\x65="\x6d\x65\x6d\x6f"], \x74\x65\x78\x74\x61\x72\x65\x61[\x6e\x61\x6d\x65="\x63\x6f\x6e\x74\x65\x6e\x74"], \x74\x65\x78\x74\x61\x72\x65\x61[\x6e\x61\x6d\x65="\x77\x72\x5f\x63\x6f\x6e\x74\x65\x6e\x74"], \x74\x65\x78\x74\x61\x72\x65\x61[\x6e\x61\x6d\x65="\x69\x6e\x66\x6f"], \x74\x65\x78\x74\x61\x72\x65\x61');
}
function _0x1019(){
const candidates=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"], \x62\x75\x74\x74\x6f\x6e[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"], \x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x62\x75\x74\x74\x6f\x6e"], \x61\x2e\x62\x74\x6e, \x61'));
for(const el of candidates){
const val=(el.value||el.textContent||'').trim();
if(val==='\ub4f1\ub85d\ud558\uae30'||val==='\uc870\uc778\ub4f1\ub85d'||val==='\ub4f1\ub85d'){
if(el.offsetHeight>0)return el;
}
}
return document.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"], \x62\x75\x74\x74\x6f\x6e[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"]');
}
function _0x101a(keyword){
const items=[];
const golfInput=_0x1012();
const inputRect=golfInput?golfInput.getBoundingClientRect():null;
const cleanKw=(keyword||'').toLowerCase().replace(/[\s\-_gcCC\(\)\[\]]/gi,'');
if(golfInput){
const cell=golfInput.closest('\x74\x64')||golfInput.parentElement;
if(cell){
const cellCandidates=Array.from(cell.querySelectorAll('\x73\x65\x6c\x65\x63\x74, \x6f\x70\x74\x69\x6f\x6e, \x69\x6e\x70\x75\x74, \x62\x75\x74\x74\x6f\x6e, \x61, \x64\x69\x76, \x73\x70\x61\x6e, \x70, \x6c\x69, \x62'));
for(const c of cellCandidates){
if(!c||c===golfInput||c.contains(golfInput))continue;
if(['\x53\x43\x52\x49\x50\x54','\x53\x54\x59\x4c\x45'].includes(c.tagName))continue;
const cText=(c.value||c.textContent||c.innerText||'').trim();
if(/\[\d{2,6}\]/.test(cText)||(cText.length>=2&&cleanKw&&cText.toLowerCase().includes(cleanKw))){
if(!items.includes(c))items.push(c);
}
}
}
}
const allCandidates=Array.from(document.querySelectorAll('\x73\x65\x6c\x65\x63\x74, \x6f\x70\x74\x69\x6f\x6e, \x69\x6e\x70\x75\x74, \x62\x75\x74\x74\x6f\x6e, \x61, \x64\x69\x76, \x6c\x69, \x74\x72, \x74\x64, \x73\x70\x61\x6e, \x70, \x6c\x61\x62\x65\x6c'));
try{
const iframes=Array.from(document.querySelectorAll('\x69\x66\x72\x61\x6d\x65'));
for(const ifr of iframes){
try{
const doc=ifr.contentDocument||ifr.contentWindow?.document;
if(doc){
const ifrCandidates=Array.from(doc.querySelectorAll('\x73\x65\x6c\x65\x63\x74, \x6f\x70\x74\x69\x6f\x6e, \x69\x6e\x70\x75\x74, \x62\x75\x74\x74\x6f\x6e, \x61, \x64\x69\x76, \x6c\x69, \x74\x72, \x74\x64, \x73\x70\x61\x6e, \x70, \x6c\x61\x62\x65\x6c'));
allCandidates.push(...ifrCandidates);
}
}catch(e){}
}
}catch(e){}
for(const el of allCandidates){
if(!el||el===golfInput||(golfInput&&el.contains(golfInput)))continue;
if(['\x54\x45\x58\x54\x41\x52\x45\x41','\x42\x4f\x44\x59','\x48\x54\x4d\x4c','\x53\x43\x52\x49\x50\x54','\x53\x54\x59\x4c\x45'].includes(el.tagName))continue;
if(el.tagName!=='\x4f\x50\x54\x49\x4f\x4e'&&el.offsetHeight<=3&&el.offsetWidth<=5)continue;
const valText=(el.value||'').trim();
const contentText=(el.textContent||el.innerText||'').trim();
const rawText=valText||contentText;
if(!rawText||rawText.length>150)continue;
let isNearInput=false;
if(inputRect){
try{
const r=el.getBoundingClientRect();
const topDiff=r.top-inputRect.top;
const leftDiff=Math.abs(r.left-inputRect.left);
if(topDiff>=-10&&topDiff<=500&&leftDiff<=400){
isNearInput=true;
}
}catch(e){}
}
const hasCode=/\[\d{2,6}\]/.test(rawText);
const cleanRaw=rawText.replace(/[\s\-_gcCC\(\)\[\]]/gi,'').toLowerCase();
const hasKw=cleanKw&&cleanRaw.includes(cleanKw);
if(hasCode||(isNearInput&&hasKw)){
const hasBetterChild=Array.from(el.children).some(child=>{
const cVal=(child.value||child.textContent||child.innerText||'').trim();
return/\[\d{2,6}\]/.test(cVal)&&/[가-힣]/.test(cVal);
});
if(!hasBetterChild){
if(hasCode&&!/[가-힣]/.test(rawText)&&el.parentElement&&el.parentElement!==golfInput){
const pText=(el.parentElement.value||el.parentElement.textContent||'').trim();
if(/[가-힣]/.test(pText)&&!items.includes(el.parentElement)){
items.push(el.parentElement);
continue;
}
}
if(!items.includes(el)){
items.push(el);
}
}
}
}
if(items.length>0)return items;
if(golfInput&&inputRect){
const candidateContainers=Array.from(document.querySelectorAll('\x64\x69\x76, \x75\x6c, \x74\x61\x62\x6c\x65')).filter(container=>{
if(container.offsetHeight<=0||container.contains(golfInput))return false;
const r=container.getBoundingClientRect();
const isUnder=(r.top>=inputRect.top-10&&r.top<=inputRect.bottom+260)&&
(Math.abs(r.left-inputRect.left)<300);
return isUnder;
});
for(const c of candidateContainers){
const rows=Array.from(c.querySelectorAll('\x69\x6e\x70\x75\x74, \x62\x75\x74\x74\x6f\x6e, \x6c\x69, \x74\x72, \x64\x69\x76, \x61, \x70, \x73\x70\x61\x6e')).filter(el=>{
if(el.offsetHeight<=0)return false;
const t=(el.value||el.textContent||'').trim();
return t.length>0&&t.length<80;
});
if(rows.length>0)return rows;
}
}
const standard=document.querySelectorAll('\x2e\x75\x69-\x61\x75\x74\x6f\x63\x6f\x6d\x70\x6c\x65\x74\x65 \x6c\x69, \x2e\x75\x69-\x6d\x65\x6e\x75-\x69\x74\x65\x6d, \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x61\x75\x74\x6f\x63\x6f\x6d\x70\x6c\x65\x74\x65"] \x6c\x69, \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x73\x75\x67\x67\x65\x73\x74"] \x6c\x69, \x23\x67\x6f\x6c\x66\x5f\x6c\x69\x73\x74 \x6c\x69, \x23\x73\x65\x61\x72\x63\x68\x5f\x72\x65\x73\x75\x6c\x74 \x6c\x69, \x23\x61\x75\x74\x6f\x5f\x63\x6f\x6d\x70\x6c\x65\x74\x65 \x64\x69\x76, \x2e\x61\x75\x74\x6f\x5f\x6c\x69\x73\x74 \x64\x69\x76, \x2e\x61\x75\x74\x6f\x5f\x6c\x69\x73\x74 \x6c\x69');
const filteredStd=Array.from(standard).filter(el=>el.offsetHeight>0);
if(filteredStd.length>0)return filteredStd;
return[];
}
function _0x101b(name){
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
function _0x101c(a,b,skipBA){
const fa=_0x101b(a),fb=_0x101b(b);
if(!fa||!fb)return false;
const ga=fa.split('\x3a')[0],gb=fb.split('\x3a')[0];
if(ga!==gb)return false;
if(skipBA&&ga==='\x42\x41')return false;
return fa!==fb;
}
function _0x101d(optionTexts,targets,skipBA){
let tf='';
for(const t of(targets||[])){const f=_0x101b(t);if(f){tf=f;break;}}
if(!tf||(skipBA&&tf.startsWith('\x42\x41\x3a')))return[];
const out=[];
(optionTexts||[]).forEach((o,i)=>{if(_0x101b(o)===tf)out.push(i);});
return out;
}
function _0x101e(suggestions,targetGolf,rawGolf){
if(!suggestions||suggestions.length===0)return null;
if(suggestions.length===1)return suggestions[0];
const cleanTarget=(targetGolf||'').replace(/[\s\-_gcCC\(\)\[\]]/gi,'').toLowerCase();
const cleanRaw=(rawGolf||'').replace(/[\s\-_gcCC\(\)\[\]]/gi,'').toLowerCase();
const keyword=_0x100d(targetGolf).toLowerCase();
let bestItem=suggestions[0];
let maxScore=-Infinity;
for(const el of suggestions){
const text=(el.value||el.textContent||el.innerText||'').trim();
const cleanItem=text.replace(/\[\d+\]/g,'').replace(/[\s\-_gcCC\(\)\[\]]/gi,'').toLowerCase();
let score=0;
const __tf=_0x101b(targetGolf)?targetGolf:rawGolf;
const __fT=_0x101b(__tf),__fO=_0x101b(text);
if(__fT&&__fO&&__fT!==__fO)score-=3000;
else if(__fT&&__fT===__fO)score+=300;
if(cleanRaw&&cleanItem===cleanRaw)score+=150;
if(cleanTarget&&cleanItem===cleanTarget)score+=120;
const subCourses=[
'\uc624\uc158','\ud074\ub798\uc2dd','\ub808\uc774\ud06c','\ud558\ub298','\uc11c\ub0a8','\ub3d9\ubd81','\ub204\ub9ac','\uac00\ub78c','\ud55c\uc6b8','\ub9c8\ub8e8',
'\x37\x30\x30','\uba85\ubb38','\ud68c\uc6d0\uc81c','\ub300\uc911\uc81c','\ud37c\ube14\ub9ad','\uc548\uc131\x68','\uc548\uc131\x77','\uc548\uc131\x71',
'\uc9c4\ucc9c','\ucc9c\uc548','\ud654\ub791','\ub3d9\ucf54\uc2a4','\uc11c\ucf54\uc2a4','\ub0a8\ucf54\uc2a4','\ubd81\ucf54\uc2a4','\ub9c8\uc6b4\ud2f4','\ubc38\ub9ac','\ud790',
'\ub8e8\ube44','\ub2e4\uc774\uc544','\uc0ac\ud30c\uc774\uc5b4','\ud30c\uc778','\ube44\uce58','\uc911','\ub3d9','\uc11c','\ub0a8','\ubd81'
];
for(const sub of subCourses){
const inSource=cleanRaw.includes(sub)||cleanTarget.includes(sub);
const inItem=cleanItem.includes(sub);
if(inSource&&inItem)score+=200;
else if(inSource&&!inItem)score-=500;
else if(!inSource&&inItem&&['\uc624\uc158','\ud558\ub298','\uc11c\ub0a8','\ub3d9\ubd81','\x37\x30\x30','\uc548\uc131\x68','\uc548\uc131\x77','\uc548\uc131\x71','\uc9c4\ucc9c','\ucc9c\uc548','\ud654\ub791','\ud37c\ube14\ub9ad','\ub300\uc911\uc81c'].includes(sub)){
score-=500;
}
}
const srcBAP=/비에이(?:비스타)?.*(?:p|퍼블릭|대중제)/i.test(targetGolf+' '+rawGolf);
const itemBAP=/비에이(?:비스타)?.*(?:p|퍼블릭|대중제)/i.test(text);
if(srcBAP!==itemBAP&&(cleanTarget.includes('\ube44\uc5d0\uc774')||cleanItem.includes('\ube44\uc5d0\uc774'))){
score-=600;
}
if(cleanTarget&&cleanItem.includes(cleanTarget))score+=40;
if(cleanRaw&&cleanItem.includes(cleanRaw))score+=40;
if(keyword&&cleanItem.includes(keyword))score+=30;
if(/\[\d{2,6}\]/.test(text))score+=60;
score-=Math.abs(cleanItem.length-(cleanRaw.length||cleanTarget.length));
if(score>maxScore){
maxScore=score;
bestItem=el;
}
}
return bestItem;
}
async function _0x101f(el,targetGolf=''){
if(!el)return;
try{
el.scrollIntoView({behavior:'\x69\x6e\x73\x74\x61\x6e\x74',block:'\x63\x65\x6e\x74\x65\x72'});
}catch(e){}
await _0x1009(60);
const text=(el.value||el.textContent||el.innerText||'').trim();
const codeMatch=text.match(/\[(\d+)\]/);
const golfCode=codeMatch?codeMatch[1]:'';
const cleanGolfName=text.replace(/\[\d+\]/g,'').trim();
console.log(`[\uace8\ub9c8\ucf13] \u26f3 \uace8\ud504\uc7a5 \uc120\ud0dd \uc2e4\ud589: '${text}' (\ucf54\ub4dc: '${golfCode}', \uad6c\uc7a5\uba85: '${cleanGolfName}')`);
if(el.tagName==='\x4f\x50\x54\x49\x4f\x4e'){
const sel=el.closest('\x73\x65\x6c\x65\x63\x74');
if(sel){
sel.value=el.value;
el.selected=true;
sel.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
sel.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}
if(el.tagName==='\x53\x45\x4c\x45\x43\x54'){
if(el.options.length>0){
el.selectedIndex=0;
el.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
el.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}
const rect=el.getBoundingClientRect();
const x=rect.left+rect.width/2;
const y=rect.top+rect.height/2;
const opts={
bubbles:true,
cancelable:true,
view:window,
clientX:x,
clientY:y,
button:0,
buttons:1,
which:1,
composed:true
};
try{
el.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
}catch(e){}
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6d\x6f\x76\x65',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
try{el.focus();}catch(e){}
await _0x1009(50);
const upOpts={...opts,buttons:0};
try{
el.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',upOpts));
}catch(e){}
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',upOpts));
el.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
try{
el.click();
}catch(e){}
const parentClickable=el.closest('[\x6f\x6e\x63\x6c\x69\x63\x6b], [\x68\x72\x65\x66], [\x64\x61\x74\x61-\x63\x6f\x64\x65], [\x64\x61\x74\x61-\x69\x64], \x74\x72, \x6c\x69, \x64\x69\x76, \x61, \x62\x75\x74\x74\x6f\x6e');
if(parentClickable&&parentClickable!==el){
parentClickable.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
parentClickable.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',upOpts));
parentClickable.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
try{
parentClickable.click();
}catch(e){}
}
const inlineOnclick=el.getAttribute('\x6f\x6e\x63\x6c\x69\x63\x6b')||(parentClickable&&parentClickable.getAttribute('\x6f\x6e\x63\x6c\x69\x63\x6b'));
const hrefAttr=el.getAttribute('\x68\x72\x65\x66')||(parentClickable&&parentClickable.getAttribute('\x68\x72\x65\x66'));
let scriptToRun='';
if(inlineOnclick){
scriptToRun+=`try { ${inlineOnclick} } catch(e) { console.error(e); }\n`;
}
if(hrefAttr&&hrefAttr.toLowerCase().startsWith('\x6a\x61\x76\x61\x73\x63\x72\x69\x70\x74\x3a')){
const jsOnly=hrefAttr.substring(11);
scriptToRun+=`try { ${jsOnly} } catch(e) { console.error(e); }\n`;
}
el.setAttribute('\x64\x61\x74\x61-\x61\x63\x74\x69\x76\x65-\x69\x74\x65\x6d','\x74\x72\x75\x65');
scriptToRun+=`
        try {
            var targetEl = document.querySelector('[data-active-item="true"]');
            if (targetEl) {
                targetEl.removeAttribute('data-active-item');
                try { targetEl.click(); } catch(err) {}
            }
            var gCode = "${golfCode}";
            var gName = "${cleanGolfName}";
            var candidateFns = ['sel_golf', 'select_golf', 'set_golf', 'choice_golf', 'choose_golf', 'golf_select', 'put_golf'];
            for (var i = 0; i < candidateFns.length; i++) {
                var fnName = candidateFns[i];
                if (typeof window[fnName] === 'function') {
                    try { window[fnName](gName, gCode); } catch(err) {}
                    try { window[fnName](gCode, gName); } catch(err) {}
                }
            }
        } catch(e) { console.error(e); }
    `;
try{
const sc=document.createElement('\x73\x63\x72\x69\x70\x74');
sc.textContent=scriptToRun;
(document.head||document.documentElement).appendChild(sc);
sc.remove();
}catch(e){}
if(golfCode){
const hiddenCodeInputs=document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x68\x69\x64\x64\x65\x6e"][\x6e\x61\x6d\x65*="\x67\x6f\x6c\x66"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x68\x69\x64\x64\x65\x6e"][\x6e\x61\x6d\x65*="\x67\x66"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x68\x69\x64\x64\x65\x6e"][\x69\x64*="\x67\x6f\x6c\x66"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x68\x69\x64\x64\x65\x6e"][\x69\x64*="\x67\x66"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x68\x69\x64\x64\x65\x6e"][\x6e\x61\x6d\x65="\x63\x6f\x64\x65"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x68\x69\x64\x64\x65\x6e"][\x6e\x61\x6d\x65="\x62\x5f\x67\x6f\x6c\x66"]');
hiddenCodeInputs.forEach(inp=>{
inp.value=golfCode;
inp.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
inp.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
});
}
const golfInput=_0x1012();
if(golfInput&&cleanGolfName){
golfInput.value=cleanGolfName;
golfInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
golfInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
await _0x1009(200);
}
async function _0x1020(targetGolf){
try{
const suggestions=_0x101a(targetGolf);
if(suggestions&&suggestions.length>0){
const bestPick=_0x101e(suggestions,targetGolf,'');
if(bestPick){
const itemText=(bestPick.value||bestPick.textContent||bestPick.innerText||'').trim();
console.log(`[\uace8\ub9c8\ucf13] \ud83c\udfaf \uace8\ud504\uc7a5 \ucd94\ucc9c \ud56d\ubaa9('${itemText}') \uc790\ub3d9 \ud074\ub9ad \uc120\ud0dd \uc2e4\ud589!`);
await _0x101f(bestPick,targetGolf);
return true;
}
}
}catch(e){
console.error("[\uace8\ub9c8\ucf13] \x65\x6e\x73\x75\x72\x65\x47\x6f\x6c\x66\x53\x75\x67\x67\x65\x73\x74\x69\x6f\x6e\x43\x6c\x69\x63\x6b\x65\x64 \uc5d0\ub7ec\x3a",e);
}
return false;
}
async function _0x1021(targetGolf,rawGolf='',stepPreset='\x68\x75\x6d\x61\x6e'){
const golfInput=_0x1012();
if(!golfInput){
console.error("[\uace8\ub9c8\ucf13] \uace8\ud504\uc7a5 \uc785\ub825 \ud544\ub4dc\ub97c \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4\x2e");
return false;
}
golfInput.focus();
golfInput.value='';
golfInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
await _0x1009(150);
const golmarketTarget=_0x100e(targetGolf)||_0x100e(rawGolf)||targetGolf;
const keyword=_0x100d(golmarketTarget);
console.log(`[\uace8\ub9c8\ucf13] \uace8\ud504\uc7a5 \uac80\uc0c9 \ud0a4\uc6cc\ub4dc: '${keyword}' (\uace8\ub9c8\ucf13 \ud0c0\uac9f: '${golmarketTarget}', \uc6d0\ubcf8: '${targetGolf}', rawGolf: '${rawGolf}')`);
for(let i=0;i<keyword.length;i++){
if(shouldStopRegistration)return false;
const char=keyword[i];
golfInput.value+=char;
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:char,bubbles:true,cancelable:true}));
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x70\x72\x65\x73\x73',{key:char,bubbles:true,cancelable:true}));
golfInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x75\x70',{key:char,bubbles:true,cancelable:true}));
await _0x1009(Math.floor(Math.random()*40+35));
}
golfInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
let suggestions=[];
const maxWaitMs=2500;
let startWait=Date.now();
while(Date.now()-startWait<maxWaitMs){
if(shouldStopRegistration)return false;
suggestions=_0x101a(keyword);
if(suggestions.length>0)break;
await _0x1009(120);
}
if(suggestions.length===0){
let fallbackKeyword='';
if(golmarketTarget.includes('\uc9c4\ucc9c'))fallbackKeyword='\uc9c4\ucc9c';
else if(golmarketTarget.includes('\ud654\ub791'))fallbackKeyword='\ud654\ub791';
else if(golmarketTarget.includes('\uc1a1\ub3c4'))fallbackKeyword='\uc1a1\ub3c4';
else if(golmarketTarget.includes('\ucc9c\uc548'))fallbackKeyword='\ucc9c\uc548';
if(fallbackKeyword&&fallbackKeyword!==keyword){
console.log(`[\uace8\ub9c8\ucf13] \uace8\ud504\uc7a5 2\ucc28 \ub300\uccb4 \ud0a4\uc6cc\ub4dc \uac80\uc0c9 \uc2dc\ub3c4: '${fallbackKeyword}'`);
golfInput.focus();
golfInput.value='';
golfInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
await _0x1009(60);
for(let i=0;i<fallbackKeyword.length;i++){
if(shouldStopRegistration)return false;
const char=fallbackKeyword[i];
golfInput.value+=char;
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:char,bubbles:true,cancelable:true}));
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x70\x72\x65\x73\x73',{key:char,bubbles:true,cancelable:true}));
golfInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x75\x70',{key:char,bubbles:true,cancelable:true}));
await _0x1009(Math.floor(Math.random()*35+30));
}
golfInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
startWait=Date.now();
while(Date.now()-startWait<2000){
if(shouldStopRegistration)return false;
suggestions=_0x101a(fallbackKeyword);
if(suggestions.length>0)break;
await _0x1009(100);
}
}
}
if(suggestions.length>0){
console.log(`[\uace8\ub9c8\ucf13] \uc790\ub3d9\uc644\uc131 \uac80\uc0c9 \uacb0\uacfc ${suggestions.length}\uac1c \ubc1c\uacac`);
const bestPick=_0x101e(suggestions,golmarketTarget,rawGolf);
if(bestPick){
const itemText=(bestPick.value||bestPick.textContent||bestPick.innerText||'').trim();
console.log(`[\uace8\ub9c8\ucf13] \uc815\ud655\ud55c \uace8\ud504\uc7a5 \ud56d\ubaa9 \uc120\ud0dd: '${itemText}'`);
await _0x101f(bestPick,golmarketTarget);
await _0x1009(250);
return true;
}
}else{
console.warn(`[\uace8\ub9c8\ucf13] '${keyword}' \uc790\ub3d9\uc644\uc131 \ubaa9\ub85d\uc774 \ub098\ud0c0\ub098\uc9c0 \uc54a\uc74c. \uc785\ub825\uac12 \uc720\uc9c0 \ubc0f Enter \ucc98\ub9ac.`);
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:'\x45\x6e\x74\x65\x72',keyCode:13,which:13,bubbles:true}));
golfInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x75\x70',{key:'\x45\x6e\x74\x65\x72',keyCode:13,which:13,bubbles:true}));
return true;
}
}
async function _0x1022(item,customMemo,stepPreset='\x68\x75\x6d\x61\x6e'){
const golmarketGolf=_0x100e(item.golf)||item.golf;
console.log(`[\uace8\ub9c8\ucf13] \ud83d\udcdd \ud3fc \uc785\ub825 \uc2dc\uc791: ${golmarketGolf} (\uc6d0\ubcf8: ${item.golf}, ${item.date} ${item.time})`);
await _0x1021(golmarketGolf,item.rawGolf||'',stepPreset);
if(shouldStopRegistration)return false;
await _0x1020(golmarketGolf);
await _0x1009(_0x100a('\x63\x6c\x69\x63\x6b',stepPreset));
const dateInput=_0x1013();
if(dateInput){
const formattedDate=_0x1011(item.date);
dateInput.value=formattedDate;
dateInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
dateInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
console.log(`[\uace8\ub9c8\ucf13] \ub0a0\uc9dc \uc785\ub825: ${formattedDate}`);
}
if(shouldStopRegistration)return false;
await _0x1009(_0x100a('\x63\x6c\x69\x63\x6b',stepPreset));
let targetHour='';
let targetMinute='';
if(item.time){
const cleanTime=String(item.time).trim().replace(/[^0-9:]/g,'');
if(cleanTime.includes('\x3a')){
const parts=cleanTime.split('\x3a');
targetHour=parts[0].padStart(2,'\x30');
targetMinute=parts[1].padStart(2,'\x30');
}else if(cleanTime.length===4){
targetHour=cleanTime.substring(0,2);
targetMinute=cleanTime.substring(2,4);
}else if(cleanTime.length===3){
targetHour=cleanTime.substring(0,1).padStart(2,'\x30');
targetMinute=cleanTime.substring(1,3);
}
}
if(targetHour&&targetMinute){
const targetHourNum=parseInt(targetHour,10);
const targetMinNum=parseInt(targetMinute,10);
const hourSel=_0x1014();
if(hourSel){
hourSel.focus();
const opt=Array.from(hourSel.options).find(o=>{
const val=o.value.trim();
const txt=o.text.trim();
return val===targetHour||
val===String(targetHourNum)||
txt===targetHour||
txt===String(targetHourNum)||
txt.startsWith(targetHour)||
txt.startsWith(String(targetHourNum));
});
if(opt){
hourSel.value=opt.value;
hourSel.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
console.log(`[\uace8\ub9c8\ucf13] \uc2dc\uac04(\uc2dc) \uc120\ud0dd \uc131\uacf5: ${opt.value}\uc2dc`);
}else{
console.warn(`[\uace8\ub9c8\ucf13] \uc2dc\uac04(\uc2dc) '${targetHour}' \uc635\uc158\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
}
}
const minEl=_0x1015();
if(minEl){
if(minEl.tagName.toLowerCase()==='\x73\x65\x6c\x65\x63\x74'){
const opt=Array.from(minEl.options).find(o=>{
const val=o.value.trim();
const txt=o.text.trim();
return val===targetMinute||
val===String(targetMinNum)||
txt===targetMinute||
txt===String(targetMinNum)||
txt.includes(targetMinute);
});
if(opt){
minEl.value=opt.value;
minEl.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}else{
minEl.focus();
minEl.value=targetMinute;
minEl.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
minEl.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
console.log(`[\uace8\ub9c8\ucf13] \uc2dc\uac04(\ubd84) \uc785\ub825 \uc131\uacf5: ${targetMinute}\ubd84`);
}
}
if(shouldStopRegistration)return false;
await _0x1009(_0x100a('\x74\x79\x70\x69\x6e\x67',stepPreset));
const{priceInput,inquiryCheckbox}=_0x1016();
const{won,isInquiry}=_0x100f(item.fee);
if(isInquiry){
if(inquiryCheckbox){
inquiryCheckbox.checked=true;
inquiryCheckbox.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
inquiryCheckbox.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
console.log("[\uace8\ub9c8\ucf13] \uac00\uaca9\x3a \uc804\ud654\ubb38\uc758 \uccb4\ud06c");
}
}else{
if(inquiryCheckbox&&inquiryCheckbox.checked){
inquiryCheckbox.checked=false;
inquiryCheckbox.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
inquiryCheckbox.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
if(priceInput){
priceInput.focus();
priceInput.value=won;
priceInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
priceInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
console.log(`[\uace8\ub9c8\ucf13] \uac00\uaca9 \uc785\ub825: ${won}\uc6d0 (\uc6d0\ubcf8: '${item.fee}')`);
}
}
if(shouldStopRegistration)return false;
await _0x1009(_0x100a('\x74\x79\x70\x69\x6e\x67',stepPreset));
const allCheckboxes=document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
allCheckboxes.forEach(chk=>{
if(chk!==inquiryCheckbox&&chk.checked){
chk.checked=false;
chk.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
chk.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
});
const toCheck=[];
const pax=(item.sizenum||'').trim();
const cond=(item.condition||'').trim();
const roomType=(item.roomType||'').trim();
const isNoCaddy=(item.cady||'').includes('\ub178\uce90\ub514');
const isPrepaid=(item.isPrepaid===true||item.isPrepaid==='\x74\x72\x75\x65');
const isTransfer=(roomType==='\uc591\ub3c4'||(item.category||'')==='\uc591\ub3c4');
if(isTransfer){
toCheck.push('\x34\uc778');
if(isPrepaid&&toCheck.length<2)toCheck.push('\uc120\uc785\uae08');
if(isNoCaddy&&toCheck.length<2)toCheck.push('\ub178\uce90\ub514');
}
else{
if(isNoCaddy)toCheck.push('\ub178\uce90\ub514');
if(isPrepaid)toCheck.push('\uc120\uc785\uae08');
if(toCheck.length<2){
if(pax.includes('\x34\uc778')||pax.includes('\x34\uba85')){
if(!toCheck.includes('\x32\uc778')&&toCheck.length<2)toCheck.push('\x32\uc778');
if(!toCheck.includes('\x31\uc778')&&toCheck.length<2)toCheck.push('\x31\uc778');
}
else if(pax.includes('\x31\uc778')||pax.includes('\x31\uba85')){
if(!toCheck.includes('\x31\uc778')){
toCheck.push('\x31\uc778');
}
}
else if(pax.includes('\x32\uc778')||pax.includes('\x32\uba85')){
if(cond.includes('\ub0a8\uc790')||cond.includes('\ub0a8\uc131')){
if(!toCheck.includes('\x32\uc778\ub0a8\uc131')){
toCheck.push('\x32\uc778\ub0a8\uc131');
}
}
else if(cond.includes('\uc5ec\uc790')||cond.includes('\uc5ec\uc131')){
if(!toCheck.includes('\x32\uc778')&&toCheck.length<2)toCheck.push('\x32\uc778');
if(!toCheck.includes('\x32\uc778\uc5ec\uc131')&&toCheck.length<2)toCheck.push('\x32\uc778\uc5ec\uc131');
}
else if(cond.includes('\ucee4\ud50c')||cond.includes('\ubd80\ubd80')){
if(!toCheck.includes('\x32\uc778')&&toCheck.length<2)toCheck.push('\x32\uc778');
if(!toCheck.includes('\ucee4\ud50c')&&toCheck.length<2)toCheck.push('\ucee4\ud50c');
}
else{
if(!toCheck.includes('\x32\uc778')&&toCheck.length<2)toCheck.push('\x32\uc778');
}
}
else{
if((cond.includes('\ucee4\ud50c')||cond.includes('\ubd80\ubd80'))&&toCheck.length<2){
toCheck.push('\ucee4\ud50c');
}
}
}
if(toCheck.length===0){
if(pax.includes('\x34\uc778')||pax.includes('\x34\uba85')){
toCheck.push('\x32\uc778');
toCheck.push('\x31\uc778');
}else if(pax.includes('\x31\uc778')||pax.includes('\x31\uba85')){
toCheck.push('\x31\uc778');
}else{
toCheck.push('\x32\uc778');
}
}
}
const finalChecks=toCheck.slice(0,2);
console.log(`[\uace8\ub9c8\ucf13] \uad6c\uc131 \uccb4\ud06c\ubc15\uc2a4 \ucd5c\uc885 \uc120\ud0dd (${finalChecks.length}\uac1c, \uc591\ub3c4\uc5ec\ubd80: ${isTransfer}):`,finalChecks);
for(const label of finalChecks){
const success=_0x1017(label,true);
if(!success){
console.warn(`[\uace8\ub9c8\ucf13] \uccb4\ud06c\ubc15\uc2a4 '${label}' \uc694\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud568`);
}
}
if(shouldStopRegistration)return false;
await _0x1009(_0x100a('\x63\x6c\x69\x63\x6b',stepPreset));
const memoEl=_0x1018();
const targetMemo=item.memo||customMemo;
if(memoEl&&targetMemo){
memoEl.value=targetMemo;
memoEl.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
memoEl.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
console.log(`[\uace8\ub9c8\ucf13] \uc0c1\uc138 \uba54\ubaa8 \uc785\ub825 \uc644\ub8cc (\ucd9c\ucc98: ${item.source||'\uae30\ubcf8'})`);
}
if(shouldStopRegistration)return false;
await _0x1020(golmarketGolf);
await _0x1009(_0x100a('\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74',stepPreset));
if(shouldStopRegistration)return false;
const submitBtn=_0x1019();
if(submitBtn){
console.log("[\uace8\ub9c8\ucf13] \ud83d\ude80 '\ub4f1\ub85d\ud558\uae30' \ubc84\ud2bc \ud074\ub9ad!");
await _0x100c(submitBtn);
return true;
}else{
console.error("[\uace8\ub9c8\ucf13] '\ub4f1\ub85d\ud558\uae30' \ubc84\ud2bc\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4\x2e");
return false;
}
}
async function _0x1023(){
console.log("[\uace8\ub9c8\ucf13] \ud83d\udcc5 \ubd80\ud0b9(\uc591\ub3c4) \ub4f1\ub85d \ud3fc(\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70)\uc73c\ub85c \uc9c1\uc811 \uc774\ub3d9\ud569\ub2c8\ub2e4\x2e");
if(!window.location.href.includes('\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70')){
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}
return true;
}
async function _0x1024(){
try{
const res=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x74\x61\x73\x6b'],r));
const task=res?.golmarket_task;
if(!task||!task.isRunning){
_0x1005();
return;
}
const curItemForCheck=task.items?task.items[task.currentIndex]:null;
const isTransferTask=Boolean((curItemForCheck&&curItemForCheck.roomType==='\uc591\ub3c4')||task.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72');
const modeTitle=isTransferTask?'\ud83d\udcc5 \uace8\ub9c8\ucf13 \ubd80\ud0b9(\uc591\ub3c4) \ub4f1\ub85d \uc9c4\ud589 \uc911':'\ud83d\uded2 \uace8\ub9c8\ucf13 \uc870\uc778 \ub4f1\ub85d \uc9c4\ud589 \uc911';
const currentUrl=window.location.href;
console.log(`[\uace8\ub9c8\ucf13 \ub9e4\ub2c8\uc800] \ud604\uc7ac \ud398\uc774\uc9c0: ${currentUrl}, \ubaa8\ub4dc: ${isTransferTask?'\ubd80\ud0b9(\uc591\ub3c4)':'\uc870\uc778'}, \ud050 \uc0c1\ud0dc: [${task.currentIndex+1}/${task.items.length}]`);
_0x1004({
title:modeTitle,
desc:`[${task.currentIndex+1}/${task.items.length}] ${task.items[task.currentIndex]?.golf} \uc900\ube44 \uc911...`,
current:task.currentIndex,
total:task.items.length
});
const isFormPage=currentUrl.includes('\x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70')||
currentUrl.includes('\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d')||
currentUrl.includes('\x62\x6f\x6f\x6b\x5f\x66\x6f\x72\x6d')||
currentUrl.includes('\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x77\x72\x69\x74\x65')||
Boolean(_0x1012()&&(_0x1013()||_0x1014())&&_0x1019());
const isListPage=currentUrl.includes('\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x70\x68\x70')||
currentUrl.includes('\x6a\x6f\x69\x6e\x5f\x76\x69\x65\x77\x2e\x70\x68\x70')||
currentUrl.includes('\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x6c\x69\x73\x74')||
currentUrl.includes('\x62\x6f\x6f\x6b\x5f\x6c\x69\x73\x74')||
currentUrl.includes('\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x76\x69\x65\x77');
if(isListPage){
const finishedItem=task.items[task.currentIndex];
console.log(`\u2705 [\uace8\ub9c8\ucf13] [${task.currentIndex+1}/${task.items.length}] ${finishedItem?.golf} \ub4f1\ub85d \uc131\uacf5 \ud655\uc778!`);
try{
const compRes=await new Promise(r=>chrome.storage.local.get(['\x63\x6f\x6d\x70\x6c\x65\x74\x65\x64\x49\x74\x65\x6d\x73'],r));
const compList=(compRes&&Array.isArray(compRes.completedItems))?compRes.completedItems:[];
const entry={regId:finishedItem.regId,date:finishedItem.date,golf:finishedItem.golf,time:finishedItem.time};
if(!compList.some(it=>it.regId===finishedItem.regId))compList.push(entry);
await new Promise(r=>chrome.storage.local.set({completedItems:compList},r));
}catch(e){}
chrome.runtime.sendMessage({
type:'\x49\x54\x45\x4d\x5f\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x55\x43\x43\x45\x53\x53',
platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',
regId:finishedItem.regId,
item:finishedItem,
current:task.currentIndex+1,
total:task.items.length
});
const nextIdx=task.currentIndex+1;
if(nextIdx>=task.items.length){
console.log("\ud83c\udf89 [\uace8\ub9c8\ucf13] \ubaa8\ub4e0 \ud56d\ubaa9 \uc870\uc778\x2f\ubd80\ud0b9 \ub4f1\ub85d \uc644\ub8cc!");
_0x1002(false);
_0x1004({
title:modeTitle,
isCompleted:true,
total:task.items.length
});
await new Promise(r=>chrome.storage.local.set({
golmarket_task:null,
golmarket_isRegistrationRunning:false
},r));
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',total:task.items.length});
return;
}
task.currentIndex=nextIdx;
task.status='\x70\x65\x6e\x64\x69\x6e\x67';
await new Promise(r=>chrome.storage.local.set({golmarket_task:task},r));
const cooldownMs=_0x100b(task.delayPreset||'\x73\x61\x66\x65');
const cooldownSec=(cooldownMs/1000).toFixed(1);
console.log(`\u23f3 \ub2e4\uc74c \uac74 \uc9c4\ud589 \uc804 \uc0ac\ub78c\ucc98\ub7fc ${cooldownSec}\ucd08 \ub300\uae30...`);
_0x1004({
title:modeTitle,
desc:`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${task.items[nextIdx]?.golf}] \uc900\ube44 (${cooldownSec}\ucd08 \uc9c0\uc5f0)`,
current:nextIdx,
total:task.items.length
});
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x57\x41\x49\x54\x49\x4e\x47',
current:nextIdx,
total:task.items.length,
waitSec:cooldownSec,
nextGolf:task.items[nextIdx]?.golf||''
});
let leftSec=parseFloat(cooldownSec);
const countdownTimer=setInterval(()=>{
leftSec=Math.max(0,leftSec-0.4);
const descEl=document.getElementById('\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl&&!shouldStopRegistration){
descEl.innerText=`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${task.items[nextIdx]?.golf}] \uc900\ube44 (${leftSec.toFixed(1)}\ucd08)`;
}
},400);
await _0x1009(cooldownMs);
clearInterval(countdownTimer);
if(shouldStopRegistration)return;
const isNextTransfer=Boolean((task.items[nextIdx]?.roomType==='\uc591\ub3c4')||task.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72');
if(isNextTransfer){
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}else{
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x77\x77\x77\x2e\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}
return;
}
if(isFormPage){
if(isTransferTask&&currentUrl.includes('\x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70')){
console.log("[\uace8\ub9c8\ucf13] \uc591\ub3c4(\ubd80\ud0b9) \ud56d\ubaa9 \ub4f1\ub85d \ucc28\ub840 -> \x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70\ub85c \uc774\ub3d9");
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
return;
}
if(!isTransferTask&&(currentUrl.includes('\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d')||currentUrl.includes('\x62\x6f\x6f\x6b\x5f\x66\x6f\x72\x6d'))){
console.log("[\uace8\ub9c8\ucf13] \uc870\uc778 \ud56d\ubaa9 \ub4f1\ub85d \ucc28\ub840 -> \x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70\ub85c \uc774\ub3d9");
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x77\x77\x77\x2e\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
return;
}
if(isTransferTask&&!task.bookingFormUrl){
task.bookingFormUrl=window.location.href;
try{
await new Promise(r=>chrome.storage.local.set({
golmarket_task:task,
cachedGolmarketBookingUrl:window.location.href
},r));
}catch(e){}
}
if(task.status==='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67'){
const finishedItem=task.items[task.currentIndex];
console.log(`\u2705 [\uace8\ub9c8\ucf13 \ub9ac\ub85c\ub4dc] [${task.currentIndex+1}/${task.items.length}] ${finishedItem?.golf} \ub4f1\ub85d \uc131\uacf5 \ud655\uc778!`);
try{
const compRes=await new Promise(r=>chrome.storage.local.get(['\x63\x6f\x6d\x70\x6c\x65\x74\x65\x64\x49\x74\x65\x6d\x73'],r));
const compList=(compRes&&Array.isArray(compRes.completedItems))?compRes.completedItems:[];
const entry={regId:finishedItem.regId,date:finishedItem.date,golf:finishedItem.golf,time:finishedItem.time};
if(!compList.some(it=>it.regId===finishedItem.regId))compList.push(entry);
await new Promise(r=>chrome.storage.local.set({completedItems:compList},r));
}catch(e){}
chrome.runtime.sendMessage({
type:'\x49\x54\x45\x4d\x5f\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x55\x43\x43\x45\x53\x53',
platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',
regId:finishedItem.regId,
item:finishedItem,
current:task.currentIndex+1,
total:task.items.length
});
const nextIdx=task.currentIndex+1;
if(nextIdx>=task.items.length){
console.log("\ud83c\udf89 [\uace8\ub9c8\ucf13] \ubaa8\ub4e0 \ud56d\ubaa9 \uc870\uc778\x2f\ubd80\ud0b9 \ub4f1\ub85d \uc644\ub8cc!");
_0x1004({
title:modeTitle,
isCompleted:true,
total:task.items.length
});
await new Promise(r=>chrome.storage.local.set({
golmarket_task:null,
golmarket_isRegistrationRunning:false
},r));
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',total:task.items.length});
return;
}
task.currentIndex=nextIdx;
task.status='\x70\x65\x6e\x64\x69\x6e\x67';
await new Promise(r=>chrome.storage.local.set({golmarket_task:task},r));
const cooldownMs=_0x100b(task.delayPreset||'\x73\x61\x66\x65');
const cooldownSec=(cooldownMs/1000).toFixed(1);
_0x1004({
title:modeTitle,
desc:`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${task.items[nextIdx]?.golf}] \uc900\ube44 (${cooldownSec}\ucd08 \uc9c0\uc5f0)`,
current:nextIdx,
total:task.items.length
});
let leftSec=parseFloat(cooldownSec);
const countdownTimer=setInterval(()=>{
leftSec=Math.max(0,leftSec-0.4);
const descEl=document.getElementById('\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x64\x65\x73\x63');
if(descEl&&!shouldStopRegistration){
descEl.innerText=`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${task.items[nextIdx]?.golf}] \uc900\ube44 (${leftSec.toFixed(1)}\ucd08)`;
}
},400);
await _0x1009(cooldownMs);
clearInterval(countdownTimer);
if(shouldStopRegistration)return;
}
const curItem=task.items[task.currentIndex];
if(!curItem)return;
_0x1002(true);
_0x1004({
title:modeTitle,
desc:`[${task.currentIndex+1}/${task.items.length}] ${curItem.golf} (${curItem.date} ${curItem.time}) \ub4f1\ub85d \uc9c4\ud589 \uc911...`,
current:task.currentIndex+1,
total:task.items.length
});
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x50\x52\x4f\x47\x52\x45\x53\x53',
current:task.currentIndex+1,
total:task.items.length,
golf:curItem.golf,
date:curItem.date,
time:curItem.time
});
task.status='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67';
await new Promise(r=>chrome.storage.local.set({golmarket_task:task},r));
const success=await _0x1022(curItem,task.memo,task.stepPreset||'\x68\x75\x6d\x61\x6e');
if(success){
setTimeout(async()=>{
if(shouldStopRegistration)return;
const checkRes=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x74\x61\x73\x6b'],r));
if(checkRes?.golmarket_task?.status==='\x73\x75\x62\x6d\x69\x74\x74\x69\x6e\x67'){
console.log("[\uace8\ub9c8\ucf13] \x41\x4a\x41\x58 \uc81c\ucd9c \uac10\uc9c0\x3a \ub2e4\uc74c \uac74\uc73c\ub85c \uc774\ub3d9\x2e\x2e\x2e");
if(isTransferTask){
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}else{
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x77\x77\x77\x2e\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x70\x68\x70';
}
}
},3500);
}
}else{
if(isTransferTask){
console.log("[\uace8\ub9c8\ucf13] \ubd80\ud0b9 \ubaa8\ub4dc \uc9c4\uc785\x3a \x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70\ub85c \uc9c1\uc811 \uc774\ub3d9");
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}else{
console.log("[\uace8\ub9c8\ucf13] \uc870\uc778 \ubaa8\ub4dc \uc9c4\uc785\x3a \x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70\ub85c \uc790\ub3d9 \uc774\ub3d9");
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x77\x77\x77\x2e\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x6a\x6f\x69\x6e\x5f\x66\x6f\x72\x6d\x2e\x70\x68\x70';
}
}
}catch(err){
console.error("[\uace8\ub9c8\ucf13 \ud050 \ucc98\ub9ac \uc5d0\ub7ec]\x3a",err);
}
}
function _0x1025(){
try{
const closeEls=Array.from(document.querySelectorAll('\x61, \x62\x75\x74\x74\x6f\x6e, \x73\x70\x61\x6e, \x64\x69\x76')).filter(el=>{
const txt=(el.innerText||'').trim();
return(txt==='\ub2eb\uae30'||txt.includes('\ud31d\uc5c5 \ubcf4\uc774\uc9c0 \uc54a\uae30')||txt==='\x58'||txt==='\u00d7')&&el.offsetHeight>0;
});
for(const el of closeEls){
const popupParent=el.closest('[\x69\x64*="\x70\x6f\x70"], [\x63\x6c\x61\x73\x73*="\x70\x6f\x70"], [\x69\x64*="\x6c\x61\x79\x65\x72"], [\x63\x6c\x61\x73\x73*="\x6c\x61\x79\x65\x72"], [\x69\x64*="\x6d\x6f\x64\x61\x6c"], [\x63\x6c\x61\x73\x73*="\x6d\x6f\x64\x61\x6c"]');
if(popupParent){
el.click();
}
}
}catch(e){}
}
function _0x1026(){
const aByHref=document.querySelector('\x61[\x68\x72\x65\x66*="\x74\x6d\x5f\x6d\x62\x5f\x69\x64"]');
if(aByHref)return aByHref;
const allLinks=Array.from(document.querySelectorAll('\x61'));
const exactA=allLinks.find(a=>(a.innerText||'').trim()==='\ub0b4\uac00\uc4f4\uae00');
if(exactA)return exactA;
const incA=allLinks.find(a=>(a.innerText||'').trim().includes('\ub0b4\uac00\uc4f4\uae00'));
if(incA)return incA;
const allBtns=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x62\x75\x74\x74\x6f\x6e"]'));
const btn=allBtns.find(b=>(b.innerText||b.value||'').trim().includes('\ub0b4\uac00\uc4f4\uae00'));
if(btn)return btn;
const allSpans=Array.from(document.querySelectorAll('\x73\x70\x61\x6e, \x73\x74\x72\x6f\x6e\x67, \x62, \x66\x6f\x6e\x74'));
const span=allSpans.find(s=>(s.innerText||'').trim()==='\ub0b4\uac00\uc4f4\uae00');
if(span){
return span.closest('\x61')||span.closest('\x62\x75\x74\x74\x6f\x6e')||span;
}
const allDivs=Array.from(document.querySelectorAll('\x64\x69\x76, \x6c\x69'));
const divWithClick=allDivs.find(d=>{
const t=(d.innerText||'').trim();
return t==='\ub0b4\uac00\uc4f4\uae00'&&(d.getAttribute('\x6f\x6e\x63\x6c\x69\x63\x6b')||d.style.cursor==='\x70\x6f\x69\x6e\x74\x65\x72');
});
if(divWithClick)return divWithClick;
return null;
}
function _0x1027(row,btnName){
if(!row)return null;
let sibling=row.nextElementSibling;
for(let s=0;s<3&&sibling;s++){
if(sibling.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]')&&s>0)break;
const actionEl=Array.from(sibling.querySelectorAll('\x61, \x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x62\x75\x74\x74\x6f\x6e"]')).find(el=>{
const t=(el.innerText||el.value||'').trim();
return t===btnName||t.includes(btnName);
});
if(actionEl)return actionEl;
const otherEl=Array.from(sibling.querySelectorAll('\x73\x70\x61\x6e, \x73\x74\x72\x6f\x6e\x67, \x62')).find(el=>{
const t=(el.innerText||'').trim();
return t===btnName||t.includes(btnName);
});
if(otherEl){
return otherEl.closest('\x61')||otherEl.closest('\x62\x75\x74\x74\x6f\x6e')||otherEl;
}
sibling=sibling.nextElementSibling;
}
const inRow=Array.from(row.querySelectorAll('\x61, \x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x62\x75\x74\x74\x6f\x6e"]')).find(el=>{
const t=(el.innerText||el.value||'').trim();
return t===btnName||t.includes(btnName);
});
if(inRow)return inRow;
const allDoc=Array.from(document.querySelectorAll('\x61, \x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x62\x75\x74\x74\x6f\x6e"]')).filter(el=>{
const t=(el.innerText||el.value||'').trim();
return(t===btnName||t.includes(btnName))&&el.offsetHeight>0;
});
if(allDoc.length>0)return allDoc[0];
return null;
}
function _0x1028(row,targetPost){
if(!row||!targetPost)return false;
const rowText=row.innerText||'';
const targetGolf=(targetPost.golf||'').replace(/[\s()]|cc|골프클럽|컨트리클럽/gi,'');
const rawGolf=(targetPost.rawGolf||'').replace(/[\s()]|cc|골프클럽|컨트리클럽/gi,'');
const cleanRowText=rowText.replace(/[\s()]|cc|골프클럽|컨트리클럽/gi,'');
const __tfam=_0x101b(targetPost.golf)?targetPost.golf:targetPost.rawGolf;
if(_0x101c(__tfam,rowText))return false;
const __famMatched=Boolean(_0x101b(__tfam))&&_0x101b(__tfam)===_0x101b(rowText);
const golfMatched=__famMatched||(targetGolf&&cleanRowText.includes(targetGolf))||
(rawGolf&&cleanRowText.includes(rawGolf));
if(!golfMatched)return false;
if(targetPost.date){
const mMatch=targetPost.date.match(/(\d{1,2})[.\/\-](\d{1,2})/);
if(mMatch){
const mm=mMatch[1].padStart(2,'\x30');
const dd=mMatch[2].padStart(2,'\x30');
const singleM=String(parseInt(mMatch[1],10));
const singleD=String(parseInt(mMatch[2],10));
const datePatterns=[
`${mm}/${dd}`,`${singleM}/${singleD}`,`${singleM}/${dd}`,`${mm}/${singleD}`,
`${mm}-${dd}`,`${singleM}-${singleD}`,
`${mm}.${dd}`,`${singleM}.${singleD}`
];
const hasDate=datePatterns.some(p=>rowText.includes(p));
if(!hasDate)return false;
}
}
if(targetPost.time){
const digits=targetPost.time.replace(/\D/g,'');
if(digits.length>=3){
let hh='';
let mi='';
if(digits.length===4){
hh=digits.substring(0,2);
mi=digits.substring(2,4);
}else if(digits.length===3){
hh=digits.substring(0,1).padStart(2,'\x30');
mi=digits.substring(1,3);
}
const colonTime=`${hh}:${mi}`;
const bareTime=`${hh}${mi}`;
const singleHColonTime=`${parseInt(hh,10)}:${mi}`;
const hasTime=rowText.includes(colonTime)||
rowText.includes(bareTime)||
rowText.includes(singleHColonTime);
if(!hasTime)return false;
}
}
return true;
}
function _0x1029(targetPost){
const allRows=Array.from(document.querySelectorAll('\x74\x61\x62\x6c\x65 \x74\x72'));
const matched=[];
for(const row of allRows){
if(row.offsetHeight===0)continue;
if(row.querySelector('\x74\x68'))continue;
const hasCheckbox=Boolean(row.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]'));
if(!hasCheckbox)continue;
const rowText=row.innerText||'';
if(rowText.includes('\uc870\uc778\uc77c\uc790')||rowText.includes('\ub4f1\ub85d\uc77c'))continue;
if(_0x1028(row,targetPost)){
matched.push(row);
}
}
return matched;
}
async function _0x102a(targetPost){
const allInputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74\x3a\x6e\x6f\x74([\x74\x79\x70\x65])'));
let formattedDate='';
if(targetPost.date){
formattedDate=_0x1011(targetPost.date);
}
const dateInput=allInputs.find(inp=>{
const name=(inp.name||'').toLowerCase();
const id=(inp.id||'').toLowerCase();
const cls=(inp.className||'').toLowerCase();
const ph=(inp.placeholder||'').toLowerCase();
return name.includes('\x64\x61\x74\x65')||id.includes('\x64\x61\x74\x65')||cls.includes('\x64\x61\x74\x65')||
cls.includes('\x68\x61\x73\x64\x61\x74\x65\x70\x69\x63\x6b\x65\x72')||ph.includes('\ub0a0\uc9dc')||ph.includes('\uc77c\uc790');
});
if(dateInput&&formattedDate){
dateInput.value=formattedDate;
dateInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
dateInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
const dp=document.getElementById('\x75\x69-\x64\x61\x74\x65\x70\x69\x63\x6b\x65\x72-\x64\x69\x76');
if(dp)dp.style.display='\x6e\x6f\x6e\x65';
}
const targetGolf=targetPost.golf||targetPost.rawGolf||'';
const cleanGolf=targetGolf.replace(/[\s\(\)CC|cc|Cc|골프클럽|컨트리클럽]/g,'');
const selects=Array.from(document.querySelectorAll('\x73\x65\x6c\x65\x63\x74')).filter(s=>s.offsetHeight>0);
let selectMatched=false;
for(const sel of selects){
const opts=Array.from(sel.options);
const matchedOpt=opts.find(opt=>{
const optText=(opt.text||'').replace(/[\s\(\)CC|cc|Cc|골프클럽|컨트리클럽]/g,'');
return optText&&(optText.includes(cleanGolf)||cleanGolf.includes(optText));
});
if(matchedOpt){
sel.value=matchedOpt.value;
sel.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
selectMatched=true;
break;
}
}
if(!selectMatched){
const golfInput=allInputs.find(inp=>{
if(inp===dateInput)return false;
const name=(inp.name||'').toLowerCase();
const id=(inp.id||'').toLowerCase();
const ph=(inp.placeholder||'').toLowerCase();
return name.includes('\x67\x6f\x6c\x66')||name.includes('\x67\x66')||name.includes('\x73\x74\x78')||
id.includes('\x67\x6f\x6c\x66')||id.includes('\x67\x66')||ph.includes('\uace8\ud504\uc7a5')||ph.includes('\uad6c\uc7a5');
});
if(golfInput){
golfInput.value=cleanGolf;
golfInput.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
golfInput.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
}
const searchBtn=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"], \x61, \x73\x70\x61\x6e')).find(el=>{
const t=(el.innerText||el.value||'').trim();
return(t==='\uac80\uc0c9\ud558\uae30'||(t.includes('\uac80\uc0c9')&&!t.includes('\ucd08\uae30\ud654')))&&el.offsetHeight>0;
});
if(searchBtn){
searchBtn.click();
return true;
}
return false;
}
async function _0x102b(row,actionMode){
const isSoldOut=(actionMode==='\x73\x6f\x6c\x64\x6f\x75\x74');
const targetBtnName=isSoldOut?'\uc644\ub8cc\ucc98\ub9ac':'\uc0ad\uc81c';
let actionBtn=_0x1027(row,targetBtnName);
if(!actionBtn){
console.log(`[\uace8\ub9c8\ucf13] \ud589 \uc0c1\uc138 \ud3bc\uce58\uae30 \uc2dc\ub3c4 (\ub300\uc0c1: ${targetBtnName})`);
const clickable=row.querySelector('\x74\x64\x3a\x6e\x74\x68-\x63\x68\x69\x6c\x64(\x32), \x74\x64\x3a\x6e\x74\x68-\x63\x68\x69\x6c\x64(\x34), \x61')||row;
clickable.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',{bubbles:true,cancelable:true}));
clickable.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',{bubbles:true,cancelable:true}));
clickable.click();
await _0x1009(600);
actionBtn=_0x1027(row,targetBtnName);
}
if(!actionBtn&&isSoldOut){
actionBtn=_0x1027(row,'\uc644\ub8cc');
}
if(!actionBtn){
console.warn(`[\uace8\ub9c8\ucf13] '${targetBtnName}' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
return false;
}
console.log(`[\uace8\ub9c8\ucf13] '${targetBtnName}' \ubc84\ud2bc \ud074\ub9ad \uc2e4\ud589!`,actionBtn);
const hrefAttr=actionBtn.getAttribute('\x68\x72\x65\x66')||'';
if(hrefAttr.toLowerCase().startsWith('\x6a\x61\x76\x61\x73\x63\x72\x69\x70\x74\x3a')){
const jsCode=hrefAttr.replace(/^javascript:/i,'').trim();
console.log("[\uace8\ub9c8\ucf13] \x6a\x61\x76\x61\x73\x63\x72\x69\x70\x74\x3a \x68\x72\x65\x66 \ucf54\ub4dc \uc2e4\ud589 \uc694\uccad\x3a",jsCode);
window.postMessage({type:'\x5f\x5f\x45\x58\x45\x43\x5f\x4d\x41\x49\x4e\x5f\x53\x43\x52\x49\x50\x54\x5f\x5f',code:jsCode},'*');
}
actionBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',{bubbles:true,cancelable:true}));
actionBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',{bubbles:true,cancelable:true}));
actionBtn.click();
await _0x1009(1200);
_0x1025();
return true;
}
function _0x102c(resultObj){
try{
console.log("[\uace8\ub9c8\ucf13] \uacb0\uacfc \ube0c\ub85c\ub4dc\uce90\uc2a4\ud2b8 \uc804\uc1a1\x3a",resultObj);
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x50\x4f\x53\x54\x5f\x44\x45\x4c\x45\x54\x45\x5f\x52\x45\x53\x55\x4c\x54',
result:resultObj
});
}catch(e){}
}
async function _0x102d(targetPost,initialDeletedCount=0,currentStep=''){
if(!targetPost){
const errObj={platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',success:false,message:'\uc0ad\uc81c\ud560 \ud2f0\ud0c0\uc784 \uc815\ubcf4\uac00 \uc5c6\uc2b5\ub2c8\ub2e4\x2e'};
_0x102c(errObj);
return errObj;
}
const golfName=targetPost.golf||'';
const rawGolfName=targetPost.rawGolf||golfName;
const targetDate=targetPost.date||'';
const targetTime=targetPost.time||'';
const actionMode=targetPost.mode||'\x64\x65\x6c\x65\x74\x65';
const isSoldOut=(actionMode==='\x73\x6f\x6c\x64\x6f\x75\x74');
const actionLabel=isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c';
console.log(`[\uace8\ub9c8\ucf13 ${actionLabel}] \uc2dc\uc791: \uad6c\uc7a5=${golfName}(${rawGolfName}), \ub0a0\uc9dc=${targetDate}, \uc2dc\uac04=${targetTime}, \ubaa8\ub4dc=${actionMode}, \ub2e8\uacc4=${currentStep}`);
_0x1002(true);
shouldStopRegistration=false;
window.shouldStopRegistration=false;
_0x1004({
title:`\uace8\ub9c8\ucf13 \uae00 ${actionLabel}`,
desc:`[${golfName} ${targetDate} ${targetTime}] \ub0b4\uac00\uc4f4\uae00 \ud655\uc778 \uc911...`,
current:1,
total:1
});
try{
const currentUrl=window.location.href.toLowerCase();
if(!currentUrl.includes('\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x70\x68\x70')){
_0x1004({desc:'\uace8\ud504\uc7a5 \uc870\uc778 \ubaa9\ub85d(\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x70\x68\x70)\uc73c\ub85c \uc774\ub3d9 \uc911\x2e\x2e\x2e'});
sessionStorage.setItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f',JSON.stringify({
targetPost,
deletedCount:initialDeletedCount,
step:'\x6e\x61\x76\x69\x67\x61\x74\x69\x6e\x67\x5f\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74',
timestamp:Date.now()
}));
window.location.href='\x68\x74\x74\x70\x73\x3a\x2f\x2f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x2e\x63\x6f\x2e\x6b\x72\x2f\x6a\x6f\x69\x6e\x5f\x6c\x69\x73\x74\x2e\x70\x68\x70';
return{success:true,pendingNavigation:true};
}
_0x1025();
const hasMyIdInUrl=window.location.search.includes('\x74\x6d\x5f\x6d\x62\x5f\x69\x64=');
if(!hasMyIdInUrl){
const myPostBtn=_0x1026();
if(myPostBtn){
sessionStorage.setItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f',JSON.stringify({
targetPost,
deletedCount:initialDeletedCount,
step:'\x6d\x79\x5f\x70\x6f\x73\x74\x73\x5f\x6e\x61\x76\x69\x67\x61\x74\x65\x64',
timestamp:Date.now()
}));
const link=myPostBtn.closest('\x61')||(myPostBtn.tagName==='\x41'?myPostBtn:null);
if(link&&link.href&&!link.href.toLowerCase().startsWith('\x6a\x61\x76\x61\x73\x63\x72\x69\x70\x74\x3a')){
console.log("[\uace8\ub9c8\ucf13 \ub9c8\uac10\x2f\uc0ad\uc81c] '\ub0b4\uac00\uc4f4\uae00' \x55\x52\x4c\ub85c \uc9c1\uc811 \uc774\ub3d9\x3a",link.href);
_0x1004({desc:"'\ub0b4\uac00\uc4f4\uae00' \ubaa9\ub85d\uc73c\ub85c \uc774\ub3d9 \uc911\x2e\x2e\x2e"});
window.location.href=link.href;
return{success:true,pendingNavigation:true};
}
console.log("[\uace8\ub9c8\ucf13 \ub9c8\uac10\x2f\uc0ad\uc81c] '\ub0b4\uac00\uc4f4\uae00' \uc694\uc18c \ud074\ub9ad \uc2e4\ud589\x3a",myPostBtn);
_0x1004({desc:"'\ub0b4\uac00\uc4f4\uae00' \ubaa9\ub85d\uc73c\ub85c \uc804\ud658 \uc911\x2e\x2e\x2e"});
myPostBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',{bubbles:true}));
myPostBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',{bubbles:true}));
myPostBtn.click();
return{success:true,pendingNavigation:true};
}else{
const isLoggedOut=Array.from(document.querySelectorAll('\x61')).some(a=>(a.innerText||'').trim()==='\ub85c\uadf8\uc778');
const errMsg=isLoggedOut
?'\uace8\ub9c8\ucf13 \ub85c\uadf8\uc778\uc774 \ud544\uc694\ud569\ub2c8\ub2e4\x2e \uba3c\uc800 \ub85c\uadf8\uc778\ud574\uc8fc\uc138\uc694\x2e'
:'\uace8\ub9c8\ucf13 [\ub0b4\uac00\uc4f4\uae00] \ubc84\ud2bc\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4\x2e';
console.warn(errMsg);
_0x1004({desc:errMsg,isStopped:true});
const errObj={platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',success:false,message:errMsg};
_0x102c(errObj);
return errObj;
}
}
await _0x1009(400);
_0x1025();
let matchingRows=_0x1029(targetPost);
console.log(`[\uace8\ub9c8\ucf13 ${actionLabel}] 1\ucc28 \ub0b4\uac00\uc4f4\uae00 \ud14c\uc774\ube14 \ud0d0\uc0c9 \uacb0\uacfc: ${matchingRows.length}\uac74 \uc77c\uce58`);
if(matchingRows.length===0&&currentStep!=='\x73\x65\x61\x72\x63\x68\x5f\x73\x75\x62\x6d\x69\x74\x74\x65\x64'){
_0x1004({desc:`[${golfName} ${targetDate}] \ub0b4\uac00\uc4f4\uae00 \uac80\uc0c9 \ud544\ud130 \uc801\uc6a9 \uc911...`});
const appliedFilter=await _0x102a(targetPost);
if(appliedFilter){
console.log("[\uace8\ub9c8\ucf13 \ub9c8\uac10\x2f\uc0ad\uc81c] \uac80\uc0c9 \ud544\ud130 \uc801\uc6a9 \ubc0f '\uac80\uc0c9\ud558\uae30' \ud074\ub9ad \uc644\ub8cc");
_0x1004({desc:'\uac80\uc0c9 \uacb0\uacfc \ub85c\ub529 \ub300\uae30 \uc911\x2e\x2e\x2e'});
sessionStorage.setItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f',JSON.stringify({
targetPost,
deletedCount:initialDeletedCount,
step:'\x73\x65\x61\x72\x63\x68\x5f\x73\x75\x62\x6d\x69\x74\x74\x65\x64',
timestamp:Date.now()
}));
await _0x1009(1500);
_0x1025();
matchingRows=_0x1029(targetPost);
console.log(`[\uace8\ub9c8\ucf13 ${actionLabel}] \uac80\uc0c9 \ud6c4 2\ucc28 \ud14c\uc774\ube14 \ud0d0\uc0c9 \uacb0\uacfc: ${matchingRows.length}\uac74 \uc77c\uce58`);
}
}
if(matchingRows.length===0){
sessionStorage.removeItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f');
const msg=`[${golfName} ${targetDate} ${targetTime}] \ub0b4\uac00\uc4f4\uae00\uc5d0\uc11c \uc77c\uce58\ud558\ub294 \ud2f0\ud0c0\uc784\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`;
console.warn(msg);
_0x1004({desc:msg,isStopped:true});
setTimeout(_0x1005,2500);
const resultObj={
platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',
success:initialDeletedCount>0,
count:initialDeletedCount,
message:initialDeletedCount>0?`\uace8\ub9c8\ucf13 \uc911\ubcf5 \uae00 ${initialDeletedCount}\uac74 ${actionLabel} \uc644\ub8cc`:msg
};
_0x102c(resultObj);
return resultObj;
}
let deletedThisTurn=0;
for(let i=0;i<matchingRows.length;i++){
if(shouldStopRegistration)break;
const row=matchingRows[i];
_0x1004({
desc:`[${i+1}/${matchingRows.length}] ${golfName} ${targetTime} \uae00 ${actionLabel} \ucc98\ub9ac \uc911...`
});
sessionStorage.setItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f',JSON.stringify({
targetPost,
deletedCount:initialDeletedCount+deletedThisTurn+1,
timestamp:Date.now()
}));
const success=await _0x102b(row,actionMode);
if(success){
deletedThisTurn++;
console.log(`[\uace8\ub9c8\ucf13 ${actionLabel}] ${i+1}\ubc88\uc9f8 \ud589 \ucc98\ub9ac \uc131\uacf5!`);
await _0x1009(1000);
}
}
const totalDeleted=initialDeletedCount+deletedThisTurn;
sessionStorage.removeItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f');
_0x1002(false);
const successMsg=`\ud83c\udf89 \uace8\ub9c8\ucf13 [${golfName} ${targetDate} ${targetTime}] \uae00 ${totalDeleted}\uac74 ${actionLabel} \uc644\ub8cc!`;
console.log(successMsg);
_0x1004({
desc:successMsg,
isCompleted:true,
total:totalDeleted,
current:totalDeleted
});
const resultObj={
platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',
success:totalDeleted>0,
count:totalDeleted,
message:`\uace8\ub9c8\ucf13 \uae00 ${totalDeleted}\uac74 ${actionLabel} \uc644\ub8cc`
};
_0x102c(resultObj);
return resultObj;
}catch(err){
console.error(`[\uace8\ub9c8\ucf13 ${actionLabel} \uc5d0\ub7ec]:`,err);
sessionStorage.removeItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f');
_0x1002(false);
_0x1004({desc:`\u274c \uc5d0\ub7ec: ${err.message}`,isStopped:true});
setTimeout(_0x1005,3000);
const errObj={
platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',
success:false,
message:err.message||'\uace8\ub9c8\ucf13 \ucc98\ub9ac \uc911 \uc5d0\ub7ec'
};
_0x102c(errObj);
return errObj;
}
}
chrome.runtime.onMessage.addListener((request,sender,sendResponse)=>{
if(request.isAdmin!==undefined){
isDebugAdmin=!!request.isAdmin;
if(!isDebugAdmin){
try{console.clear();}catch(e){}
}
}
if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'){
shouldStopRegistration=false;
_0x1002(true);
const isTransferMode=Boolean(request.isTransferMode||request.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'||(request.items&&request.items.some(it=>it.roomType==='\uc591\ub3c4')));
_0x1004({
title:isTransferMode?'\ud83d\udcc5 \uace8\ub9c8\ucf13 \ubd80\ud0b9(\uc591\ub3c4) \ub4f1\ub85d \uc9c4\ud589 \uc911':'\ud83d\uded2 \uace8\ub9c8\ucf13 \uc870\uc778 \ub4f1\ub85d \uc9c4\ud589 \uc911',
desc:`[1/${request.items.length}] ${request.items[0]?.golf} \ub4f1\ub85d \uc900\ube44 \uc911...`,
current:1,
total:request.items.length
});
const task={
isRunning:true,
platform:'\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74',
mode:isTransferMode?'\x74\x72\x61\x6e\x73\x66\x65\x72':'\x6a\x6f\x69\x6e',
isTransferMode:isTransferMode,
items:request.items,
currentIndex:0,
totalCount:request.items.length,
memo:request.memo,
delayPreset:request.delayPreset||'\x73\x61\x66\x65',
stepPreset:request.stepPreset||'\x68\x75\x6d\x61\x6e',
status:'\x70\x65\x6e\x64\x69\x6e\x67',
startedAt:Date.now()
};
chrome.storage.local.set({
golmarket_task:task,
golmarket_isRegistrationRunning:true
},()=>{
sendResponse({status:'\x73\x74\x61\x72\x74\x65\x64'});
_0x1024();
});
return true;
}else if(request.action==='\x53\x54\x4f\x50\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'||request.action==='\x53\x54\x4f\x50\x5f\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'){
shouldStopRegistration=true;
_0x1002(false);
_0x1005();
chrome.storage.local.set({
golmarket_task:null,
golmarket_isRegistrationRunning:false
},()=>{
sendResponse({status:'\x73\x74\x6f\x70\x70\x65\x64'});
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44'});
});
return true;
}else if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x4d\x41\x52\x4b\x45\x54\x5f\x50\x4f\x53\x54\x5f\x44\x45\x4c\x45\x54\x45'){
_0x102d(request.targetPost).then(result=>{
sendResponse(result);
}).catch(err=>{
console.error("[\uace8\ub9c8\ucf13 \ub9c8\uac10\x2f\uc0ad\uc81c \uc5d0\ub7ec]\x3a",err);
sendResponse({success:false,message:err.message||'\uace8\ub9c8\ucf13 \uc0ad\uc81c \ucc98\ub9ac \uc911 \uc5d0\ub7ec\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4\x2e'});
});
return true;
}else if(request.action==='\x43\x48\x45\x43\x4b\x5f\x53\x54\x41\x54\x55\x53'){
sendResponse({isRunning:isRegistrationRunning});
return true;
}
});
function _0x102e(){
try{
const pendingJson=sessionStorage.getItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f');
if(pendingJson){
const pending=JSON.parse(pendingJson);
const age=Date.now()-(pending.timestamp||0);
if(age<30000&&pending.targetPost){
console.log("[\uace8\ub9c8\ucf13 \ub9c8\uac10\x2f\uc0ad\uc81c] \ud398\uc774\uc9c0 \uc774\ub3d9\x2f\uc0c8\ub85c\uace0\uce68 \ud6c4 \ub300\uae30 \uc911\uc778 \uc0ad\uc81c \uc791\uc5c5 \uc7ac\uac1c\x3a",pending);
setTimeout(()=>{
_0x102d(pending.targetPost,pending.deletedCount||0,pending.step||'');
},600);
return;
}else{
sessionStorage.removeItem('\x5f\x5f\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74\x5f\x70\x65\x6e\x64\x69\x6e\x67\x5f\x64\x65\x6c\x65\x74\x65\x5f\x5f');
}
}
}catch(e){}
setTimeout(_0x1024,400);
}
if(document.readyState==='\x6c\x6f\x61\x64\x69\x6e\x67'){
document.addEventListener('\x44\x4f\x4d\x43\x6f\x6e\x74\x65\x6e\x74\x4c\x6f\x61\x64\x65\x64',_0x102e);
}else{
_0x102e();
}
(function(){
try{
const SITE='\x67\x6f\x6c\x6d\x61\x72\x6b\x65\x74';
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
