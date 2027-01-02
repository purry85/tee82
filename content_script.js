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
function _0x1002(data){
if(!data)return false;
if(data.v2_isAdmin===true||data.v2_isAdmin==='\x74\x72\x75\x65'||data.isAdmin===true||data.isAdmin==='\x74\x72\x75\x65')return true;
var u=data.v2_auth_user||data.user;
if(u){
if(typeof u==='\x73\x74\x72\x69\x6e\x67'){
try{u=JSON.parse(u);}catch(e){}
}
if(u.isAdmin===true||u.isAdmin==='\x74\x72\x75\x65')return true;
var id=String(u.id||'').trim().toLowerCase();
var name=String(u.name||'').trim().toLowerCase();
var features=String(u.features||'').trim().toLowerCase();
if(id==='\x61\x64\x6d\x69\x6e'||id==='\x61\x64\x6d\x69\x6e\x69\x73\x74\x72\x61\x74\x6f\x72'||id.includes('\x61\x64\x6d\x69\x6e')||id.includes('\x6d\x61\x73\x74\x65\x72')||id==='\x79\x65\x62\x62\x61'||id==='\x70\x75\x72\x72\x79'||id==='\x70\x75\x72\x72\x79\x38\x35')return true;
if(name==='\uad00\ub9ac\uc790'||name==='\ucd5c\uace0\uad00\ub9ac\uc790'||name.includes('\uad00\ub9ac\uc790'))return true;
if(features.includes('\uad00\ub9ac\uc790')||features.includes('\x61\x64\x6d\x69\x6e')||features.includes('\x6d\x61\x73\x74\x65\x72')||features.includes('\uc804\uccb4')||features.includes('\x61\x6c\x6c'))return true;
}
return false;
}
window.setDebugAdmin=function(enable){
var val=(enable!==false);
isDebugAdmin=val;
window.__golftee82_isDebugAdmin=val;
try{chrome.storage.local.set({v2_isAdmin:val});}catch(e){}
_rawLog.call(console,"%\x63[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \uad00\ub9ac\uc790 \ub514\ubc84\uadf8 \ubaa8\ub4dc\x3a "+(val?'\x4f\x4e (\x46\x31\x32 \ucf58\uc194 \ub85c\uadf8 \ud65c\uc131\ud654)':'\x4f\x46\x46'),"\x63\x6f\x6c\x6f\x72\x3a \x23\x30\x30\x65\x36\x37\x36; \x66\x6f\x6e\x74-\x77\x65\x69\x67\x68\x74\x3a \x62\x6f\x6c\x64;");
};
try{
chrome.storage.local.get(['\x76\x32\x5f\x69\x73\x41\x64\x6d\x69\x6e','\x76\x32\x5f\x61\x75\x74\x68\x5f\x75\x73\x65\x72'],function(res){
if(_0x1002(res)){
isDebugAdmin=true;
window.__golftee82_isDebugAdmin=true;
_rawLog.call(console,"%\x63[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \ud83d\udee1\ufe0f \uad00\ub9ac\uc790 \ub514\ubc84\uadf8 \ubaa8\ub4dc \ud65c\uc131\ud654\ub428 (\x46\x31\x32 \ucf58\uc194 \ub85c\uadf8 \uc815\uc0c1 \ucd9c\ub825)","\x63\x6f\x6c\x6f\x72\x3a \x23\x30\x30\x65\x36\x37\x36; \x66\x6f\x6e\x74-\x73\x69\x7a\x65\x3a \x31\x33\x70\x78; \x66\x6f\x6e\x74-\x77\x65\x69\x67\x68\x74\x3a \x62\x6f\x6c\x64; \x62\x61\x63\x6b\x67\x72\x6f\x75\x6e\x64\x3a \x23\x31\x61\x31\x61\x32\x65; \x70\x61\x64\x64\x69\x6e\x67\x3a \x34\x70\x78 \x38\x70\x78; \x62\x6f\x72\x64\x65\x72-\x72\x61\x64\x69\x75\x73\x3a \x34\x70\x78;");
}
});
if(chrome.storage&&chrome.storage.onChanged&&!window.__golftee82_storage_listener_added){
window.__golftee82_storage_listener_added=true;
chrome.storage.onChanged.addListener(function(changes,areaName){
if(areaName==='\x6c\x6f\x63\x61\x6c'){
if(changes.golfmon_stop_requested_at!==undefined||(changes.golfmon_isRegistrationRunning&&changes.golfmon_isRegistrationRunning.newValue===false)){
if(typeof _0x1004==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
_0x1004();
}else{
shouldStopRegistration=true;
window.shouldStopRegistration=true;
isRegistrationRunning=false;
_priceUpdateRunning=false;
isPostReplacementRunning=false;
isDateResetRunning=false;
_0x100f(true);
}
}
var checkObj={};
if(changes.v2_isAdmin!==undefined)checkObj.v2_isAdmin=changes.v2_isAdmin.newValue;
if(changes.v2_auth_user!==undefined)checkObj.v2_auth_user=changes.v2_auth_user.newValue;
if(_0x1002(checkObj)){
isDebugAdmin=true;
window.__golftee82_isDebugAdmin=true;
_rawLog.call(console,"%\x63[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \ud83d\udee1\ufe0f \uad00\ub9ac\uc790 \ub514\ubc84\uadf8 \ubaa8\ub4dc \ud65c\uc131\ud654\ub428 (\x46\x31\x32 \ucf58\uc194 \ub85c\uadf8 \uc815\uc0c1 \ucd9c\ub825)","\x63\x6f\x6c\x6f\x72\x3a \x23\x30\x30\x65\x36\x37\x36; \x66\x6f\x6e\x74-\x73\x69\x7a\x65\x3a \x31\x33\x70\x78; \x66\x6f\x6e\x74-\x77\x65\x69\x67\x68\x74\x3a \x62\x6f\x6c\x64; \x62\x61\x63\x6b\x67\x72\x6f\x75\x6e\x64\x3a \x23\x31\x61\x31\x61\x32\x65; \x70\x61\x64\x64\x69\x6e\x67\x3a \x34\x70\x78 \x38\x70\x78; \x62\x6f\x72\x64\x65\x72-\x72\x61\x64\x69\x75\x73\x3a \x34\x70\x78;");
}
}
});
}
}catch(e){}
function _0x1003(level,args){
try{
if(!(window.__golftee82_isDebugAdmin||isDebugAdmin))return;
var parts=[];
for(var i=0;i<args.length;i++){
var a=args[i];
if(typeof a==='\x73\x74\x72\x69\x6e\x67')parts.push(a.indexOf('%\x63')===0?a.replace(/%c/g,''):a);
else if(a&&typeof a==='\x6f\x62\x6a\x65\x63\x74'&&!(a instanceof Element)){try{parts.push(JSON.stringify(a).slice(0,300));}catch(e){parts.push(String(a));}}
else if(typeof a!=='\x73\x74\x72\x69\x6e\x67'||a.indexOf('\x63\x6f\x6c\x6f\x72\x3a')===-1)parts.push(String(a));
}
var line=new Date().toTimeString().slice(0,8)+' '+level+' '+parts.join(' ').slice(0,500);
var buf=[];
try{buf=JSON.parse(sessionStorage.getItem('\x5f\x5f\x74\x38\x32\x5f\x6c\x6f\x67')||'[]');}catch(e){buf=[];}
buf.push(line);
if(buf.length>400)buf=buf.slice(buf.length-400);
sessionStorage.setItem('\x5f\x5f\x74\x38\x32\x5f\x6c\x6f\x67',JSON.stringify(buf));
}catch(e){}
}
if(!window.__golftee82_console_wrapped){
window.__golftee82_console_wrapped=true;
var wrappedLog=function(){
if(_teeInLog)return;
_teeInLog=true;
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawLog.apply(console,arguments);
_0x1003('\x49',arguments);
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
try{if(typeof arguments[0]==='\x73\x74\x72\x69\x6e\x67')window.__t82LastWarn=arguments[0];}catch(e){}
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawWarn.apply(console,arguments);
_0x1003('\x57',arguments);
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
try{if(typeof arguments[0]==='\x73\x74\x72\x69\x6e\x67')window.__t82LastWarn=arguments[0];}catch(e){}
try{
if(window.__golftee82_isDebugAdmin||isDebugAdmin){
_rawError.apply(console,arguments);
_0x1003('\x45',arguments);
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
if(isDebugAdmin||window.__golftee82_isDebugAdmin)return;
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
if(isDebugAdmin||window.__golftee82_isDebugAdmin)return;
var t=e.target;
if(t&&(t.tagName==='\x49\x4e\x50\x55\x54'||t.tagName==='\x54\x45\x58\x54\x41\x52\x45\x41'))return;
e.preventDefault();
return false;
},true);
var isRegistrationRunning=false;
var shouldStopRegistration=false;
window.shouldStopRegistration=false;
function _0x1004(){
shouldStopRegistration=true;
window.shouldStopRegistration=true;
isRegistrationRunning=false;
_priceUpdateRunning=false;
isPostReplacementRunning=false;
isDateResetRunning=false;
isSelectedResetRunning=false;
try{
_0x100f(true);
}catch(e){}
try{
chrome.storage.local.set({
golfmon_stop_requested_at:Date.now(),
isRegistrationRunning:false,
active_batch_task:null
});
}catch(e){}
try{
console.log("[\uace8\ud504\ubaac] \ub4f1\ub85d\x2f\uc218\uc815\x2f\ub9ac\uc14b \uc989\uc2dc \uc911\ub2e8 \uc2e4\ud589!");
}catch(e){}
}
let _golfmonSessionExpiredNotified=false;
function _0x1005(){
const curUrl=window.location.href||'';
if(curUrl.includes('\x2f\x6d\x65\x6d\x62\x65\x72\x2f\x6c\x6f\x67\x69\x6e')||curUrl.includes('\x2f\x6c\x6f\x67\x69\x6e')||curUrl.includes('\x2f\x61\x75\x74\x68\x2f\x6c\x6f\x67\x69\x6e')||curUrl.includes('\x2f\x6d\x65\x6d\x62\x65\x72\x2f\x63\x65\x72\x74')){
return true;
}
const bodyTxt=document.body?(document.body.innerText||'').replace(/\s+/g,''):'';
if(bodyTxt.includes('\ub85c\uadf8\uc778\uc774\ud544\uc694\ud55c\uc11c\ube44\uc2a4')||bodyTxt.includes('\ub85c\uadf8\uc778\ud6c4\uc774\uc6a9')||bodyTxt.includes('\ud68c\uc6d0\ub85c\uadf8\uc778')||bodyTxt.includes('\ub85c\uadf8\uc778\uc744\ud574\uc8fc\uc138\uc694')){
return true;
}
const dialogs=document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67, \x2e\x71-\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e, [\x72\x6f\x6c\x65="\x61\x6c\x65\x72\x74\x64\x69\x61\x6c\x6f\x67"], \x2e\x71-\x62\x61\x6e\x6e\x65\x72');
for(const d of dialogs){
const dTxt=(d.textContent||'').replace(/\s+/g,'');
if(dTxt.includes('\ub85c\uadf8\uc778\uc774\ud544\uc694')||dTxt.includes('\uc138\uc158\uc774\ub9cc\ub8cc')||dTxt.includes('\ub85c\uadf8\uc778\ud6c4')||dTxt.includes('\uad8c\ud55c\uc774\uc5c6\uc2b5\ub2c8\ub2e4')){
return true;
}
}
const hasLoginInput=Boolean(document.querySelector('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x75\x73\x65\x72\x5f\x69\x64"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x75\x73\x65\x72\x49\x64"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x70\x61\x73\x73\x77\x6f\x72\x64"]'));
if(hasLoginInput&&!bodyTxt.includes('\ub85c\uadf8\uc544\uc6c3')&&!bodyTxt.includes('\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed')&&!bodyTxt.includes('\ubd80\ud0b9\ud504\ub77c\uc790')){
return true;
}
return false;
}
function _0x1006(reason='\uace8\ud504\ubaac \ub85c\uadf8\uc778\uc774 \ub9cc\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e'){
if(_golfmonSessionExpiredNotified)return;
_golfmonSessionExpiredNotified=true;
console.warn('[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \uace8\ud504\ubaac \uc138\uc158 \ub9cc\ub8cc \uac10\uc9c0! \ubaa8\ub4e0 \uc791\uc5c5\uc744 \uc548\uc804\ud558\uac8c \uc77c\uc2dc\uc815\uc9c0\ud569\ub2c8\ub2e4\x2e');
shouldStopRegistration=true;
window.shouldStopRegistration=true;
isRegistrationRunning=false;
_priceUpdateRunning=false;
isPostReplacementRunning=false;
isDateResetRunning=false;
try{
chrome.storage.local.set({
isRegistrationRunning:false,
golfmon_isRegistrationRunning:false,
isPostReplacementRunning:false,
active_batch_task:null,
golfmon_session_expired:true
});
}catch(e){}
_0x1007(reason);
const __gmBeep=()=>{
try{
const AudioCtx=window.AudioContext||window.webkitAudioContext;
if(AudioCtx){
const ctx=new AudioCtx();
[800,600,800].forEach((freq,idx)=>{
const osc=ctx.createOscillator();
osc.type='\x73\x61\x77\x74\x6f\x6f\x74\x68';
osc.frequency.setValueAtTime(freq,ctx.currentTime+idx*0.22);
osc.connect(ctx.destination);
osc.start(ctx.currentTime+idx*0.22);
osc.stop(ctx.currentTime+idx*0.22+0.16);
});
}
}catch(e){}
};
try{
chrome.runtime.sendMessage({
type:'\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x53\x45\x53\x53\x49\x4f\x4e\x5f\x45\x58\x50\x49\x52\x45\x44',
message:reason
},(res)=>{
if(chrome.runtime.lastError||!res||res.played!==true)__gmBeep();
});
}catch(e){__gmBeep();}
}
function _0x1007(msg){
let el=document.getElementById('\x67\x6d\x5f\x73\x65\x73\x73\x69\x6f\x6e\x5f\x65\x78\x70\x69\x72\x65\x64\x5f\x62\x61\x6e\x6e\x65\x72');
if(!el){
el=document.createElement('\x64\x69\x76');
el.id='\x67\x6d\x5f\x73\x65\x73\x73\x69\x6f\x6e\x5f\x65\x78\x70\x69\x72\x65\x64\x5f\x62\x61\x6e\x6e\x65\x72';
el.style.cssText=`
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999999;
            background: linear-gradient(135deg, #DC2626, #991B1B);
            color: #FFFFFF;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.2);
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            text-align: center;
            max-width: 90vw;
            width: 480px;
            animation: gmBannerPulse 1.5s infinite alternate;
        `;
const style=document.createElement('\x73\x74\x79\x6c\x65');
style.textContent=`
            @keyframes gmBannerPulse {
                from { box-shadow: 0 10px 30px rgba(220,38,38,0.5); }
                to { box-shadow: 0 10px 40px rgba(220,38,38,0.95); }
            }
        `;
document.head.appendChild(style);
document.body.appendChild(el);
}
el.innerHTML=`
        <div style="font-size: 16px; font-weight: 900; margin-bottom: 6px; display: flex; align-items: center; justify-content: center; gap: 8px;">
            <span style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px;">\uc77c\uc2dc\uc815\uc9c0</span> \uace8\ud504\ubaac \ub85c\uadf8\uc778\uc774 \ub9cc\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4
        </div>
        <div style="font-size: 13px; line-height: 1.5; color: #FEE2E2; margin-bottom: 12px;">
            \uace8\ud504\ubaac \uc0ac\uc774\ud2b8\uc5d0\uc11c \ub85c\uadf8\uc778\uc774 \ud480\ub824 \uc791\uc5c5\uc774 \uc548\uc804\ud558\uac8c \uc815\uc9c0\ub418\uc5c8\uc2b5\ub2c8\ub2e4.<br>
            <b>\uace8\ud504\ubaac\uc5d0 \ub2e4\uc2dc \ub85c\uadf8\uc778</b>\ud558\uc2dc\uba74 \ub9e4\ud06c\ub85c\ub97c \uc548\uc804\ud558\uac8c \uc774\uc5b4\uc11c \uc2e4\ud589\ud560 \uc218 \uc788\uc2b5\ub2c8\ub2e4.
        </div>
        <button type="button" id="btnDismissGmExpiredBanner" style="
            background: #FFFFFF;
            color: #991B1B;
            border: none;
            padding: 6px 16px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 800;
            cursor: pointer;
        ">\ub2eb\uae30</button>
    `;
document.getElementById('\x62\x74\x6e\x44\x69\x73\x6d\x69\x73\x73\x47\x6d\x45\x78\x70\x69\x72\x65\x64\x42\x61\x6e\x6e\x65\x72')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
el.remove();
});
}
setInterval(()=>{
if(isRegistrationRunning||isPostReplacementRunning||_priceUpdateRunning){
if(_0x1005()){
_0x1006('\uace8\ud504\ubaac \ub85c\uadf8\uc778\uc774 \ub9cc\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e \ub2e4\uc2dc \ub85c\uadf8\uc778\ud574 \uc8fc\uc138\uc694\x2e');
}
}else{
_golfmonSessionExpiredNotified=false;
}
},1500);
window.__t82BgTimer=window.__t82BgTimer||(function(){
let port=null,seq=0;
const waits=new Map();
function _0x1008(){
try{
port=chrome.runtime.connect({name:'\x74\x38\x32-\x74\x69\x6d\x65\x72'});
port.onMessage.addListener((m)=>{const f=m&&waits.get(m.id);if(f)f();});
port.onDisconnect.addListener(()=>{port=null;});
}catch(e){port=null;}
}
function _0x1009(ms){
return new Promise((resolve)=>{
let done=false,id=0,t=null;
const fin=()=>{if(done)return;done=true;if(id)waits.delete(id);if(t)clearTimeout(t);resolve();};
t=setTimeout(fin,ms);
if(document.visibilityState==='\x76\x69\x73\x69\x62\x6c\x65')return;
try{
if(!port)_0x1008();
if(port){id=++seq;waits.set(id,fin);port.postMessage({id,ms});}
}catch(e){}
});
}
return{'\x61\x66\x74\x65\x72':_0x1009};
})();
async function _0x100a(ms,isStopped){
const end=Date.now()+(Number(ms)||0);
while(true){
if(isStopped&&isStopped())return;
const left=end-Date.now();
if(left<=0)return;
await window.__t82BgTimer.after(Math.min(left,100));
}
}
const __t82NotifSeen=new WeakMap();
function _0x100b(){
try{
if(document.visibilityState==='\x76\x69\x73\x69\x62\x6c\x65')return;
const now=Date.now();
document.querySelectorAll('\x2e\x71-\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e').forEach(n=>{
if(!/수정되었습니다|등록되었습니다/.test(n.textContent||''))return;
if(!__t82NotifSeen.has(n)){__t82NotifSeen.set(n,now);return;}
if(now-__t82NotifSeen.get(n)>4000)n.remove();
});
}catch(e){}
}
function _0x100c(ms){
if(!isRegistrationRunning||shouldStopRegistration||window.shouldStopRegistration){
return Promise.resolve();
}
if(_0x1005()){
_0x1006('\uace8\ud504\ubaac \ub85c\uadf8\uc778\uc774 \ub9cc\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e \ub2e4\uc2dc \ub85c\uadf8\uc778\ud574 \uc8fc\uc138\uc694\x2e');
return Promise.resolve();
}
_0x100b();
return _0x100a(ms,()=>shouldStopRegistration||window.shouldStopRegistration);
}
function _0x100d(){
let hud=document.getElementById('\x67\x6d\x5f\x68\x75\x64\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c');
if(hud){
hud.style.display='\x62\x6c\x6f\x63\x6b';
hud.style.opacity='\x31';
return hud;
}
hud=document.createElement('\x64\x69\x76');
hud.id='\x67\x6d\x5f\x68\x75\x64\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c';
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
        padding: 14px 16px !important;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Malgun Gothic", sans-serif !important;
        color: #0F172A !important;
        
        pointer-events: auto !important;
        transition: opacity 0.25s ease, transform 0.25s ease !important;
        display: block !important;
        box-sizing: border-box !important;
    `;
hud.innerHTML=`
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 6px; font-weight: 800; font-size: 13.5px; color: #0F172A;">
                <span id="gm_hud_title">\uace8\ud504\ubaac \uc790\ub3d9\ub4f1\ub85d</span>
            </div>
            <button id="gm_hud_stop_btn" style="
                background: #FFFFFF !important;
                color: #DC2626 !important;
                border:  1px solid #FECACA !important;
                padding: 4px 10px !important;
                border-radius: 6px !important;
                font-size: 11px !important;
                font-weight: 700 !important;
                cursor: pointer !important;
                transition: background 0.15s ease !important;
                box-shadow: none !important;">\uc911\ub2e8</button>
        </div>
        <div id="gm_hud_desc" style="
            font-size: 12px;
            color: #475569;
            margin-bottom: 8px;
            line-height: 1.45;
            word-break: break-all;
            min-height: 20px;">
            \uc900\ube44 \uc911...
        </div>
        <div style="background: #F1F5F9; height: 6px; border-radius: 3px; overflow: hidden; margin-bottom: 6px;">
            <div id="gm_hud_bar" style="background: linear-gradient(90deg, #10B981, #0EA5E9 60%, #3B82F6); height: 100%; width: 0%; transition: width 0.25s ease; border-radius: 3px;"></div>
        </div>
        <div style="display: flex; justify-content: flex-end; align-items: center;">
            <div id="gm_hud_count" style="font-size: 11px; color: #94A3B8; text-align: right; font-weight: 600;">
                0 / 0\uac74 (0%)
            </div>
        </div>
    `;
(document.body||document.documentElement).appendChild(hud);
hud.querySelector('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x73\x74\x6f\x70\x5f\x62\x74\x6e')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
try{_0x1004();}catch(e){}
try{_0x100f(true);}catch(e){}
try{console.log("[\uace8\ud504\ubaac \x48\x55\x44] \uc0ac\uc6a9\uc790\uac00 \uc628\uc2a4\ud06c\ub9b0 \uc911\ub2e8 \ud074\ub9ad");}catch(e){}
try{chrome.runtime.sendMessage({type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x54\x4f\x50\x50\x45\x44'});}catch(e){}
});
return hud;
}
function _0x100e({title,desc,current,total,isCompleted,isStopped}){
if(shouldStopRegistration||window.shouldStopRegistration||isStopped){
_0x100f(true);
return;
}
const hud=_0x100d();
if(!hud)return;
if(title){
const titleEl=hud.querySelector('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x74\x69\x74\x6c\x65');
if(titleEl)titleEl.innerText=title;
}
if(desc){
const descEl=hud.querySelector('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x64\x65\x73\x63');
if(descEl)descEl.innerText=desc;
}
const barEl=hud.querySelector('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x62\x61\x72');
const countEl=hud.querySelector('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x63\x6f\x75\x6e\x74');
if(total&&total>0){
const cur=current||0;
const pct=Math.min(100,Math.round((cur/total)*100));
if(barEl)barEl.style.width=`${pct}%`;
if(countEl)countEl.innerText=`${cur} / ${total}\uac74 (${pct}%)`;
}
if(isCompleted){
if(barEl){
barEl.style.width='\x31\x30\x30%';
barEl.style.background='\x23\x31\x30\x42\x39\x38\x31';
}
if(desc){
const descEl=hud.querySelector('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x64\x65\x73\x63');
if(descEl)descEl.innerText=desc.includes('\uc644\ub8cc')?desc:`\ud83c\udf89 \ucd1d ${total||''}\uac74 \uc791\uc5c5\uc774 \ubaa8\ub450 \uc644\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4!`;
}
if(countEl)countEl.innerText=`${total||0} / ${total||0}\uac74 \uc644\ub8cc (100%)`;
setTimeout(()=>_0x100f(true),2600);
}
if(isStopped){
_0x100f(true);
}
}
function _0x100f(immediate=true){
try{
const huds=document.querySelectorAll('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c, \x23\x67\x6d\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c\x5f\x77\x72\x61\x70');
huds.forEach(hud=>{
try{
hud.style.display='\x6e\x6f\x6e\x65';
hud.remove();
}catch(e){}
});
}catch(e){}
}
if(!window._origGolfmonSendMessage){
window._origGolfmonSendMessage=chrome.runtime.sendMessage.bind(chrome.runtime);
}
var _origGolfmonSendMessage=window._origGolfmonSendMessage;
if(!window.__golfmonSendMessageWrapped){
window.__golfmonSendMessageWrapped=true;
chrome.runtime.sendMessage=function(msg,callback){
try{
if(msg&&typeof msg==='\x6f\x62\x6a\x65\x63\x74'){
if(msg.type==='\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x54\x41\x52\x54\x45\x44'){
_0x100e({title:'\uace8\ud504\ubaac \uc790\ub3d9\ub4f1\ub85d',desc:`\ucd1d ${msg.total||0}\uac74 \uc790\ub3d9\ub4f1\ub85d \uc2dc\uc791 \uc900\ube44 \uc911...`,current:0,total:msg.total||0});
}else if(msg.type==='\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x50\x52\x4f\x47\x52\x45\x53\x53'){
_0x100e({desc:`[${msg.current}/${msg.total}] ${msg.golf} (${msg.date} ${msg.time}) \ub4f1\ub85d \uc911...`,current:msg.current,total:msg.total});
}else if(msg.type==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x50\x52\x4f\x47\x52\x45\x53\x53'){
_0x100e({title:'\uace8\ud504\ubaac \ub0b4\uae00 \ubcc0\ub3d9\uc218\uc815',desc:`[${msg.current}/${msg.total}] ${msg.golf} \ubcc0\ub3d9\uc218\uc815 \uc911...`,current:msg.current,total:msg.total});
}else if(msg.type==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x54\x41\x52\x54\x45\x44'){
const hudTitle=msg.title||(msg.isFullEdit?'\uace8\ud504\ubaac \uc804\uccb4\uc218\uc815':'\uace8\ud504\ubaac \uc2a4\ub9c8\ud2b8\uc218\uc815');
_0x100e({title:hudTitle,desc:`\ucd1d ${msg.total||0}\uac74 \uc2dc\uc791 \uc900\ube44 \uc911...`,current:0,total:msg.total||0});
}else if(msg.type==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x50\x52\x4f\x47\x52\x45\x53\x53'){
const hudTitle=msg.title||(msg.isFullEdit?'\uace8\ud504\ubaac \uc804\uccb4\uc218\uc815':'\uace8\ud504\ubaac \uc2a4\ub9c8\ud2b8\uc218\uc815');
_0x100e({title:hudTitle,desc:`[${msg.current}/${msg.total}] ${msg.golf} (${msg.date} ${msg.time}) \uc218\uc815 \uc911...`,current:msg.current,total:msg.total});
}else if(msg.type==='\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x50\x52\x4f\x47\x52\x45\x53\x53'){
_0x100e({title:'\uace8\ud504\ubaac \uc804\uccb4\ub9ac\uc14b',desc:`[${msg.current}/${msg.total}] ${msg.golf} \ub9ac\uc14b \uc911...`,current:msg.current,total:msg.total});
}else if(msg.type==='\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x57\x41\x49\x54\x49\x4e\x47'){
_0x100e({desc:`\uc0ac\ub78c\ucc98\ub7fc \ub300\uae30 \uc911... [${msg.nextGolf}] (${msg.waitSec}\ucd08 \uc9c0\uc5f0)`,current:msg.current,total:msg.total});
}else if(msg.type==='\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44'||msg.type==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44'||msg.type==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44'||msg.type==='\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44'){
_0x100e({isCompleted:true,total:msg.total||msg.successCount});
}else if(msg.type==='\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x54\x4f\x50\x50\x45\x44'||msg.type==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x54\x4f\x50\x50\x45\x44'||msg.type==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x54\x4f\x50\x50\x45\x44'||msg.type==='\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44'){
_0x100e({isStopped:true});
}
}
}catch(e){}
return _origGolfmonSendMessage(msg,callback);
};
}
function _0x1010(actionType='\x6e\x6f\x72\x6d\x61\x6c',stepPreset='\x68\x75\x6d\x61\x6e'){
let minMs=380;
let maxMs=1050;
if(stepPreset==='\x73\x6c\x6f\x77'){
minMs=800;
maxMs=1800;
}else if(stepPreset==='\x66\x61\x73\x74'){
minMs=200;
maxMs=500;
}else if(stepPreset==='\x74\x75\x72\x62\x6f'){
minMs=80;
maxMs=200;
}else{
minMs=380;
maxMs=1050;
}
if(actionType==='\x62\x72\x6f\x77\x73\x65\x5f\x64\x72\x6f\x70\x64\x6f\x77\x6e'||actionType==='\x73\x65\x6c\x65\x63\x74\x5f\x67\x6f\x6c\x66'){
minMs=Math.round(minMs*1.3);
maxMs=Math.round(maxMs*1.45);
}else if(actionType==='\x63\x61\x6c\x65\x6e\x64\x61\x72'){
minMs=Math.round(minMs*1.15);
maxMs=Math.round(maxMs*1.25);
}else if(actionType==='\x74\x79\x70\x69\x6e\x67'){
minMs=Math.round(minMs*1.05);
maxMs=Math.round(maxMs*1.15);
}else if(actionType==='\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74'){
minMs=Math.round(minMs*1.35);
maxMs=Math.round(maxMs*1.6);
}else if(actionType==='\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b'){
minMs=Math.round(minMs*0.85);
maxMs=Math.round(maxMs*0.95);
}
const rand=(Math.random()+Math.random()+Math.random())/3;
return Math.floor(rand*(maxMs-minMs)+minMs);
}
function _0x1011(min=280,max=650){
return _0x1010('\x6e\x6f\x72\x6d\x61\x6c','\x68\x75\x6d\x61\x6e');
}
function _0x1012(preset='\x73\x61\x66\x65'){
let minMs=2200,maxMs=4800;
if(preset==='\x73\x74\x65\x61\x6c\x74\x68'){
minMs=3500;maxMs=7500;
}else if(preset==='\x66\x61\x73\x74'){
minMs=1200;maxMs=2600;
}else if(preset==='\x74\x75\x72\x62\x6f'){
minMs=600;maxMs=1200;
}else{
minMs=2200;maxMs=4800;
}
const rand=(Math.random()+Math.random())/2;
return Math.floor(rand*(maxMs-minMs)+minMs);
}
async function _0x1013(el,customX=null,customY=null){
if(!el)return;
const rect=el.getBoundingClientRect();
const jitterX=(Math.random()-0.5)*(rect.width*0.3);
const jitterY=(Math.random()-0.5)*(rect.height*0.3);
const x=customX!==null?customX:(rect.left+rect.width/2+jitterX);
const y=customY!==null?customY:(rect.top+rect.height/2+jitterY);
const opts={bubbles:true,cancelable:true,view:window,clientX:x,clientY:y};
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
await _0x100c(Math.floor(Math.random()*40+30));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
await _0x100c(Math.floor(Math.random()*90+70));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
el.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}
async function _0x1014(inputEl,text){
if(!inputEl)return false;
const str=String(text??'');
const nativeSetter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'\x76\x61\x6c\x75\x65')?.set;
try{inputEl.focus();}catch(e){}
await _0x100c(Math.floor(Math.random()*40+40));
if((inputEl.value||'').length>0){
inputEl.select();
const bsCode=8;
inputEl.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:'\x42\x61\x63\x6b\x73\x70\x61\x63\x65',code:'\x42\x61\x63\x6b\x73\x70\x61\x63\x65',keyCode:bsCode,which:bsCode,bubbles:true,composed:true}));
document.execCommand('\x73\x65\x6c\x65\x63\x74\x41\x6c\x6c',false,null);
document.execCommand('\x64\x65\x6c\x65\x74\x65',false,null);
if(inputEl.value!==''){
if(nativeSetter)nativeSetter.call(inputEl,'');
else inputEl.value='';
}
try{
inputEl.dispatchEvent(new InputEvent('\x69\x6e\x70\x75\x74',{bubbles:true,cancelable:true,composed:true,data:null,inputType:'\x64\x65\x6c\x65\x74\x65\x43\x6f\x6e\x74\x65\x6e\x74\x42\x61\x63\x6b\x77\x61\x72\x64'}));
}catch(e){
inputEl.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true,composed:true}));
}
await _0x100c(Math.floor(Math.random()*25+20));
inputEl.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x75\x70',{key:'\x42\x61\x63\x6b\x73\x70\x61\x63\x65',code:'\x42\x61\x63\x6b\x73\x70\x61\x63\x65',keyCode:bsCode,which:bsCode,bubbles:true,composed:true}));
await _0x100c(Math.floor(Math.random()*55+45));
}
let accumulated='';
for(let i=0;i<str.length;i++){
if(shouldStopRegistration)break;
const ch=str[i];
accumulated+=ch;
const isDigit=/^[0-9]$/.test(ch);
const keyCode=ch==='\x2e'?190:(ch==='\x3a'?186:ch.charCodeAt(0));
const keyCodeStr=isDigit?`Digit${ch}`:(ch==='\x2e'?'\x50\x65\x72\x69\x6f\x64':(ch==='\x3a'?'\x53\x65\x6d\x69\x63\x6f\x6c\x6f\x6e':`Key${ch.toUpperCase()}`));
const kbOpts={key:ch,code:keyCodeStr,keyCode:keyCode,which:keyCode,bubbles:true,cancelable:true,composed:true};
inputEl.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',kbOpts));
inputEl.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x70\x72\x65\x73\x73',kbOpts));
await _0x100c(Math.floor(Math.random()*20+15));
try{inputEl.focus();}catch(e){}
try{
if(typeof inputEl.setSelectionRange==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
const len=(inputEl.value||'').length;
inputEl.setSelectionRange(len,len);
}
}catch(e){}
const inserted=document.execCommand('\x69\x6e\x73\x65\x72\x74\x54\x65\x78\x74',false,ch);
if(!inserted||inputEl.value!==accumulated){
if(nativeSetter)nativeSetter.call(inputEl,accumulated);
else inputEl.value=accumulated;
try{
inputEl.dispatchEvent(new InputEvent('\x69\x6e\x70\x75\x74',{
bubbles:true,
cancelable:true,
composed:true,
data:ch,
inputType:'\x69\x6e\x73\x65\x72\x74\x54\x65\x78\x74'
}));
}catch(e){
inputEl.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true,composed:true}));
}
}
inputEl.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x75\x70',kbOpts));
await _0x100c(Math.floor(Math.random()*70+45));
}
if(inputEl.value!==str){
if(nativeSetter)nativeSetter.call(inputEl,str);
else inputEl.value=str;
inputEl.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true,composed:true}));
}
inputEl.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true,composed:true}));
await _0x100c(Math.floor(Math.random()*40+40));
inputEl.blur();
inputEl.dispatchEvent(new Event('\x62\x6c\x75\x72',{bubbles:true,composed:true}));
return true;
}
function _0x1015(){
const targets=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x64\x69\x76, \x73\x70\x61\x6e, \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const text=(el.innerText||el.textContent||'').trim().replace(/[\s·•/]/g,'');
const rect=el.getBoundingClientRect();
if(rect.height>120||rect.height<15)return false;
if(text==='\ub4f1\ub85d\ub0b4\uae00\ubcf4\uae30'||(text.includes('\ub4f1\ub85d')&&text.includes('\ub0b4\uae00\ubcf4\uae30')))return true;
return false;
});
if(targets.length===0)return null;
targets.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
return targets[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||targets[0];
}
function _0x1016(){
const winHeight=window.innerHeight||document.documentElement.clientHeight||800;
const targets=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x64\x69\x76, \x73\x70\x61\x6e, \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
if(el.closest('\x2e\x71-\x63\x61\x72\x64, \x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))return false;
const rect=el.getBoundingClientRect();
if(rect.top<winHeight*0.5)return false;
if(rect.width<24||rect.width>180||rect.height<22||rect.height>110)return false;
const text=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return text==='\ub4f1\ub85d'||text==='+\ub4f1\ub85d'||text==='\x61\x64\x64\ub4f1\ub85d'||text==='\uc0c1\ud488\ub4f1\ub85d';
});
if(targets.length===0)return null;
targets.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
return targets[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||targets[0];
}
async function _0x1017(regBtn){
if(!regBtn)return false;
regBtn.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
regBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
const rect=regBtn.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={clientX:cx,clientY:cy,bubbles:true,cancelable:true,view:window};
const topEl=document.elementFromPoint(cx,cy)||regBtn;
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}catch(e){}
try{regBtn.click();}catch(e){}
try{topEl.click();}catch(e){}
await _0x1013(regBtn);
return true;
}
async function _0x1018(maxAttempts=10){
console.log("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ubd80\ud0b9' \ud0ed \ud0d0\uc0c9 \ubc0f \ud074\ub9ad \uc2dc\ub3c4\x2e\x2e\x2e");
const winHeight=window.innerHeight||document.documentElement.clientHeight||800;
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const tabCandidates=Array.from(document.querySelectorAll('\x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x2e\x71-\x74\x61\x62, \x66\x6f\x6f\x74\x65\x72 \x2e\x71-\x74\x61\x62, \x2e\x71-\x74\x61\x62\x73 \x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"], \x2e\x71-\x74\x61\x62, \x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x62\x75\x74\x74\x6f\x6e, \x66\x6f\x6f\x74\x65\x72 \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x61, \x66\x6f\x6f\x74\x65\x72 \x61, \x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x64\x69\x76, \x66\x6f\x6f\x74\x65\x72 \x64\x69\x76, \x6e\x61\x76 \x64\x69\x76, \x6e\x61\x76 \x62\x75\x74\x74\x6f\x6e, \x6e\x61\x76 \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<winHeight-140)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\ubd80\ud0b9'||(txt.includes('\ubd80\ud0b9')&&!txt.includes('\uac80\uc0c9')&&!txt.includes('\ud504\ub77c\uc790')&&!txt.includes('\ub0b4\uae00\ubcf4\uae30')&&txt.length<=4);
});
let matched=tabCandidates;
if(matched.length===0){
matched=Array.from(document.querySelectorAll('*'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<winHeight-140)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\ubd80\ud0b9';
});
}
if(matched.length>0){
matched.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
const leaf=matched[0];
const clickTarget=leaf.closest('\x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"], \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x61, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||leaf;
console.log(`[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ubd80\ud0b9' \ud0ed \ubc1c\uacac (${clickTarget.tagName}, class=${clickTarget.className}) -> \ud074\ub9ad \uc2e4\ud589`);
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
const rect=clickTarget.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={clientX:cx,clientY:cy,bubbles:true,cancelable:true,view:window};
const topEl=document.elementFromPoint(cx,cy)||clickTarget;
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}catch(e){}
try{clickTarget.click();}catch(e){}
try{topEl.click();}catch(e){}
await _0x1013(clickTarget);
for(let w=0;w<30;w++){
await _0x100c(150);
if(shouldStopRegistration)return true;
const regBtn=_0x1015();
if(regBtn&&regBtn.offsetHeight>0){
console.log("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ubd80\ud0b9' \ud074\ub9ad \ud6c4 \ubd80\ud0b9\ud504\ub77c\uc790('\ub4f1\ub85d \u00b7 \ub0b4\uae00\ubcf4\uae30') \ud654\uba74 \ubcf5\uadc0 \ud655\uc778 \uc644\ub8cc!");
await _0x100c(250);
return true;
}
}
return true;
}
await _0x100c(250);
}
console.warn("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ubd80\ud0b9' \ud0ed\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
async function _0x1019(maxAttempts=10){
console.log("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ub9c8\uc774\ud398\uc774\uc9c0'\x2f'\ub9c8\uc774' \ud0ed \ud0d0\uc0c9 \ubc0f \ud074\ub9ad \uc2dc\ub3c4\x2e\x2e\x2e");
const winHeight=window.innerHeight||document.documentElement.clientHeight||800;
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const tabCandidates=Array.from(document.querySelectorAll('\x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x2e\x71-\x74\x61\x62, \x66\x6f\x6f\x74\x65\x72 \x2e\x71-\x74\x61\x62, \x2e\x71-\x74\x61\x62\x73 \x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"], \x2e\x71-\x74\x61\x62, \x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x62\x75\x74\x74\x6f\x6e, \x66\x6f\x6f\x74\x65\x72 \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x61, \x66\x6f\x6f\x74\x65\x72 \x61, \x2e\x71-\x66\x6f\x6f\x74\x65\x72 \x64\x69\x76, \x66\x6f\x6f\x74\x65\x72 \x64\x69\x76, \x6e\x61\x76 \x64\x69\x76, \x6e\x61\x76 \x62\x75\x74\x74\x6f\x6e, \x6e\x61\x76 \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<winHeight-160)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\ub9c8\uc774\ud398\uc774\uc9c0'||txt==='\ub9c8\uc774'||txt.includes('\ub9c8\uc774\ud398\uc774\uc9c0')||txt.toUpperCase()==='\x4d\x59'||(txt.includes('\ub9c8\uc774')&&txt.length<=5);
});
let matched=tabCandidates;
if(matched.length===0){
matched=Array.from(document.querySelectorAll('*'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<winHeight-160)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\ub9c8\uc774\ud398\uc774\uc9c0'||txt==='\ub9c8\uc774'||txt.toUpperCase()==='\x4d\x59';
});
}
if(matched.length>0){
matched.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
const leaf=matched[0];
const clickTarget=leaf.closest('\x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"], \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x61, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||leaf;
console.log(`[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ub9c8\uc774\ud398\uc774\uc9c0' \ud0ed \ubc1c\uacac (${clickTarget.tagName}, class=${clickTarget.className}) -> \ud074\ub9ad \uc2e4\ud589`);
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
const rect=clickTarget.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={clientX:cx,clientY:cy,bubbles:true,cancelable:true,view:window};
const topEl=document.elementFromPoint(cx,cy)||clickTarget;
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}catch(e){}
try{clickTarget.click();}catch(e){}
try{topEl.click();}catch(e){}
await _0x1013(clickTarget);
for(let w=0;w<25;w++){
await _0x100c(150);
if(shouldStopRegistration)return true;
const myBtn=_0x103f();
if(myBtn&&myBtn.offsetHeight>0){
console.log("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ub9c8\uc774\ud398\uc774\uc9c0' \ud074\ub9ad \ud6c4 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubc84\ud2bc \ud45c\uc2dc \ud655\uc778 \uc644\ub8cc!");
await _0x100c(150);
return true;
}
}
return true;
}
await _0x100c(250);
}
console.warn("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 '\ub9c8\uc774\ud398\uc774\uc9c0' \ud0ed\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
function _0x101a(){
if(document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]')){
return false;
}
const regBtn=_0x1015();
if(regBtn&&regBtn.offsetHeight>0){
return false;
}
if(typeof _0x1042==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'&&_0x1042()){
return false;
}
const bodyTxt=(document.body?document.body.innerText||'':'').replace(/\s+/g,'');
if(bodyTxt.includes('\uace8\ud504\ubaac\ubd80\ud0b9\uac80\uc0c9')||bodyTxt.includes('\uad6d\ub0b4\ud22c\uc5b4')||bodyTxt.includes('\ud574\uc678\ud22c\uc5b4')||bodyTxt.includes('\uac1c\uc778\uc815\ubcf4\uc720\ucd9c')){
return true;
}
return true;
}
function _0x101b(){
return Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x69, \x62\x75\x74\x74\x6f\x6e')).some(el=>{
const t=(el.textContent||'').trim();
return(t==='\uc870\uc778 \ub4f1\ub85d'||t==='\uc591\ub3c4 \ub4f1\ub85d')&&el.getBoundingClientRect().height>0;
});
}
async function _0x101c(maxAttempts=15){
console.log("[\ub9e4\ud06c\ub85c] '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc \ud0d0\uc0c9 \uc911\x2e\x2e\x2e");
if(_0x101b()){
console.log("[\ub9e4\ud06c\ub85c] '\uc870\uc778 \ub4f1\ub85d \x2f \uc591\ub3c4 \ub4f1\ub85d' \uba54\ub274\uac00 \uc774\ubbf8 \uc5f4\ub824 \uc788\uc2b5\ub2c8\ub2e4\x2e");
return true;
}
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
if(_0x101b())return true;
const listRegBtn=_0x1016();
const mainRegBtn=!listRegBtn?_0x1015():null;
const regBtn=listRegBtn||mainRegBtn;
if(regBtn){
regBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
const rect=regBtn.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={clientX:cx,clientY:cy,bubbles:true,cancelable:true,view:window};
try{
regBtn.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
regBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
regBtn.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
regBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
}catch(e){}
try{regBtn.click();}catch(e){}
for(let w=0;w<5;w++){
await _0x100c(70);
if(_0x101b()){
console.log(listRegBtn?"[\ub9e4\ud06c\ub85c] \ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc \ud074\ub9ad \ubc0f \uba54\ub274 \uc624\ud508 \ud655\uc778 \uc644\ub8cc":"[\ub9e4\ud06c\ub85c] '\ub4f1\ub85d \u00b7 \ub0b4\uae00\ubcf4\uae30' \ud074\ub9ad \ubc0f \uba54\ub274 \uc624\ud508 \ud655\uc778 \uc644\ub8cc");
return true;
}
}
if(!_0x101b()){
await _0x1013(regBtn);
await _0x100c(200);
}
if(_0x101b()){
console.log(listRegBtn?"[\ub9e4\ud06c\ub85c] \ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc \ubcf4\uc870 \ud074\ub9ad \ud6c4 \uba54\ub274 \uc624\ud508 \uc644\ub8cc":"[\ub9e4\ud06c\ub85c] '\ub4f1\ub85d \u00b7 \ub0b4\uae00\ubcf4\uae30' \ubcf4\uc870 \ud074\ub9ad \ud6c4 \uba54\ub274 \uc624\ud508 \uc644\ub8cc");
return true;
}
}
if(attempt===1&&_0x1042()){
window.scrollBy(0,180);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop+=180;
});
await _0x100c(200);
}
if(attempt===3){
const topPlazaBtn=Array.from(document.querySelectorAll('\x61, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>el.offsetHeight>0&&el.getBoundingClientRect().top<140&&(el.innerText||el.textContent||'').trim()==='\ubd80\ud0b9\ud504\ub77c\uc790')
.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
if(topPlazaBtn){
console.log("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc \ubbf8\ub178\ucd9c -> \uc0c1\ub2e8 '\ubd80\ud0b9\ud504\ub77c\uc790' \ud074\ub9ad\ud558\uc5ec \ub4f1\ub85d \uba54\ub274 \ud638\ucd9c\x2e\x2e\x2e");
await _0x1013(topPlazaBtn);
try{topPlazaBtn.click();}catch(e){}
await _0x100c(350);
}else if(!_0x1042()){
console.log("[\ub9e4\ud06c\ub85c] \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc \ubbf8\ubc1c\uacac -> '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ud654\uba74\uc73c\ub85c \uc774\ub3d9 \uc2dc\ub3c4\x2e\x2e\x2e");
await _0x1045();
}
}
await _0x100c(250);
}
console.warn("[\ub9e4\ud06c\ub85c] \ub4f1\ub85d \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\uc774\ubbf8 \ub4f1\ub85d \ud3fc\uc77c \uc218 \uc788\uc74c)");
return false;
}
async function _0x101d(maxAttempts=15){
console.log("[\ub9e4\ud06c\ub85c] \x32\ub2e8\uacc4\x3a '\uc870\uc778 \ub4f1\ub85d' \uba54\ub274 \ud0d0\uc0c9 \uc911\x2e\x2e\x2e");
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const menuItems=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x69, \x62\x75\x74\x74\x6f\x6e')).filter(el=>{
return el.textContent.trim()==='\uc870\uc778 \ub4f1\ub85d'&&el.getBoundingClientRect().height>0;
});
const transferBtn=menuItems.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
if(transferBtn){
transferBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const opts={bubbles:true,cancelable:true,view:window};
transferBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
await _0x100c(150);
transferBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
transferBtn.click();
console.log("[\ub9e4\ud06c\ub85c] '\uc870\uc778 \ub4f1\ub85d' \ud074\ub9ad \uc644\ub8cc");
return true;
}
await _0x100c(200);
}
console.warn("[\ub9e4\ud06c\ub85c] '\uc870\uc778 \ub4f1\ub85d' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\uc774\ubbf8 \ub4f1\ub85d \ud3fc\uc77c \uc218 \uc788\uc74c)");
return false;
}
async function _0x101e(maxAttempts=15){
console.log("[\ub9e4\ud06c\ub85c] \x32\ub2e8\uacc4\x3a '\uc591\ub3c4 \ub4f1\ub85d' \uba54\ub274 \ud0d0\uc0c9 \uc911\x2e\x2e\x2e");
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const menuItems=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x69, \x62\x75\x74\x74\x6f\x6e')).filter(el=>{
return el.textContent.trim()==='\uc591\ub3c4 \ub4f1\ub85d'&&el.getBoundingClientRect().height>0;
});
const transferBtn=menuItems.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
if(transferBtn){
transferBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const opts={bubbles:true,cancelable:true,view:window};
transferBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
await _0x100c(150);
transferBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
transferBtn.click();
console.log("[\ub9e4\ud06c\ub85c] '\uc591\ub3c4 \ub4f1\ub85d' \ud074\ub9ad \uc644\ub8cc");
return true;
}
await _0x100c(200);
}
console.warn("[\ub9e4\ud06c\ub85c] '\uc591\ub3c4 \ub4f1\ub85d' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\uc774\ubbf8 \ub4f1\ub85d \ud3fc\uc77c \uc218 \uc788\uc74c)");
return false;
}
function _0x101f(targetRegion){
const norm=(t)=>String(t||'').replace(/\s+/g,'');
const target=norm(targetRegion);
const header=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c, \x70, \x68\x35, \x68\x36'))
.find(el=>el.offsetHeight>0&&norm(el.textContent)==='\uc9c0\uc5ed\uc744\uc120\ud0dd\ud558\uc138\uc694');
let scope=null;
if(header){
let c=header.parentElement;
for(let depth=0;depth<4&&c;depth++){
const hit=Array.from(c.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, \x64\x69\x76\x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74'))
.find(el=>el.offsetHeight>0&&norm(el.textContent)===target);
if(hit){scope=c;break;}
c=c.parentElement;
}
}
const pool=Array.from((scope||document).querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, \x64\x69\x76\x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74'))
.filter(el=>el.offsetHeight>0);
const el=pool.find(e=>norm(e.textContent)===target)||(scope?null:pool.find(e=>norm(e.textContent).includes(target)));
if(!el)return null;
return{btn:el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x69\x74\x65\x6d, \x6c\x61\x62\x65\x6c')||el,scope};
}
function _0x1020(btn){
if(!btn)return false;
const els=[btn,...btn.querySelectorAll('*')];
for(const e of els){
const cls=String(e.className||'');
if(/\b(q-btn--active|active|selected|bg-black|bg-dark|bg-primary|ba-black)\b/.test(cls))return true;
if(e.getAttribute&&(e.getAttribute('\x61\x72\x69\x61-\x70\x72\x65\x73\x73\x65\x64')==='\x74\x72\x75\x65'||e.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64')==='\x74\x72\x75\x65'||e.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65'))return true;
const input=e.tagName==='\x49\x4e\x50\x55\x54'?e:null;
if(input&&(input.type==='\x72\x61\x64\x69\x6f'||input.type==='\x63\x68\x65\x63\x6b\x62\x6f\x78')&&input.checked)return true;
}
for(const e of els){
const m=(getComputedStyle(e).backgroundColor||'').match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
if(!m)continue;
const a=m[4]===undefined?1:parseFloat(m[4]);
if(a<0.5)continue;
const lum=(0.299*m[1]+0.587*m[2]+0.114*m[3])/255;
if(lum<0.45)return true;
}
return false;
}
async function _0x1021(targetRegion,maxAttempts=15){
if(!targetRegion)return false;
console.log(`[\ub9e4\ud06c\ub85c] 3\ub2e8\uacc4: \uc9c0\uc5ed(${targetRegion}) \uc120\ud0dd \uc911...`);
let clicks=0;
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const found=_0x101f(targetRegion);
if(found){
const clickTarget=found.btn;
if(_0x1020(clickTarget)){
console.log(`[\ub9e4\ud06c\ub85c] \uc9c0\uc5ed(${targetRegion}) \uc120\ud0dd \ud655\uc778\ub428`);
return true;
}
if(clicks>=5)break;
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x63\x79\x61\x6e','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
try{clickTarget.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});}catch(e){}
const opts={bubbles:true,cancelable:true,view:window};
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
clickTarget.click();
clicks++;
for(let w=0;w<6;w++){
await _0x100c(150);
const again=_0x101f(targetRegion);
if(again&&_0x1020(again.btn)){
console.log(`[\ub9e4\ud06c\ub85c] \uc9c0\uc5ed(${targetRegion}) \uc120\ud0dd \uc644\ub8cc (\ud074\ub9ad ${clicks}\ud68c)`);
return true;
}
}
const regionNames=['\uc778\ucc9c\uacbd\uc778','\uacbd\uae30\ubd81\ubd80','\uacbd\uae30\ub3d9\ubd80','\uacbd\uae30\ub0a8\ubd80','\ucda9\uccad','\uac15\uc6d0','\uc804\ub77c','\uacbd\uc0c1','\uc81c\uc8fc'];
const anyActive=regionNames.some(r=>{const f=_0x101f(r);return f&&_0x1020(f.btn);});
if(!anyActive){
console.warn(`[\ub9e4\ud06c\ub85c] \uc9c0\uc5ed(${targetRegion}) \uc120\ud0dd \uc0c1\ud0dc \ud310\ubcc4 \ubd88\uac00 - 1\ud68c \ud074\ub9ad \ud6c4 \uc9c4\ud589`);
return true;
}
console.warn(`[\ub9e4\ud06c\ub85c] \uc9c0\uc5ed(${targetRegion}) \ud074\ub9ad\ud588\uc9c0\ub9cc \ub2e4\ub978 \uc9c0\uc5ed\uc774 \uc120\ud0dd\ub41c \uc0c1\ud0dc -> \ub2e4\uc2dc \uc2dc\ub3c4 (${clicks}\ud68c)`);
await _0x100c(300);
continue;
}
await _0x100c(250);
}
if(clicks>0){
console.warn(`[\ub9e4\ud06c\ub85c] \uc9c0\uc5ed(${targetRegion}) \uc120\ud0dd \uc0c1\ud0dc\ub97c \ud655\uc778\ud558\uc9c0 \ubabb\ud568 (\ud074\ub9ad ${clicks}\ud68c) - \uacc4\uc18d \uc9c4\ud589`);
return true;
}
console.error(`[\ub9e4\ud06c\ub85c] \uc9c0\uc5ed(${targetRegion}) \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
return false;
}
async function _0x1022(maxAttempts=15){
console.log("[\ub9e4\ud06c\ub85c] \x34\ub2e8\uacc4\x3a '\uace8\ud504\uc7a5\uc744 \uc120\ud0dd\ud558\uc138\uc694' \ub4dc\ub86d\ub2e4\uc6b4 \ud638\ucd9c \uc911\x2e\x2e\x2e");
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const existingDialog=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]');
if(existingDialog&&existingDialog.offsetHeight>0&&!/조인\s*등록|양도\s*등록/.test(existingDialog.innerText||'')){
console.log("[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5 \ub2e4\uc774\uc5bc\ub85c\uadf8\uac00 \uc774\ubbf8 \uc5f4\ub824\uc788\uc74c");
return true;
}
const titleElements=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c'))
.filter(el=>el.textContent.trim()==='\uace8\ud504\uc7a5\uc744 \uc120\ud0dd\ud558\uc138\uc694'&&el.offsetHeight>0);
const standard=titleElements[0];
if(standard){
const rect=standard.getBoundingClientRect();
const x=rect.left+20;
const y=rect.bottom+25;
const realInput=document.elementFromPoint(x,y);
if(realInput){
realInput.style.setProperty('\x62\x6f\x72\x64\x65\x72','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x30\x30\x66\x66','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
realInput.focus();
realInput.click();
['\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e','\x6d\x6f\x75\x73\x65\x75\x70','\x63\x6c\x69\x63\x6b'].forEach(type=>{
realInput.dispatchEvent(new MouseEvent(type,{bubbles:true,clientX:x,clientY:y}));
});
document.execCommand('\x69\x6e\x73\x65\x72\x74\x54\x65\x78\x74',false,' ');
realInput.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:'\x45\x6e\x74\x65\x72',bubbles:true}));
console.log("[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5 \ub4dc\ub86d\ub2e4\uc6b4 \uc5f4\uae30 \uc131\uacf5");
return true;
}
}
await _0x100c(250);
}
console.error("[\ub9e4\ud06c\ub85c] '\uace8\ud504\uc7a5\uc744 \uc120\ud0dd\ud558\uc138\uc694' \uc694\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
function _0x1023(name){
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
function _0x1024(a,b,skipBA){
const fa=_0x1023(a),fb=_0x1023(b);
if(!fa||!fb)return false;
const ga=fa.split('\x3a')[0],gb=fb.split('\x3a')[0];
if(ga!==gb)return false;
if(skipBA&&ga==='\x42\x41')return false;
return fa!==fb;
}
function _0x1025(optionTexts,targets,skipBA){
let tf='';
for(const t of(targets||[])){const f=_0x1023(t);if(f){tf=f;break;}}
if(!tf||(skipBA&&tf.startsWith('\x42\x41\x3a')))return[];
const out=[];
(optionTexts||[]).forEach((o,i)=>{if(_0x1023(o)===tf)out.push(i);});
return out;
}
function _0x1026(target,candidate){
if(!target||!candidate)return false;
if(_0x1024(target,candidate))return true;
const t=String(target).toLowerCase().replace(/cc|gc|골프장|골프클럽|골프코스/gi,'').replace(/[^가-힣0-9a-z]/gi,'');
const c=String(candidate).toLowerCase().replace(/cc|gc|골프장|골프클럽|골프코스/gi,'').replace(/[^가-힣0-9a-z]/gi,'');
if(t.includes('\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0')||c.includes('\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0')||t.includes('\ube44\uc5d0\uc774')||c.includes('\ube44\uc5d0\uc774')){
if(!(t==='\uc2a4\ud0c0'||c==='\uc2a4\ud0c0'||t==='\uc2a4\ud0c0\x63\x63'||c==='\uc2a4\ud0c0\x63\x63'||t.includes('\uc544\ub9ac\uc2a4\ud0c0')||c.includes('\uc544\ub9ac\uc2a4\ud0c0'))){
const isBAPublic=(str)=>{
if(!str)return false;
const s=String(str).toLowerCase();
return/(?:비에이비스타|비에이|ba\s*vista)\s*[\(\[]?\s*(?:p(?:9|\d+)?|퍼블릭|대중제)|비에이비스타p|비에이p/i.test(s);
};
const tPublic=isBAPublic(target)||isBAPublic(t);
const cPublic=isBAPublic(candidate)||isBAPublic(c);
if(tPublic!==cPublic)return true;
}
}
if(t.includes('\ud074\ub7fd\x37\x32')||c.includes('\ud074\ub7fd\x37\x32')||t.includes('\uc624\uc158')||c.includes('\uc624\uc158')||t.includes('\ub808\ud074')||c.includes('\ub808\ud074')){
const isOtherOcean=(str)=>/오션(?:힐스|비치|힐|포레|뷰|드라이브|블루)/.test(str);
if(!isOtherOcean(t)&&!isOtherOcean(c)){
const tOcean=t.includes('\uc624\uc158')||t.includes('\ud074\uc624');
const cOcean=c.includes('\uc624\uc158')||c.includes('\ud074\uc624');
if(tOcean!==cOcean)return true;
const tSky=t.includes('\ud558\ub298')||t.includes('\ud074\ud558');
const cSky=c.includes('\ud558\ub298')||c.includes('\ud074\ud558');
if(tSky!==cSky)return true;
const tLakeClassic=t.includes('\ub808\uc774\ud06c')||t.includes('\ud074\ub798\uc2dd')||t.includes('\ub808\ud074')||(!tOcean&&!tSky&&t.includes('\ud074\ub7fd\x37\x32'));
const cLakeClassic=c.includes('\ub808\uc774\ud06c')||c.includes('\ud074\ub798\uc2dd')||c.includes('\ub808\ud074')||(!cOcean&&!cSky&&c.includes('\ud074\ub7fd\x37\x32'));
if(tLakeClassic&&(cOcean||cSky))return true;
if(cLakeClassic&&(tOcean||tSky))return true;
if(tOcean&&(cLakeClassic||cSky))return true;
if(cOcean&&(tLakeClassic||tSky))return true;
}
}
if(t.includes('\ub5bc\uc81c\ubca0')||c.includes('\ub5bc\uc81c\ubca0')){
const tSeonam=t.includes('\uc11c\ub0a8')||t.includes('\ub204\ub9ac')||t.includes('\uac00\ub78c');
const cSeonam=c.includes('\uc11c\ub0a8')||c.includes('\ub204\ub9ac')||c.includes('\uac00\ub78c');
const tDongbuk=t.includes('\ub3d9\ubd81')||t.includes('\ud55c\uc6b8')||t.includes('\ub9c8\ub8e8');
const cDongbuk=c.includes('\ub3d9\ubd81')||c.includes('\ud55c\uc6b8')||c.includes('\ub9c8\ub8e8');
if(tSeonam&&cDongbuk)return true;
if(tDongbuk&&cSeonam)return true;
if(tSeonam&&!cSeonam&&cDongbuk)return true;
if(tDongbuk&&!cDongbuk&&cSeonam)return true;
}
if(t==='\uc2a4\ud0c0'||t==='\uc2a4\ud0c0\x63\x63'){
if(c.includes('\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0')||c.includes('\uc544\ub9ac\uc2a4\ud0c0'))return true;
}
if(c==='\uc2a4\ud0c0'||c==='\uc2a4\ud0c0\x63\x63'){
if(t.includes('\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0')||t.includes('\uc544\ub9ac\uc2a4\ud0c0'))return true;
}
if(t.includes('\ud654\uc131')||c.includes('\ud654\uc131')){
const tSangrok=t.includes('\uc0c1\ub85d');
const cSangrok=c.includes('\uc0c1\ub85d');
if(tSangrok!==cSangrok)return true;
}
if(t.includes('\uc6a9\uc778')||c.includes('\uc6a9\uc778')){
const tHanlim=t.includes('\ud55c\ub9bc');
const cHanlim=c.includes('\ud55c\ub9bc');
if(tHanlim!==cHanlim)return true;
}
if(t.includes('\ud790\ub370\uc2a4\ud558\uc784')||c.includes('\ud790\ub370\uc2a4\ud558\uc784')){
const tEumseong=t.includes('\uc74c\uc131');
const cEumseong=c.includes('\uc74c\uc131');
if(tEumseong!==cEumseong)return true;
}
if(t.includes('\uc138\ub808\ub2c8\ud2f0')||c.includes('\uc138\ub808\ub2c8\ud2f0')){
const tGangchon=t.includes('\uac15\ucd0c')||t.includes('\ud30c\uac00\ub2c8\uce74');
const cGangchon=c.includes('\uac15\ucd0c')||c.includes('\ud30c\uac00\ub2c8\uce74');
if(tGangchon!==cGangchon)return true;
}
if(t.includes('\ud3ec\ucc9c\ud790\ub9c8\ub8e8')||c.includes('\ud3ec\ucc9c\ud790\ub9c8\ub8e8')){
const tSig=t.includes('\uc2dc\uadf8\ub2c8\ucc98');
const cSig=c.includes('\uc2dc\uadf8\ub2c8\ucc98');
if(tSig!==cSig)return true;
}
if(t.includes('\uc54c\ud39c\uc2dc\uc544')||c.includes('\uc54c\ud39c\uc2dc\uc544')||t.includes('\uc54c\ud39c')||c.includes('\uc54c\ud39c')){
const normT=(typeof _0x1060==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')?_0x1060(target):t;
const normC=(typeof _0x1060==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')?_0x1060(candidate):c;
const t700=normT.includes('\uc54c\ud39c\uc2dc\uc544\x37\x30\x30')||/(?:알펜시아|알펜)\s*700(?!\d)/i.test(target);
const c700=normC.includes('\uc54c\ud39c\uc2dc\uc544\x37\x30\x30')||/(?:알펜시아|알펜)\s*700(?!\d)/i.test(candidate);
if(t700!==c700)return true;
}
if(t.includes('\ubca8\ub77c\x34\x35')||c.includes('\ubca8\ub77c\x34\x35')){
const tMaster=t.includes('\ub9c8\uc2a4\ud130');
const cMaster=c.includes('\ub9c8\uc2a4\ud130');
if(tMaster!==cMaster)return true;
}
if(t.includes('\uc2a4\ub9c8\ud2b8\x6b\x75')||c.includes('\uc2a4\ub9c8\ud2b8\x6b\x75')){
const tBareun=t.includes('\ubc14\ub978');
const cBareun=c.includes('\ubc14\ub978');
if(tBareun!==cBareun)return true;
}
if(t.includes('\uc2e0\uc548')||c.includes('\uc2e0\uc548')){
const t9=/9홀|오렌지|\bp\b/i.test(t);
const c9=/9홀|오렌지|\bp\b/i.test(c);
if(t9&&!c9)return true;
if(!t9&&c9&&(t.includes('\uc815\uaddc')||t.includes('\ud68c\uc6d0\uc81c')||t.includes('\ud63c\ud569')||t.includes('\x63\x70')))return true;
const tReg=/정규|회원제/i.test(t);
const cReg=/정규|회원제/i.test(c);
if(tReg&&!cReg)return true;
if(!tReg&&cReg&&(t.includes('\uc624\ub80c\uc9c0')||t.includes('\x39\ud640')||t.includes('\ud63c\ud569')||t.includes('\x63\x70')))return true;
const tCp=/혼합|cp/i.test(t);
const cCp=/혼합|cp/i.test(c);
if(tCp&&!cCp)return true;
if(!tCp&&cCp&&(t.includes('\uc624\ub80c\uc9c0')||t.includes('\x39\ud640')||t.includes('\uc815\uaddc')||t.includes('\ud68c\uc6d0\uc81c')))return true;
}
if(t.includes('\uc548\uc131')||c.includes('\uc548\uc131')){
const tH=/안성\s*h\b|안성h/i.test(t);
const cH=/안성\s*h\b|안성h/i.test(c);
const tW=/안성\s*w\b|안성w/i.test(t);
const cW=/안성\s*w\b|안성w/i.test(c);
const tQ=/안성\s*q\b|안성q|안성큐|골프클럽q/i.test(t);
const cQ=/안성\s*q\b|안성q|안성큐|골프클럽q/i.test(c);
const tHanlim=t.includes('\ud55c\ub9bc');
const cHanlim=c.includes('\ud55c\ub9bc');
const tBene=t.includes('\ubca0\ub124\uc2a4\ud2b8');
const cBene=c.includes('\ubca0\ub124\uc2a4\ud2b8');
if((tH||cH)&&(tH!==cH))return true;
if((tW||cW)&&(tW!==cW))return true;
if((tQ||cQ)&&(tQ!==cQ))return true;
if((tHanlim||cHanlim)&&(tHanlim!==cHanlim))return true;
if((tBene||cBene)&&(tBene!==cBene))return true;
}
const golfzonBranches=['\uc9c4\ucc9c','\ucc9c\uc548','\ud654\ub791','\uc1a1\ub3c4','\uc21c\ucc9c','\uc624\ub77c','\ubb34\uc8fc','\uc0ac\ucc9c','\uad6c\ubbf8','\uccad\ud1b5','\uac10\ud3ec','\uc120\uc6b4','\ub4dc\ub798\uace4','\uc601\uc554','\uc548\uc131\x68','\uc548\uc131\x77','\uc548\uc131\x71'];
const tHasGolfzon=t.includes('\uace8\ud504\uc874')||golfzonBranches.some(b=>t.includes(b));
const cHasGolfzon=c.includes('\uace8\ud504\uc874')||golfzonBranches.some(b=>c.includes(b));
if(tHasGolfzon&&cHasGolfzon){
if((t.includes('\uc0c1\ub85d')&&!c.includes('\uc0c1\ub85d'))||(!t.includes('\uc0c1\ub85d')&&c.includes('\uc0c1\ub85d')))return true;
if((t.includes('\uc544\ud2b8\ubc38\ub9ac')&&!c.includes('\uc544\ud2b8\ubc38\ub9ac'))||(!t.includes('\uc544\ud2b8\ubc38\ub9ac')&&c.includes('\uc544\ud2b8\ubc38\ub9ac')))return true;
const tBranches=golfzonBranches.filter(b=>t.includes(b));
const cBranches=golfzonBranches.filter(b=>c.includes(b));
if(tBranches.length>0&&cBranches.length>0){
const hasOverlap=tBranches.some(b=>cBranches.includes(b));
if(!hasOverlap)return true;
}else if(tBranches.length!==cBranches.length&&(t.includes('\uace8\ud504\uc874')&&c.includes('\uace8\ud504\uc874'))){
return true;
}
}
return false;
}
function _0x1027(targetText,container){
if(!targetText)return null;
const root=container||document.body;
const cleanTarget=targetText.replace(/\s+/g,'').toLowerCase();
const items=Array.from(root.querySelectorAll('\x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"], \x2e\x71-\x72\x61\x64\x69\x6f, \x6c\x61\x62\x65\x6c'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetHeight>85)return false;
const txt=(el.innerText||el.textContent||'').trim();
if(!txt||txt.length>40)return false;
const lines=txt.split('\n').map(s=>s.trim()).filter(Boolean);
return lines.length<=2;
});
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim();
const cleanItem=itemText.replace(/\s+/g,'').toLowerCase();
if(cleanItem===cleanTarget&&!_0x1026(cleanTarget,cleanItem))return item;
}
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim();
const cleanItem=itemText.replace(/\s+/g,'').toLowerCase();
if(!_0x1026(cleanTarget,cleanItem)&&(cleanItem.includes(cleanTarget)||cleanTarget.includes(cleanItem)))return item;
}
const normTarget=_0x1060(targetText);
if(normTarget&&normTarget.length>=2){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim();
if(_0x1026(targetText,itemText))continue;
const normItem=_0x1060(itemText);
if(normItem&&(normItem===normTarget||normItem.includes(normTarget)||normTarget.includes(normItem))){
return item;
}
}
}
if(/클럽\s*72.*오션|오션/.test(cleanTarget)&&!/힐스|비치/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\uc624\uc158')&&!itemText.includes('\ud790\uc2a4')&&!itemText.includes('\ube44\uce58')&&!itemText.includes('\ub808\uc774\ud06c')&&!itemText.includes('\ud074\ub798\uc2dd')){
return item;
}
}
}else if(/클럽\s*72|레이크.*클래식|클래식.*레이크|레\/?클/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if((itemText.includes('\ud074\ub7fd\x37\x32')||itemText.includes('\x63\x6c\x75\x62\x37\x32')||/레이크\s*[\/,&·]?\s*클래식|클래식\s*[\/,&·]?\s*레이크/.test(itemText))&&!itemText.includes('\uc624\uc158')&&!itemText.includes('\ud558\ub298')){
return item;
}
}
}
if(/알펜(?:시아)?\s*700/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\x37\x30\x30')&&(itemText.includes('\uc54c\ud39c\uc2dc\uc544')||itemText.includes('\uc54c\ud39c')))return item;
}
}else if(/알펜시아|알펜/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if((itemText.includes('\uc54c\ud39c\uc2dc\uc544')||itemText.includes('\uc54c\ud39c'))&&!itemText.includes('\x37\x30\x30'))return item;
}
}
if(/엠스/.test(cleanTarget)&&/의성/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\uc5e0\uc2a4')&&(itemText.includes('\uc758\uc131')||itemText.includes('\uc5e0\uc2a4\ud074\ub7fd')))return item;
}
}
if(/남양주/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ub0a8\uc591\uc8fc'))return item;
}
}
if(/보령베이스|보령/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ubcf4\ub839'))return item;
}
}
if(/더반/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ub354\ubc18'))return item;
}
}
if(/빅토리아/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ube45\ud1a0\ub9ac\uc544'))return item;
}
}
if(/링크나인/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ub9c1\ud06c\ub098\uc778'))return item;
}
}
if(/한림안성/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ud55c\ub9bc\uc548\uc131'))return item;
}
}
if(/스프링베일/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\uc2a4\ud504\ub9c1\ubca0\uc77c'))return item;
}
}
if(/글렌로스/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\uae00\ub80c\ub85c\uc2a4'))return item;
}
}
if(/동서울|레스피아/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ub3d9\uc11c\uc6b8')||itemText.includes('\ub808\uc2a4\ud53c\uc544'))return item;
}
}
if(/참밸리|코브스윙/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ucc38\ubc38\ub9ac')||itemText.includes('\ucf54\ube0c\uc2a4\uc719'))return item;
}
}
if(/모카|세일/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ubaa8\uce74')||itemText.includes('\uc138\uc77c'))return item;
}
}
if(/아세코/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\uc544\uc138\ucf54'))return item;
}
}
if(/화성/.test(cleanTarget)&&!/상록/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ud654\uc131')&&!itemText.includes('\uc0c1\ub85d'))return item;
}
}
if(/힐데스하임.*음성|음성.*힐데스하임/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ud790\ub370\uc2a4\ud558\uc784')&&itemText.includes('\uc74c\uc131'))return item;
}
}
if(/소피아그린/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\uc18c\ud53c\uc544\uadf8\ub9b0'))return item;
}
}
if(/한림광릉|광릉/.test(cleanTarget)){
for(const item of items){
const itemText=(item.innerText||item.textContent||'').trim().toLowerCase();
if(itemText.includes('\ud55c\ub9bc\uad11\ub989')||itemText.includes('\uad11\ub989'))return item;
}
}
const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);
let node;
let exactFound=null;
let partialFound=null;
while(node=walker.nextNode()){
const text=node.textContent.trim();
if(!text||text.length>40||text.includes('\n'))continue;
const parent=node.parentElement;
if(!parent||parent.offsetHeight===0||parent.offsetHeight>85)continue;
if(parent.tagName==='\x53\x43\x52\x49\x50\x54'||parent.tagName==='\x53\x54\x59\x4c\x45')continue;
if(parent.closest('\x23\x67\x6f\x6c\x66\x6d\x6f\x6e-\x6d\x61\x63\x72\x6f-\x68\x75\x64, [\x69\x64*="\x74\x65\x65\x38\x32"]'))continue;
const cleanNode=text.replace(/\s+/g,'').toLowerCase();
if(cleanNode===cleanTarget&&!_0x1026(cleanTarget,cleanNode)){
exactFound=parent;
break;
}
if(!partialFound&&!_0x1026(cleanTarget,cleanNode)&&(cleanNode.includes(cleanTarget)||cleanTarget.includes(cleanNode))){
partialFound=parent;
}
if(normTarget&&normTarget.length>=2&&!partialFound&&!_0x1026(targetText,text)){
const normNode=_0x1060(text);
if(normNode&&(normNode===normTarget||normNode.includes(normTarget)||normTarget.includes(normNode))){
partialFound=parent;
}
}
if(!partialFound){
if(/엠스/.test(cleanTarget)&&/의성/.test(cleanTarget)&&cleanNode.includes('\uc5e0\uc2a4')&&cleanNode.includes('\uc758\uc131')){
partialFound=parent;
}else if(/남양주/.test(cleanTarget)&&cleanNode.includes('\ub0a8\uc591\uc8fc')){
partialFound=parent;
}
}
}
return exactFound||partialFound;
}
async function _0x1028(foundEl){
if(!foundEl)return false;
let targetRow=foundEl;
let p=foundEl.parentElement;
for(let d=0;d<4&&p&&p!==document.body;d++,p=p.parentElement){
if(p.offsetHeight>85)break;
const lines=(p.innerText||p.textContent||'').trim().split('\n').map(s=>s.trim()).filter(Boolean);
if(lines.length>2)break;
targetRow=p;
if(p.matches('\x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"], \x6c\x61\x62\x65\x6c, \x2e\x71-\x72\x61\x64\x69\x6f')||p.querySelector('\x2e\x71-\x72\x61\x64\x69\x6f, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"]')){
break;
}
}
targetRow.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x66\x66\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
targetRow.scrollIntoView({block:"\x63\x65\x6e\x74\x65\x72",behavior:"\x69\x6e\x73\x74\x61\x6e\x74"});
await _0x100c(100);
const radio=targetRow.querySelector('\x2e\x71-\x72\x61\x64\x69\x6f, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"], \x2e\x71-\x72\x61\x64\x69\x6f\x5f\x5f\x69\x6e\x6e\x65\x72');
const clickTarget=radio||targetRow;
const rect=clickTarget.getBoundingClientRect();
const x=rect.left+rect.width/2;
const y=rect.top+rect.height/2;
const opts={bubbles:true,cancelable:true,view:window,clientX:x,clientY:y,buttons:1};
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
clickTarget.click();
if(radio&&radio!==clickTarget){
radio.click();
}
if(targetRow!==clickTarget){
targetRow.click();
}
targetRow.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:'\x45\x6e\x74\x65\x72',bubbles:true}));
await _0x100c(350);
return true;
}
async function _0x1029(targetText,maxAttempts=15){
if(!targetText)return false;
console.log(`[\ub9e4\ud06c\ub85c] 5\ub2e8\uacc4: \uace8\ud504\uc7a5(${targetText}) \ud0d0\uc0c9 \ubc0f \uc120\ud0dd \uc2dc\uc791...`);
let dialogEl=null;
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
dialogEl=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], \x2e\x71-\x64\x69\x61\x6c\x6f\x67\x5f\x5f\x69\x6e\x6e\x65\x72, \x2e\x71-\x6d\x65\x6e\x75');
if(dialogEl||document.querySelector('\x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"]'))break;
await _0x100c(150);
}
const searchScope=dialogEl||document.body;
for(let check=0;check<5;check++){
if(shouldStopRegistration)return false;
const found=_0x1027(targetText,searchScope);
if(found){
console.log(`[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5(${targetText}) \uc989\uc2dc \ubc1c\uacac! \uc120\ud0dd \ud074\ub9ad \uc9c4\ud589...`);
const ok=await _0x1028(found);
if(ok)return true;
}
await _0x100c(150);
}
let scrollBox=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x64\x69\x61\x6c\x6f\x67\x5f\x5f\x69\x6e\x6e\x65\x72 \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x2e\x71-\x63\x61\x72\x64, \x2e\x71-\x64\x69\x61\x6c\x6f\x67 [\x63\x6c\x61\x73\x73*="\x73\x63\x72\x6f\x6c\x6c"], \x2e\x71-\x6d\x65\x6e\x75, \x2e\x71-\x76\x69\x72\x74\x75\x61\x6c-\x73\x63\x72\x6f\x6c\x6c\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72')||
Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x64\x69\x76, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"] \x64\x69\x76, \x64\x69\x76')).find(el=>el.scrollHeight>el.clientHeight&&el.offsetHeight>0);
for(let i=0;i<40;i++){
if(shouldStopRegistration)return false;
const found=_0x1027(targetText,searchScope);
if(found){
console.log(`[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5(${targetText}) \uc2a4\ud06c\ub864 \uc911 \ubc1c\uacac! \uc120\ud0dd \ud074\ub9ad \uc9c4\ud589...`);
const ok=await _0x1028(found);
if(ok)return true;
}
if(scrollBox){
scrollBox.scrollTop+=320;
scrollBox.dispatchEvent(new Event('\x73\x63\x72\x6f\x6c\x6c',{bubbles:true}));
}
await _0x100c(250);
}
const lastChance=_0x1027(targetText,document.body);
if(lastChance){
console.log(`[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5(${targetText}) \ucd5c\uc885 \uac80\uc0c9\uc5d0\uc11c \ubc1c\uacac! \uc120\ud0dd \ud074\ub9ad \uc9c4\ud589...`);
return await _0x1028(lastChance);
}
console.error(`[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5(${targetText}) \ubaa9\ub85d \ub0b4 \ubbf8\ubc1c\uacac`);
return false;
}
async function _0x102a(rawDate){
if(!rawDate)return false;
const targetMonth=(typeof _0x1047==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x1047(rawDate):'')||rawDate.split(/[./\-]/)[0];
const targetDay=(typeof _0x1046==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x1046(rawDate):'')||rawDate.split(/[./\-]/)[1];
console.log(`[\ub9e4\ud06c\ub85c] 6\ub2e8\uacc4: \ub0a0\uc9dc \uc120\ud0dd (${targetMonth}\uc6d4 ${targetDay}\uc77c, \uc6d0\ubcf8:${rawDate})...`);
const fields=Array.from(document.querySelectorAll('\x2e\x71-\x66\x69\x65\x6c\x64, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x63\x6f\x6e\x74\x72\x6f\x6c'))
.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
if(fields.length>0){
fields[0].click();
await _0x100c(600);
let navMoved=false;
try{
const key=(typeof _0x103c==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')?_0x103c(rawDate):Number.MAX_SAFE_INTEGER;
if(key!==Number.MAX_SAFE_INTEGER){
const tY=Math.floor(key/10000),tM=Math.floor(key/100)%100;
const settledNav=async()=>{
for(let i=0;i<30;i++){
const nav=document.querySelector('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x76\x69\x65\x77 \x2e\x71-\x64\x61\x74\x65\x5f\x5f\x6e\x61\x76\x69\x67\x61\x74\x69\x6f\x6e');
const kids=nav?Array.from(nav.children):[];
if(kids.length>=6&&kids[1].children.length===1&&kids[4].children.length===1)return kids;
await _0x100c(50);
}
return null;
};
let clicks=0;
for(let step=0;step<30;step++){
const kids=await settledNav();
if(!kids)break;
const curM=parseInt((kids[1].textContent||'').replace(/[^0-9]/g,''),10);
const curY=parseInt((kids[4].textContent||'').replace(/[^0-9]/g,''),10);
if(!curM||!curY||curM>12)break;
const diff=(tY*12+tM)-(curY*12+curM);
if(diff===0){navMoved=true;break;}
const arrowBtn=kids[diff>0?2:0].querySelector('\x62\x75\x74\x74\x6f\x6e');
if(!arrowBtn)break;
arrowBtn.click();
clicks++;
await _0x100c(80);
}
if(navMoved&&clicks>0)await _0x100c(350);
console.log(`[\ub9e4\ud06c\ub85c] \ub2ec\ub825 \uc5f0-\uc6d4 \uc774\ub3d9: \ubaa9\ud45c ${tY}\ub144 ${tM}\uc6d4 ${navMoved?'\ub3c4\ub2ec':'\uc2e4\ud328(\uc6d4 \ubc84\ud2bc \ubc29\uc2dd\uc73c\ub85c \uc7ac\uc2dc\ub3c4)'}`);
}
}catch(e){}
const monthHeaderBtn=document.querySelector('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x76\x69\x65\x77 \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74 \x73\x70\x61\x6e')||
document.querySelector('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x76\x69\x65\x77 \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74');
const currentMonthNum=monthHeaderBtn?monthHeaderBtn.textContent.replace(/[^0-9]/g,'').trim():"";
console.log(`[\ub9e4\ud06c\ub85c] \ub2ec\ub825 \ud604\uc7ac \ud45c\uc2dc \uc6d4: ${currentMonthNum}\uc6d4`);
if(!navMoved&&currentMonthNum&&parseInt(currentMonthNum,10)!==parseInt(targetMonth,10)&&monthHeaderBtn){
console.log(`[\ub9e4\ud06c\ub85c] \ubaa9\ud45c \uc6d4(${targetMonth}\uc6d4)\ub85c \ubcc0\uacbd \uc9c4\ud589`);
monthHeaderBtn.click();
await _0x100c(500);
const allMonthBtns=Array.from(document.querySelectorAll('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x6d\x6f\x6e\x74\x68\x73-\x69\x74\x65\x6d \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74 \x73\x70\x61\x6e'));
const targetMonthBtn=allMonthBtns.find(el=>el.textContent.trim()===`${parseInt(targetMonth,10)}\uc6d4`||el.textContent.trim()===`${targetMonth}\uc6d4`);
if(targetMonthBtn){
targetMonthBtn.click();
await _0x100c(600);
}
}
if(!document.querySelector('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x63\x61\x6c\x65\x6e\x64\x61\x72-\x69\x74\x65\x6d \x62\x75\x74\x74\x6f\x6e')&&document.querySelector('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x6d\x6f\x6e\x74\x68\x73, \x2e\x71-\x64\x61\x74\x65\x5f\x5f\x79\x65\x61\x72\x73')){
const __mb=Array.from(document.querySelectorAll('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x6d\x6f\x6e\x74\x68\x73-\x69\x74\x65\x6d \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x2e\x71-\x64\x61\x74\x65\x5f\x5f\x6d\x6f\x6e\x74\x68\x73-\x69\x74\x65\x6d \x62\x75\x74\x74\x6f\x6e'))
.find(el=>el.textContent.trim()===`${parseInt(targetMonth,10)}\uc6d4`);
if(__mb){
(__mb.closest('\x62\x75\x74\x74\x6f\x6e')||__mb).click();
await _0x100c(600);
}
}
const dayBtns=Array.from(document.querySelectorAll('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x63\x61\x6c\x65\x6e\x64\x61\x72-\x69\x74\x65\x6d \x62\x75\x74\x74\x6f\x6e'));
const finalBtn=dayBtns.find(btn=>{
return parseInt(btn.textContent.trim(),10)===parseInt(targetDay,10)&&!btn.closest('\x2e\x71-\x64\x61\x74\x65\x5f\x5f\x63\x61\x6c\x65\x6e\x64\x61\x72-\x69\x74\x65\x6d--\x6f\x75\x74');
});
if(finalBtn){
const rect=finalBtn.getBoundingClientRect();
const opts={bubbles:true,clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2};
finalBtn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
await _0x100c(150);
finalBtn.click();
console.log(`[\ub9e4\ud06c\ub85c] \ub0a0\uc9dc(${targetMonth}\uc6d4 ${targetDay}\uc77c) \ud074\ub9ad \uc644\ub8cc`);
return true;
}
}
console.error(`[\ub9e4\ud06c\ub85c] \ub0a0\uc9dc(${rawDate}) \uc120\ud0dd \uc2e4\ud328`);
return false;
}
async function _0x102b(selectedTime){
if(!selectedTime)return false;
console.log(`[\ub9e4\ud06c\ub85c] 7\ub2e8\uacc4: \uc2dc\uac04(${selectedTime}) \uc785\ub825 \uc911...`);
const fields=Array.from(document.querySelectorAll('\x2e\x71-\x66\x69\x65\x6c\x64, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x63\x6f\x6e\x74\x72\x6f\x6c'))
.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
if(fields.length>0){
const rect=fields[0].getBoundingClientRect();
const tx=rect.left+(rect.width/2);
const ty=rect.top+75;
let input=null;
const target=document.elementFromPoint(tx,ty);
if(target){
const opts={bubbles:false,cancelable:true,view:window,clientX:tx,clientY:ty};
target.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
target.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
await _0x100c(100);
const elements=document.elementsFromPoint(tx,ty);
input=elements.find(el=>el.tagName==='\x49\x4e\x50\x55\x54')||
elements.find(el=>el.querySelector('\x69\x6e\x70\x75\x74'))?.querySelector('\x69\x6e\x70\x75\x74');
}
if(!input){
const allInputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74')).filter(el=>el.offsetHeight>0);
input=allInputs.find(el=>{
const ph=el.placeholder||'';
return ph.includes('\x31\x36\x30\x30')||ph.includes('\x30\x37\x31\x30')||ph.includes('\uc2dc\uac04');
})||(fields[1]?fields[1].querySelector('\x69\x6e\x70\x75\x74'):null);
}
if(input){
input.focus();
input.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',{bubbles:false,cancelable:true}));
await _0x1014(input,selectedTime);
console.log(`[\ub9e4\ud06c\ub85c] \uc2dc\uac04(${selectedTime}) \ud55c \uae00\uc790\uc529 \ud0c0\uc774\ud551 \uc785\ub825 \uc131\uacf5`);
return true;
}
}
console.error(`[\ub9e4\ud06c\ub85c] \uc2dc\uac04 \uc785\ub825\uce78 \ud0d0\uc0c9 \uc2e4\ud328`);
return false;
}
function _0x102c(fee){
const t=String(fee==null?'':fee).trim();
if(!/^0*\.\d+$/.test(t))return t;
const dec=t.replace(/^0*\./,'').replace(/0+$/,'');
return dec?'\x2e'+dec:t;
}
function _0x102d(rawTxt,feeNum){
const v=parseFloat(feeNum);
if(v>0&&v<1){
const dec=_0x102c(String(v)).slice(1);
const won=Math.round(v*10000).toLocaleString('\x65\x6e-\x55\x53');
return new RegExp('(?\x3a^|[^\\\x64\x2e])\x30?\\\x2e'+dec+'\x30*\\\x73*\ub9cc').test(rawTxt)||
new RegExp('(?\x3a^|[^\\\x64,])'+won+'\\\x73*\uc6d0').test(rawTxt);
}
return rawTxt.includes(`${feeNum}\ub9cc`)||rawTxt.includes(`${Math.round(v*10000)}`);
}
async function _0x102e(feeValue,isPrepaidParam=false){
if(!feeValue)return false;
let isPrepaid=isPrepaidParam;
let actualFee=feeValue.toString().trim();
if(actualFee.includes('\uc120\uc785\uae08')){
actualFee=actualFee.split('|')[0].replace('\uc120\uc785\uae08','').trim();
isPrepaid=true;
}
console.log(`[\ub9e4\ud06c\ub85c] 8\ub2e8\uacc4: \uadf8\ub9b0\ud53c(${actualFee}) \uc785\ub825 \ubc0f \uc120\uc785\uae08 \ucc98\ub9ac \uc5ec\ubd80: ${isPrepaid?'\uc120\uc785\uae08 \uccb4\ud06c \uc9c4\ud589':'\uccb4\ud06c \uc548 \ud568'}`);
const matchNum=actualFee.match(/([0-9]+(?:\.[0-9]+)?|\.[0-9]+)/);
if(matchNum){
actualFee=_0x102c(matchNum[1]);
}
let feeInput=null;
const dialog=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74([\x73\x74\x79\x6c\x65*="\x64\x69\x73\x70\x6c\x61\x79\x3a \x6e\x6f\x6e\x65"]), \x2e\x71-\x63\x61\x72\x64, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]');
if(dialog){
feeInput=dialog.querySelector('\x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\uadf8\ub9b0\ud53c"], \x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\uc22b\uc790"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x66\x65\x65"]');
}
if(!feeInput){
const inputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\uadf8\ub9b0\ud53c"], \x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\uc22b\uc790"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x66\x65\x65"]'))
.filter(el=>el.offsetHeight>0);
feeInput=inputs[0]||document.querySelector('\x69\x6e\x70\x75\x74[\x70\x6c\x61\x63\x65\x68\x6f\x6c\x64\x65\x72*="\uadf8\ub9b0\ud53c"], \x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65*="\x66\x65\x65"]');
}
if(feeInput){
feeInput.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});
const rect=feeInput.getBoundingClientRect();
const tx=rect.left+rect.width/2;
const ty=rect.top+rect.height/2;
const opts={bubbles:false,cancelable:true,view:window,clientX:tx,clientY:ty};
feeInput.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
feeInput.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
feeInput.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
feeInput.focus();
feeInput.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
await _0x100c(80);
await _0x1014(feeInput,actualFee);
console.log(`[\ub9e4\ud06c\ub85c] \uadf8\ub9b0\ud53c \uc22b\uc790(${actualFee}) \ud55c \uae00\uc790\uc529 \ud0c0\uc774\ud551 \uc785\ub825 \ubc0f v-model \ucee4\ubc0b \uc644\ub8cc`);
}else{
console.warn(`[\ub9e4\ud06c\ub85c] \uadf8\ub9b0\ud53c \uc785\ub825\uce78\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
}
if(isPrepaid){
await _0x100c(500);
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
let node;
while(node=walker.nextNode()){
if(node.textContent.includes('\uc120\uc785\uae08')){
const targetEl=node.parentElement;
if(targetEl.tagName==='\x53\x43\x52\x49\x50\x54'||targetEl.tagName==='\x53\x54\x59\x4c\x45')continue;
const clickTarget=targetEl.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x2e\x71-\x63\x68\x69\x70')||targetEl;
const rect=clickTarget.getBoundingClientRect();
if(rect.width===0||rect.height===0)continue;
const isAlreadyChecked=clickTarget.classList.contains('\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78--\x74\x72\x75\x74\x68\x79')||
clickTarget.classList.contains('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')||
clickTarget.classList.contains('\x61\x63\x74\x69\x76\x65')||
clickTarget.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64')==='\x74\x72\x75\x65';
if(!isAlreadyChecked){
const x=rect.left+rect.width/2;
const y=rect.top+rect.height/2;
const opts={bubbles:true,cancelable:true,view:window,clientX:x,clientY:y};
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
clickTarget.click();
console.log("[\ub9e4\ud06c\ub85c] '\uc120\uc785\uae08' \uccb4\ud06c \uc644\ub8cc");
}else{
console.log("[\ub9e4\ud06c\ub85c] '\uc120\uc785\uae08' \uc774\ubbf8 \uccb4\ud06c\ub418\uc5b4 \uc788\uc74c");
}
break;
}
}
}
return true;
}
async function _0x102f(isPrepaidParam=false){
if(!isPrepaidParam)return false;
const btn=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x63\x68\x69\x70'))
.find(el=>el.offsetHeight>0&&(el.textContent||'').replace(/\s+/g,'')==='\uc120\uc785\uae08');
if(!btn){
console.warn("[\uc218\uc815] '\uc120\uc785\uae08' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
const isDarkBg=(el)=>{
try{
const m=getComputedStyle(el).backgroundColor.match(/\d+(?:\.\d+)?/g);
if(!m||m.length<3)return false;
if(m.length>=4&&parseFloat(m[3])<0.5)return false;
const[r,g,b]=m.map(Number);
return(0.299*r+0.587*g+0.114*b)<140;
}catch(e){return false;}
};
const isAlreadyChecked=_0x1032(btn)||
Boolean(btn.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]')?.checked)||
/bg-(?:dark|primary|grey-9|black)|text-white/.test(btn.className||'')||
isDarkBg(btn);
if(isAlreadyChecked){
console.log("[\uc218\uc815] '\uc120\uc785\uae08' \uc774\ubbf8 \uccb4\ud06c\ub418\uc5b4 \uc788\uc74c");
return true;
}
btn.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});
const rect=btn.getBoundingClientRect();
const opts={bubbles:true,cancelable:true,view:window,clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2};
btn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
btn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
btn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
btn.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
btn.click();
console.log("[\uc218\uc815] '\uc120\uc785\uae08' \uccb4\ud06c \uc644\ub8cc");
return true;
}
async function _0x1030(isMealParam=false){
console.log(`[\ub9e4\ud06c\ub85c] 8-2\ub2e8\uacc4: \uc2dd\uc0ac\ud3ec\ud568 \ucc98\ub9ac \uc5ec\ubd80: ${isMealParam?'\uc2dd\uc0ac\ud3ec\ud568 \uccb4\ud06c \uc9c4\ud589':'\uccb4\ud06c \uc548 \ud568'}`);
const dialog=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74([\x73\x74\x79\x6c\x65*="\x64\x69\x73\x70\x6c\x61\x79\x3a \x6e\x6f\x6e\x65"]), \x2e\x71-\x63\x61\x72\x64, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]')||document.body;
const walker=document.createTreeWalker(dialog,NodeFilter.SHOW_TEXT,null,false);
let node;
let targetCheckbox=null;
while(node=walker.nextNode()){
const txt=node.textContent.trim().replace(/\s+/g,'');
if(txt.includes('\uc2dd\uc0ac\ud3ec\ud568')||txt.includes('\uc2dd\uc0ac\uc81c\uacf5')||txt.includes('\uc870\uc2dd\ud3ec\ud568')||(txt==='\uc2dd\uc0ac'&&!txt.includes('\ubd88\uac00'))){
const parent=node.parentElement;
if(!parent||parent.tagName==='\x53\x43\x52\x49\x50\x54'||parent.tagName==='\x53\x54\x59\x4c\x45')continue;
const candidate=parent.closest('\x6c\x61\x62\x65\x6c, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x69\x70')||parent;
const rect=candidate.getBoundingClientRect();
if(rect.width===0||rect.height===0)continue;
targetCheckbox=candidate;
break;
}
}
if(!targetCheckbox){
const checkboxes=Array.from(dialog.querySelectorAll('\x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x6c\x61\x62\x65\x6c'))
.filter(el=>el.offsetHeight>0&&el.textContent.includes('\uc2dd\uc0ac'));
if(checkboxes.length>0){
targetCheckbox=checkboxes[0];
}
}
if(targetCheckbox){
const isAlreadyChecked=targetCheckbox.classList.contains('\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78--\x74\x72\x75\x74\x68\x79')||
targetCheckbox.classList.contains('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')||
targetCheckbox.classList.contains('\x61\x63\x74\x69\x76\x65')||
targetCheckbox.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64')==='\x74\x72\x75\x65'||
Boolean(targetCheckbox.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]')?.checked);
if(isMealParam&&!isAlreadyChecked){
const rect=targetCheckbox.getBoundingClientRect();
const x=rect.left+rect.width/2;
const y=rect.top+rect.height/2;
const opts={bubbles:true,cancelable:true,view:window,clientX:x,clientY:y};
targetCheckbox.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
targetCheckbox.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
targetCheckbox.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
targetCheckbox.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
targetCheckbox.click();
const chkInput=targetCheckbox.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
if(chkInput&&!chkInput.checked){
chkInput.click();
}
console.log("[\ub9e4\ud06c\ub85c] '\uc2dd\uc0ac\ud3ec\ud568' \uccb4\ud06c \uc644\ub8cc");
}else if(!isMealParam&&isAlreadyChecked){
targetCheckbox.click();
console.log("[\ub9e4\ud06c\ub85c] '\uc2dd\uc0ac\ud3ec\ud568' \uc774\uc804 \uccb4\ud06c \ud574\uc81c \uc644\ub8cc");
}else{
console.log(`[\ub9e4\ud06c\ub85c] '\uc2dd\uc0ac\ud3ec\ud568' \uc774\ubbf8 ${isMealParam?'\uccb4\ud06c\ub428':'\ubbf8\uccb4\ud06c \uc0c1\ud0dc'}`);
}
return true;
}else{
if(isMealParam){
console.warn("[\ub9e4\ud06c\ub85c] '\uc2dd\uc0ac\ud3ec\ud568' \uccb4\ud06c\ubc15\uc2a4\ub97c \ucc3e\uc9c0 \ubabb\ud568 (\ud654\uba74\uc5d0 \uc5c6\ub294 \uacbd\uc6b0 \ud1b5\uacfc)");
}
}
return false;
}
function _0x1031(el){
if(!el)return null;
return el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el;
}
function _0x1032(el){
if(!el)return false;
return el.classList.contains('\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78--\x74\x72\x75\x74\x68\x79')||
el.classList.contains('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')||
el.classList.contains('\x61\x63\x74\x69\x76\x65')||
el.classList.contains('\x62\x67-\x70\x72\x69\x6d\x61\x72\x79')||
el.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64')==='\x74\x72\x75\x65'||
el.getAttribute('\x61\x72\x69\x61-\x70\x72\x65\x73\x73\x65\x64')==='\x74\x72\x75\x65'||
el.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65';
}
async function _0x1033(clickTarget,label=''){
if(!clickTarget)return false;
clickTarget.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const rect=clickTarget.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={bubbles:true,cancelable:true,view:window,clientX:cx,clientY:cy};
const topEl=document.elementFromPoint(cx,cy)||clickTarget;
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}catch(e){}
try{clickTarget.click();}catch(e){}
try{topEl.click();}catch(e){}
await _0x1013(clickTarget);
return true;
}
async function _0x1034(cadyValue,forceCheck=false){
let raw=(cadyValue||'\uce90\ub514').toString().trim();
let targetCady='\uce90\ub514';
if(raw.includes('\uc2e0\uc785')||raw.includes('\uad50\uc721\uc0dd')){
targetCady='\uad50\uc721\uc0dd\uce90\ub514';
}else if(raw.includes('\uc6b4\uc804')||raw.includes('\ub4dc\ub77c\uc774\ube59')||raw.includes('\ud2b9\uc218')){
targetCady='\uc6b4\uc804\uce90\ub514';
}else if(raw.includes('\ub9c8\uc0ec')){
targetCady='\ub9c8\uc0ec';
}else if(raw.includes('\ub178\uce90\ub514')){
targetCady='\ub178\uce90\ub514';
}else{
targetCady='\uce90\ub514';
}
console.log(`[\ub9e4\ud06c\ub85c] 9\ub2e8\uacc4: \uce90\ub514 \uc124\uc815 -> \ubaa9\ud45c: [${targetCady}] (\uc6d0\ub798\uac12: ${raw}, forceCheck: ${forceCheck})`);
if(targetCady==='\uce90\ub514'&&!forceCheck&&!isEditPage()){
console.log("[\ub9e4\ud06c\ub85c] \uc2e0\uaddc \ub4f1\ub85d \uae30\ubcf8\uac12 '\uce90\ub514'\uc774\ubbc0\ub85c \ud1b5\uacfc");
return false;
}
const candidateTexts=[
targetCady,
targetCady.replace(/\s+/g,'')
];
if(targetCady==='\uad50\uc721\uc0dd\uce90\ub514')candidateTexts.push('\uad50\uc721\uc0dd','\uc2e0\uc785\uce90\ub514','\uc2e0\uc785');
else if(targetCady==='\uc6b4\uc804\uce90\ub514')candidateTexts.push('\uc6b4\uc804','\ub4dc\ub77c\uc774\ube59','\ub4dc\ub77c\uc774\ube59\uce90\ub514');
else if(targetCady==='\ub9c8\uc0ec')candidateTexts.push('\ub9c8\uc0ec\uce90\ub514');
const isMatchCady=(txt)=>{
const clean=(txt||'').trim().replace(/\s+/g,'');
if(targetCady==='\ub178\uce90\ub514'){
return clean==='\ub178\uce90\ub514'||clean.includes('\ub178\uce90\ub514');
}
return candidateTexts.some(ct=>clean===ct.replace(/\s+/g,''));
};
let targetBtn=null;
const headers=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c, \x70, \x68\x36, \x68\x35, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x6c\x61\x62\x65\x6c'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=el.textContent.trim().replace(/\s+/g,'');
return txt.includes('\uce90\ub514\ub97c\uc120\ud0dd')||txt.includes('\uce90\ub514\uc120\ud0dd')||txt==='\uce90\ub514';
});
if(headers.length>0){
const headerEl=headers.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
let container=headerEl.parentElement;
for(let depth=0;depth<5&&container;depth++){
const candidates=Array.from(container.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
if(el.closest('\x2e\x71-\x63\x61\x72\x64')&&!el.closest('\x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))return false;
return isMatchCady(el.textContent);
});
if(candidates.length>0){
const directBtn=candidates.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'));
const bestCandidate=directBtn||candidates.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
targetBtn=_0x1031(bestCandidate);
break;
}
container=container.parentElement;
}
}
if(!targetBtn){
const allElements=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
if(el.closest('\x2e\x71-\x63\x61\x72\x64')&&!el.closest('\x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))return false;
return isMatchCady(el.textContent);
});
if(allElements.length>0){
const btnMatch=allElements.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'));
const best=btnMatch||allElements.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
targetBtn=_0x1031(best);
}
}
if(!targetBtn){
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
let node;
while((node=walker.nextNode())){
if(isMatchCady(node.textContent)){
const p=node.parentElement;
if(p&&p.offsetHeight>0&&!['\x53\x43\x52\x49\x50\x54','\x53\x54\x59\x4c\x45'].includes(p.tagName)){
if(p.closest('\x2e\x71-\x63\x61\x72\x64')&&!p.closest('\x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))continue;
targetBtn=_0x1031(p);
break;
}
}
}
}
if(targetBtn){
const clickTarget=_0x1031(targetBtn);
if(_0x1032(clickTarget)){
console.log(`[\ub9e4\ud06c\ub85c] \uce90\ub514 [${targetCady}] \uc774\ubbf8 \uc120\ud0dd(\ud65c\uc131)\ub418\uc5b4 \uc788\uc5b4 \ud074\ub9ad\uc744 \uac74\ub108\ub701\ub2c8\ub2e4.`);
return false;
}
console.log(`[\ub9e4\ud06c\ub85c] \uce90\ub514 [${targetCady}] \uc815\ubc00 \ud074\ub9ad \uc2e4\ud589!`);
for(let attempt=0;attempt<3;attempt++){
await _0x1033(clickTarget,`\uce90\ub514:${targetCady}`);
await _0x100c(200);
if(_0x1032(clickTarget))break;
console.warn(`[\ub9e4\ud06c\ub85c] \uce90\ub514 [${targetCady}] \uc544\uc9c1 \uc120\ud0dd \uc548 \ub428 \u2192 \ub2e4\uc2dc \ud074\ub9ad (${attempt+1}/3)`);
const inp=clickTarget.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
if(inp){try{inp.click();}catch(e){}await _0x100c(150);}
if(_0x1032(clickTarget))break;
}
if(!_0x1032(clickTarget))console.warn(`[\ub9e4\ud06c\ub85c] \u26a0\ufe0f \uce90\ub514 [${targetCady}] \uc120\ud0dd \ud655\uc778 \uc2e4\ud328`);
return true;
}else{
console.warn(`[\ub9e4\ud06c\ub85c] \uce90\ub514 [${targetCady}] \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
}
return false;
}
async function _0x1035(conditionValue){
let raw=(conditionValue||'\ubb34\uad00').toString().trim();
let targetCondition='\ubb34\uad00';
if(raw==='\ub0a8\uc790'||raw==='\ub0a8\uc790\ub9cc'||raw==='\ub0a8\uc131\ub9cc'||raw==='\ub0a8\uc790 \uc804\uc6a9'||raw==='\ub0a8\uc131 \uc804\uc6a9'||raw==='\ub0a8\ub0a8\ub9cc'){
targetCondition='\ub0a8\uc790';
}else if(raw==='\uc5ec\uc790'||raw==='\uc5ec\uc790\ub9cc'||raw==='\uc5ec\uc131\ub9cc'||raw==='\uc5ec\uc790 \uc804\uc6a9'||raw==='\uc5ec\uc131 \uc804\uc6a9'||raw==='\uc5ec\uc5ec\ub9cc'){
targetCondition='\uc5ec\uc790';
}else if(raw==='\ubd80\ubd80\x2f\ucee4\ud50c'||raw==='\ub0a8\uc5ec\ub9cc'||raw==='\ub0a8\ub140\ub9cc'||raw==='\ubd80\ubd80'||raw==='\ucee4\ud50c'){
targetCondition='\ubd80\ubd80\x2f\ucee4\ud50c';
}else{
targetCondition='\ubb34\uad00';
}
console.log(`[\ub9e4\ud06c\ub85c] 10\ub2e8\uacc4: \uc870\uac74/\uc131\ubcc4 \uc124\uc815 -> \ubaa9\ud45c: [${targetCondition}] (\uc6d0\ub798\uac12: ${raw})`);
let targetBtn=null;
const headers=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c, \x70, \x68\x36, \x68\x35, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x6c\x61\x62\x65\x6c'))
.filter(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt.includes('\uc870\uc778\uc870\uac74')||txt.includes('\uc870\uc778\uc870\uac74\uc744\uc120\ud0dd\ud558\uc138\uc694')||txt.includes('\uc870\uac74\uc120\ud0dd'))&&el.offsetHeight>0;
});
if(headers.length>0){
const headerEl=headers.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
let container=headerEl.parentElement;
for(let depth=0;depth<5&&container;depth++){
const candidates=Array.from(container.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x73\x70\x61\x6e'))
.filter(el=>el.textContent.trim().replace(/\s+/g,'')===targetCondition.replace(/\s+/g,'')&&el.offsetHeight>0);
if(candidates.length>0){
targetBtn=candidates[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||candidates[0];
break;
}
container=container.parentElement;
}
}
if(!targetBtn){
const allElements=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(el=>el.offsetHeight>0&&el.textContent.trim().replace(/\s+/g,'')===targetCondition.replace(/\s+/g,''));
if(allElements.length>0){
const btnMatch=allElements.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e'));
targetBtn=btnMatch?(btnMatch.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||btnMatch):allElements[0];
}
}
if(targetBtn){
const clickTarget=targetBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x69\x74\x65\x6d, \x6c\x61\x62\x65\x6c, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78')||targetBtn;
const isAlreadyChecked=clickTarget.classList.contains('\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78--\x74\x72\x75\x74\x68\x79')||
clickTarget.classList.contains('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')||
clickTarget.classList.contains('\x61\x63\x74\x69\x76\x65')||
clickTarget.classList.contains('\x62\x67-\x70\x72\x69\x6d\x61\x72\x79')||
clickTarget.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64')==='\x74\x72\x75\x65'||
clickTarget.getAttribute('\x61\x72\x69\x61-\x70\x72\x65\x73\x73\x65\x64')==='\x74\x72\x75\x65';
if(isAlreadyChecked){
console.log(`[\ub9e4\ud06c\ub85c] \uc870\uac74 [${targetCondition}] \uc774\ubbf8 \uc120\ud0dd\ub418\uc5b4 \uc788\uc5b4 \ud074\ub9ad\uc744 \uac74\ub108\ub701\ub2c8\ub2e4.`);
return false;
}
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x63\x79\x61\x6e','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const opts={bubbles:true,cancelable:true,view:window};
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
clickTarget.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
clickTarget.click();
console.log(`[\ub9e4\ud06c\ub85c] \uc870\uac74 [${targetCondition}] \ud074\ub9ad \ubc0f \uc120\ud0dd \uc644\ub8cc`);
return true;
}else{
console.warn(`[\ub9e4\ud06c\ub85c] \uc870\uac74 [${targetCondition}] \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
}
return false;
}
async function _0x1036(sizenum,maxAttempts=2){
const match=(sizenum||'\x34').toString().match(/\d+/);
const pNum=match?match[0]:'\x34';
const targetText=`${pNum}\uba85`;
console.log(`[\ub9e4\ud06c\ub85c] 11\ub2e8\uacc4: \uc694\uccad \uc778\uc6d0(${targetText}) \ubc84\ud2bc \ud0d0\uc0c9 \ubc0f \uc120\ud0dd \uc2dc\uc791... (\ubaa9\ud45c: ${pNum}\uba85)`);
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
let targetBtn=null;
const headers=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c, \x70, \x68\x36, \x68\x35, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x6c\x61\x62\x65\x6c'))
.filter(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt.includes('\uc694\uccad\uc778\uc6d0')||txt.includes('\uc694\uccad\uc778\uc6d0\uc744\uc120\ud0dd\ud558\uc138\uc694'))&&el.offsetHeight>0;
});
if(headers.length>0){
const headerEl=headers.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
let container=headerEl.parentElement;
for(let depth=0;depth<5&&container;depth++){
const candidates=Array.from(container.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74'))
.filter(el=>el.textContent.trim().replace(/\s+/g,'')===targetText&&el.offsetHeight>0);
if(candidates.length>0){
targetBtn=candidates[0];
break;
}
const groupButtons=Array.from(container.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e'))
.filter(el=>['\x31\uba85','\x32\uba85','\x33\uba85','\x34\uba85'].some(t=>el.textContent.trim().replace(/\s+/g,'')===t)&&el.offsetHeight>0);
const idx=parseInt(pNum,10)-1;
if(groupButtons.length>=4&&idx>=0&&idx<groupButtons.length){
targetBtn=groupButtons[idx];
break;
}
container=container.parentElement;
}
}
if(!targetBtn){
const allElements=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(el=>el.offsetHeight>0&&el.textContent.trim().replace(/\s+/g,'')===targetText);
if(allElements.length>0){
const btnMatch=allElements.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e'));
targetBtn=btnMatch||allElements[0];
}
}
if(!targetBtn){
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
let node;
while((node=walker.nextNode())){
if(node.textContent.trim().replace(/\s+/g,'')===targetText){
const parent=node.parentElement;
if(parent&&parent.offsetHeight>0&&!['\x53\x43\x52\x49\x50\x54','\x53\x54\x59\x4c\x45'].includes(parent.tagName)){
targetBtn=parent.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||parent;
break;
}
}
}
}
if(!targetBtn){
const altCandidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x6c\x61\x62\x65\x6c'))
.filter(el=>el.offsetHeight>0&&(el.textContent.trim().replace(/\s+/g,'')===`${pNum}\uc778`||el.textContent.trim().replace(/\s+/g,'')===pNum));
if(altCandidates.length>0){
targetBtn=altCandidates[0];
}
}
if(targetBtn){
const clickTarget=targetBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||targetBtn;
const isAlreadyActive=clickTarget.classList.contains('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')||
clickTarget.classList.contains('\x61\x63\x74\x69\x76\x65')||
clickTarget.classList.contains('\x62\x67-\x70\x72\x69\x6d\x61\x72\x79')||
clickTarget.getAttribute('\x61\x72\x69\x61-\x70\x72\x65\x73\x73\x65\x64')==='\x74\x72\x75\x65'||
clickTarget.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65';
if(isAlreadyActive){
console.log(`[\ub9e4\ud06c\ub85c] \uc694\uccad \uc778\uc6d0(${targetText}) \uc774\ubbf8 \uc120\ud0dd\ub418\uc5b4 \uc788\uc5b4 \uac74\ub108\ub701\ub2c8\ub2e4.`);
return false;
}
clickTarget.scrollIntoView({behavior:'\x69\x6e\x73\x74\x61\x6e\x74',block:'\x63\x65\x6e\x74\x65\x72'});
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
clickTarget.style.setProperty('\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77','\x30 \x30 \x31\x32\x70\x78 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const rect=clickTarget.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const topEl=document.elementFromPoint(cx,cy)||clickTarget;
console.log(`[\ub9e4\ud06c\ub85c] \uc694\uccad \uc778\uc6d0(${targetText}) \ubc84\ud2bc \ubc1c\uacac! \uc88c\ud45c: (${Math.round(cx)}, ${Math.round(cy)})`);
const eventOpts={bubbles:true,cancelable:true,view:window,clientX:cx,clientY:cy};
['\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e','\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e'].forEach(t=>{
topEl.dispatchEvent(new MouseEvent(t,eventOpts));
if(topEl!==clickTarget)clickTarget.dispatchEvent(new MouseEvent(t,eventOpts));
});
await _0x100c(40);
['\x70\x6f\x69\x6e\x74\x65\x72\x75\x70','\x6d\x6f\x75\x73\x65\x75\x70','\x63\x6c\x69\x63\x6b'].forEach(t=>{
topEl.dispatchEvent(new MouseEvent(t,eventOpts));
if(topEl!==clickTarget)clickTarget.dispatchEvent(new MouseEvent(t,eventOpts));
});
if(typeof topEl.click==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')topEl.click();
if(topEl!==clickTarget&&typeof clickTarget.click==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')clickTarget.click();
console.log(`[\ub9e4\ud06c\ub85c] \uc694\uccad \uc778\uc6d0(${targetText}) \ubb3c\ub9ac\uc801 \ud074\ub9ad \uc644\ub8cc!`);
await _0x100c(80);
return true;
}
await _0x100c(80);
}
console.warn(`[\ub9e4\ud06c\ub85c] \uc694\uccad \uc778\uc6d0(${targetText}) \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\uc591\ub3c4 \ub4f1\ub85d\uc774\uac70\ub098 \ud654\uba74\uc5d0 \uc5c6\ub294 \uacbd\uc6b0 \ud1b5\uacfc)`);
return false;
}
async function _0x1037(customMemo,maxAttempts=10){
const val=(customMemo!==undefined&&customMemo!==null)?String(customMemo):"";
if(!val.trim()){
console.log("[\ub9e4\ud06c\ub85c] \x31\x32\ub2e8\uacc4\x3a \ub4f1\ub85d\ubb38\uad6c\uac00 \ube44\uc5b4\uc788\uc5b4 \uc0c1\uc138 \ub0b4\uc6a9 \uc785\ub825 \uc0dd\ub7b5");
return true;
}
console.log("[\ub9e4\ud06c\ub85c] \x31\x32\ub2e8\uacc4\x3a \uc0c1\uc138 \uc548\ub0b4 \ubb38\uad6c \uc785\ub825\x2e\x2e\x2e");
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const el=document.querySelector('\x2e\x71\x6c-\x65\x64\x69\x74\x6f\x72, \x74\x65\x78\x74\x61\x72\x65\x61, [\x63\x6f\x6e\x74\x65\x6e\x74\x65\x64\x69\x74\x61\x62\x6c\x65="\x74\x72\x75\x65"]');
if(el&&el.offsetHeight>0){
el.focus();
if(el.isContentEditable){
document.execCommand('\x73\x65\x6c\x65\x63\x74\x41\x6c\x6c',false,null);
document.execCommand('\x69\x6e\x73\x65\x72\x74\x54\x65\x78\x74',false,val);
}else{
const nativeSetter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'\x76\x61\x6c\x75\x65')?.set||
Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'\x76\x61\x6c\x75\x65')?.set;
if(nativeSetter)nativeSetter.call(el,val);
else el.value=val;
el.dispatchEvent(new Event('\x69\x6e\x70\x75\x74',{bubbles:true}));
el.dispatchEvent(new Event('\x63\x68\x61\x6e\x67\x65',{bubbles:true}));
}
console.log("[\ub9e4\ud06c\ub85c] \uc0c1\uc138 \ubb38\uad6c \uc785\ub825 \uc644\ub8cc");
return true;
}
await _0x100c(200);
}
console.warn("[\ub9e4\ud06c\ub85c] \uc5d0\ub514\ud130\ub97c \ucc3e\uc9c0 \ubabb\ud568 (\ud1b5\uacfc)");
return false;
}
var __t82RegSubmitLock={url:'',ts:0};
async function _0x1038(maxAttempts=15){
console.log("[\ub9e4\ud06c\ub85c] \x31\x33\ub2e8\uacc4\x3a '\ub4f1\ub85d\ud558\uae30' \ubc84\ud2bc \ud0d0\uc0c9 \ubc0f \ud074\ub9ad \uc2dc\ub3c4\x2e\x2e\x2e");
if(__t82RegSubmitLock.url===location.href&&(Date.now()-__t82RegSubmitLock.ts)<5000){
console.warn("[\ub9e4\ud06c\ub85c] \ubc29\uae08 '\ub4f1\ub85d\ud558\uae30'\ub97c \ub20c\ub800\uc2b5\ub2c8\ub2e4\x2e \uc911\ubcf5 \ud074\ub9ad \ucc28\ub2e8!");
return true;
}
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const candidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x73\x70\x61\x6e, \x64\x69\x76'))
.filter(el=>el.offsetHeight>0&&el.offsetWidth>0&&(el.innerText||el.textContent||'').trim().replace(/\s+/g,'')==='\ub4f1\ub85d\ud558\uae30');
if(candidates.length>0){
const realBtn=candidates.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))||
candidates.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight))[0];
const finalTarget=realBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||realBtn.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||realBtn;
finalTarget.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});
finalTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x38\x70\x78 \x73\x6f\x6c\x69\x64 \x62\x6c\x75\x65','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(250);
try{
if(document.activeElement&&typeof document.activeElement.blur==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
document.activeElement.blur();
}
}catch(e){}
await _0x100c(80);
const rect=finalTarget.getBoundingClientRect();
const x=rect.left+rect.width/2;
const y=rect.top+rect.height/2;
const topElement=document.elementFromPoint(x,y)||finalTarget;
const opts={clientX:x,clientY:y,bubbles:true,cancelable:true,view:window};
try{
topElement.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topElement.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(80);
try{
topElement.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topElement.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
}catch(e){}
__t82RegSubmitLock={url:location.href,ts:Date.now()};
try{finalTarget.click();}catch(e){
try{finalTarget.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));}catch(e2){}
}
console.log("[\ub9e4\ud06c\ub85c] '\ub4f1\ub85d\ud558\uae30' \ub2e8 \x31\ud68c \ud074\ub9ad \uc644\ub8cc!");
return true;
}
await _0x100c(250);
}
console.error("[\ub9e4\ud06c\ub85c] '\ub4f1\ub85d\ud558\uae30' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
function _0x1039(){
const notifs=Array.from(document.querySelectorAll('\x2e\x71-\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e, \x2e\x71-\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e\x73, \x2e\x71-\x62\x61\x6e\x6e\x65\x72, \x2e\x71-\x73\x6e\x61\x63\x6b\x62\x61\x72, [\x63\x6c\x61\x73\x73*="\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e"], [\x63\x6c\x61\x73\x73*="\x6e\x6f\x74\x69\x66\x79"]'))
.filter(el=>el.offsetHeight>0);
for(const notif of notifs){
const realBtns=Array.from(notif.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(b=>b.offsetHeight>0);
for(const b of realBtns){
const txt=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\ub2eb\uae30'||txt==='\uc644\ub8cc'){
if(!/수정|등록/.test(txt))return b;
}
}
const texts=Array.from(notif.querySelectorAll('\x73\x70\x61\x6e, \x64\x69\x76, \x62, \x73\x74\x72\x6f\x6e\x67, \x61'))
.filter(el=>el.offsetHeight>0);
for(const t of texts){
const txt=(t.innerText||t.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\ub2eb\uae30'||txt==='\uc644\ub8cc'){
const targetBtn=t.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t;
const targetTxt=(targetBtn.innerText||targetBtn.textContent||'').trim().replace(/\s+/g,'');
if(!/수정|등록/.test(targetTxt))return targetBtn;
}
}
}
const dialogs=Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))
.filter(d=>d.offsetHeight>0&&d.style.display!=='\x6e\x6f\x6e\x65');
for(const dlg of dialogs){
const realBtns=Array.from(dlg.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(b=>b.offsetHeight>0);
for(const b of realBtns){
const txt=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\ub124'||txt==='\uc608'||txt==='\uc644\ub8cc'){
if(!/수정|등록/.test(txt))return b;
}
}
const texts=Array.from(dlg.querySelectorAll('\x73\x70\x61\x6e, \x64\x69\x76, \x62, \x73\x74\x72\x6f\x6e\x67'))
.filter(el=>el.offsetHeight>0);
for(const t of texts){
const txt=(t.innerText||t.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\ub124'||txt==='\uc608'||txt==='\uc644\ub8cc'){
const targetBtn=t.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t;
const targetTxt=(targetBtn.innerText||targetBtn.textContent||'').trim().replace(/\s+/g,'');
if(!/수정|등록/.test(targetTxt))return targetBtn;
}
}
}
const banners=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x65\x63\x74\x69\x6f\x6e, \x66\x6f\x6f\x74\x65\x72, [\x63\x6c\x61\x73\x73*="\x62\x61\x6e\x6e\x65\x72"], [\x63\x6c\x61\x73\x73*="\x61\x6c\x65\x72\x74"]'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim();
return txt.includes('\uc218\uc815\ub418\uc5c8\uc2b5\ub2c8\ub2e4')||txt.includes('\ub4f1\ub85d\ub418\uc5c8\uc2b5\ub2c8\ub2e4')||txt.includes('\uc218\uc815\uc644\ub8cc');
});
for(const bn of banners){
const realBtns=Array.from(bn.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(b=>b.offsetHeight>0);
for(const b of realBtns){
const txt=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\ub2eb\uae30'||txt==='\uc644\ub8cc'){
if(!/수정|등록/.test(txt))return b;
}
}
const texts=Array.from(bn.querySelectorAll('\x73\x70\x61\x6e, \x64\x69\x76, \x62, \x73\x74\x72\x6f\x6e\x67'))
.filter(el=>el.offsetHeight>0);
for(const t of texts){
const txt=(t.innerText||t.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\ub2eb\uae30'||txt==='\uc644\ub8cc'){
const targetBtn=t.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t;
const targetTxt=(targetBtn.innerText||targetBtn.textContent||'').trim().replace(/\s+/g,'');
if(!/수정|등록/.test(targetTxt))return targetBtn;
}
}
}
return null;
}
async function _0x103a(targetEl){
if(!targetEl)return false;
const realBtn=(targetEl.tagName==='\x42\x55\x54\x54\x4f\x4e'||targetEl.classList.contains('\x71-\x62\x74\x6e')||targetEl.getAttribute('\x72\x6f\x6c\x65')==='\x62\x75\x74\x74\x6f\x6e')
?targetEl
:(targetEl.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||targetEl.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||targetEl);
realBtn.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
realBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
realBtn.style.setProperty('\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77','\x30 \x30 \x31\x36\x70\x78 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const rect=realBtn.getBoundingClientRect();
const x=rect.left+rect.width/2;
const y=rect.top+rect.height/2;
const opts={clientX:x,clientY:y,bubbles:true,cancelable:true,view:window};
const topElement=document.elementFromPoint(x,y)||realBtn;
try{realBtn.focus();}catch(e){}
try{
topElement.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topElement.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
topElement.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topElement.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
}catch(e){}
try{
realBtn.click();
}catch(e){
try{realBtn.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));}catch(e2){}
}
console.log(`[\ub9e4\ud06c\ub85c] \ud31d\uc5c5/\ud558\ub2e8 \uc54c\ub9bc '\ud655\uc778' \ubc84\ud2bc \uc815\ubc00 \ud074\ub9ad \uc644\ub8cc (${realBtn.tagName}, class=${realBtn.className})`);
return true;
}
async function _0x103b(maxWaitAttempts=25){
console.log("[\ub9e4\ud06c\ub85c] \ud31d\uc5c5\x2f\ud558\ub2e8 \uc54c\ub9bc '\ud655\uc778' \ubc84\ud2bc \ub300\uae30 \ubc0f \ud074\ub9ad \uc2dc\ub3c4\x2e\x2e\x2e");
for(let attempt=0;attempt<maxWaitAttempts;attempt++){
if(shouldStopRegistration)return false;
const confirmBtn=_0x1039();
if(confirmBtn){
console.log(`[\ub9e4\ud06c\ub85c] '\ud655\uc778' \ubc84\ud2bc \uac10\uc9c0 (\uc2dc\ub3c4 ${attempt+1}/${maxWaitAttempts}) -> \uc815\ubc00 \ud074\ub9ad \uc2e4\ud589`);
await _0x103a(confirmBtn);
await _0x100c(300);
return true;
}
await _0x100c(200);
}
console.warn("[\ub9e4\ud06c\ub85c] \ud31d\uc5c5\x2f\ud558\ub2e8 \uc54c\ub9bc '\ud655\uc778' \ubc84\ud2bc \ubbf8\ubc1c\uc0dd (\uc790\ub3d9 \ub2eb\ud798 \ub610\ub294 \ud31d\uc5c5 \uc5c6\uc74c)");
return false;
}
function _0x103c(str){
const s=String(str||'');
const full=s.match(/(\d{4})\s*[.\/\-년]\s*(\d{1,2})\s*[.\/\-월]\s*(\d{1,2})/);
if(full)return parseInt(full[1],10)*10000+parseInt(full[2],10)*100+parseInt(full[3],10);
const m=s.match(/(\d{1,2})\s*[.\/\-월]\s*(\d{1,2})/);
if(!m)return Number.MAX_SAFE_INTEGER;
const mon=parseInt(m[1],10),day=parseInt(m[2],10);
if(!mon||mon>12||!day||day>31)return Number.MAX_SAFE_INTEGER;
const now=new Date();
const floor=new Date(now.getFullYear(),now.getMonth(),now.getDate()-60).getTime();
let year=now.getFullYear()+1;
for(const y of[now.getFullYear()-1,now.getFullYear(),now.getFullYear()+1]){
if(new Date(y,mon-1,day).getTime()>=floor){year=y;break;}
}
return year*10000+mon*100+day;
}
async function _0x103d(items,customMemo,mode='\x6a\x6f\x69\x6e',delayPreset='\x73\x61\x66\x65',stepPreset='\x68\x75\x6d\x61\x6e'){
if(isRegistrationRunning)return;
isRegistrationRunning=true;
shouldStopRegistration=false;
try{
await new Promise(r=>chrome.storage.local.set({golfmon_isRegistrationRunning:true},r));
}catch(e){}
const modeLabel=mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'?'\uc591\ub3c4\ub4f1\ub85d':(mode==='\x62\x6f\x74\x68'?'\uc870\uc778\u00b7\uc591\ub3c4 \ud1b5\ud569\ub4f1\ub85d':'\uc870\uc778\ub4f1\ub85d');
console.log(`\ud83d\ude80 [\uace8\ud504\ubaac ${modeLabel} \ub9e4\ud06c\ub85c \uc2dc\uc791] \ucd1d ${items.length}\uac74 (\ub2e8\uacc4\ubcc4 \uc18d\ub3c4: ${stepPreset}, \ud0c0\uc784 \uac04 \ub300\uae30: ${delayPreset})`);
chrome.runtime.sendMessage({type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x54\x41\x52\x54\x45\x44',total:items.length});
_0x100e({
title:`\uace8\ud504\ubaac ${modeLabel}`,
desc:`\ucd1d ${items.length}\uac74 \ub4f1\ub85d \uc2dc\uc791 \uc900\ube44 \uc911...`,
current:0,
total:items.length
});
for(let i=0;i<items.length;i++){
if(shouldStopRegistration){
console.log("\ud83d\uded1 \uc0ac\uc6a9\uc790\uc5d0 \uc758\ud574 \ub9e4\ud06c\ub85c\uac00 \uc911\ub2e8\ub418\uc5c8\uc2b5\ub2c8\ub2e4\x2e");
chrome.runtime.sendMessage({type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x54\x4f\x50\x50\x45\x44',current:i,total:items.length});
break;
}
const item=items[i];
const isItemTransfer=(item.roomType==='\uc591\ub3c4')||(!item.roomType&&mode==='\x74\x72\x61\x6e\x73\x66\x65\x72');
const itemModeLabel=isItemTransfer?'\uc591\ub3c4':'\uc870\uc778';
console.log(`\n================== [${i+1}/${items.length}] ${item.golf} (${item.date} ${item.time}) [${itemModeLabel}\ub4f1\ub85d] \uc2dc\uc791 ==================`);
chrome.runtime.sendMessage({
type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x50\x52\x4f\x47\x52\x45\x53\x53',
current:i+1,
total:items.length,
golf:item.golf,
date:item.date,
time:item.time,
fee:item.fee
});
try{
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
if(shouldStopRegistration)break;
if(!_0x1042()&&!_0x1016()&&!document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]')){
console.log(`[\ub9e4\ud06c\ub85c] [${i+1}/${items.length}] '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ud654\uba74\uc73c\ub85c \uc774\ub3d9\ud558\uc5ec \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc\uc73c\ub85c \uc2dc\uc791\ud569\ub2c8\ub2e4...`);
await _0x1045();
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}
await _0x101c();
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
if(shouldStopRegistration)break;
if(isItemTransfer){
await _0x101e();
}else{
await _0x101d();
}
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)break;
await _0x1021(item.region);
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)break;
await _0x1022();
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x62\x72\x6f\x77\x73\x65\x5f\x64\x72\x6f\x70\x64\x6f\x77\x6e',stepPreset));
if(shouldStopRegistration)break;
let __golfOk=await _0x1029(item.golf);
if(!__golfOk&&!shouldStopRegistration){
console.warn(`[\ub9e4\ud06c\ub85c] \uace8\ud504\uc7a5(${item.golf}) \uc120\ud0dd \uc2e4\ud328 -> \ub4dc\ub86d\ub2e4\uc6b4 \uc7ac\uc624\ud508 \ud6c4 \uc7ac\uc2dc\ub3c4`);
try{document.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:'\x45\x73\x63\x61\x70\x65',keyCode:27,bubbles:true}));}catch(e){}
await _0x100c(500);
await _0x1022();
await _0x100c(_0x1010('\x62\x72\x6f\x77\x73\x65\x5f\x64\x72\x6f\x70\x64\x6f\x77\x6e',stepPreset));
__golfOk=await _0x1029(item.golf);
}
if(shouldStopRegistration)break;
if(!__golfOk)throw new Error(`\uace8\ud504\uc7a5(${item.golf}) \uc120\ud0dd \uc2e4\ud328`);
await _0x100c(_0x1010('\x62\x72\x6f\x77\x73\x65\x5f\x64\x72\x6f\x70\x64\x6f\x77\x6e',stepPreset));
if(shouldStopRegistration)break;
let __dateOk=await _0x102a(item.date);
if(!__dateOk&&!shouldStopRegistration){
console.warn(`[\ub9e4\ud06c\ub85c] \ub0a0\uc9dc(${item.date}) \uc120\ud0dd \uc2e4\ud328 -> \ub2ec\ub825 \ub2eb\uace0 \uc7ac\uc2dc\ub3c4`);
try{document.dispatchEvent(new KeyboardEvent('\x6b\x65\x79\x64\x6f\x77\x6e',{key:'\x45\x73\x63\x61\x70\x65',keyCode:27,bubbles:true}));}catch(e){}
await _0x100c(500);
__dateOk=await _0x102a(item.date);
}
if(shouldStopRegistration)break;
if(!__dateOk)throw new Error(`\ub0a0\uc9dc(${item.date}) \uc120\ud0dd \uc2e4\ud328`);
await _0x100c(_0x1010('\x63\x61\x6c\x65\x6e\x64\x61\x72',stepPreset));
if(shouldStopRegistration)break;
await _0x102b(item.time);
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x74\x79\x70\x69\x6e\x67',stepPreset));
if(shouldStopRegistration)break;
await _0x102e(item.fee,item.isPrepaid);
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x74\x79\x70\x69\x6e\x67',stepPreset));
if(shouldStopRegistration)break;
if(item.isMeal){
const mealClicked=await _0x1030(true);
if(shouldStopRegistration)break;
if(mealClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)break;
}
}
const cadyClicked=await _0x1034(item.cady);
if(shouldStopRegistration)break;
if(cadyClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)break;
}
if(!isItemTransfer){
const conditionClicked=await _0x1035(item.condition||'\ubb34\uad00');
if(shouldStopRegistration)break;
if(conditionClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)break;
}
const peopleClicked=await _0x1036(/부부|커플|남여만|남녀만/.test(String(item.condition||''))?'\x32\uba85':(item.sizenum||'\x34\uc778'),2);
await __t82EnsureCoupleConsistent('\ub4f1\ub85d');
if(shouldStopRegistration)break;
if(peopleClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)break;
}
}
await _0x1037(item.memo||customMemo);
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x74\x79\x70\x69\x6e\x67',stepPreset));
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74',stepPreset));
if(shouldStopRegistration)break;
const __regWatch=_0x106a();
await _0x1038();
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
if(shouldStopRegistration)break;
await _0x103b();
await _0x100c(500);
const __regResult=await __regWatch.finish();
const __formStillOpen=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e'))
.some(el=>el.textContent.trim()==='\ub4f1\ub85d\ud558\uae30'&&el.offsetHeight>0);
if(__formStillOpen||__regResult.failed){
throw new Error(`\ub4f1\ub85d \uc2e4\ud328: ${__regResult.reason||'\ub4f1\ub85d \ud654\uba74\uc774 \ub2eb\ud788\uc9c0 \uc54a\uc74c (\ud544\uc218 \ud56d\ubaa9 \ub204\ub77d \ub610\ub294 \uace8\ud504\ubaac \uac70\uc808)'}`);
}
console.log(`\u2705 [${i+1}/${items.length}] ${item.golf} [${itemModeLabel}\ub4f1\ub85d] \uc644\ub8cc!`);
try{
const res=await new Promise(r=>chrome.storage.local.get(['\x63\x6f\x6d\x70\x6c\x65\x74\x65\x64\x49\x74\x65\x6d\x73'],r));
const list=(res&&Array.isArray(res.completedItems))?res.completedItems:[];
const entry={regId:item.regId,date:item.date,golf:item.golf,time:item.time};
if(!list.some(it=>it.regId===item.regId)){
list.push(entry);
}
await new Promise(r=>chrome.storage.local.set({completedItems:list},r));
}catch(e){}
chrome.runtime.sendMessage({
type:'\x49\x54\x45\x4d\x5f\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x55\x43\x43\x45\x53\x53',
platform:'\x67\x6f\x6c\x66\x6d\x6f\x6e',
regId:item.regId,
item:item,
current:i+1,
total:items.length
});
if(shouldStopRegistration)break;
if(i<items.length-1){
const cooldownMs=_0x1012(delayPreset||'\x73\x61\x66\x65');
const cooldownSec=(cooldownMs/1000).toFixed(1);
console.log(`\u23f3 \uc0ac\ub78c\ucc98\ub7fc \ubcf4\uc774\uae30 \uc704\ud574 \ubd88\uaddc\uce59\ud558\uac8c ${cooldownSec}\ucd08 \ub300\uae30 \ud6c4 \ub2e4\uc74c \uac74 \uc9c4\ud589...`);
chrome.runtime.sendMessage({
type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x57\x41\x49\x54\x49\x4e\x47',
current:i+1,
total:items.length,
waitSec:cooldownSec,
nextGolf:items[i+1]?.golf||''
});
await _0x100c(cooldownMs);
if(shouldStopRegistration)break;
}else{
await _0x100c(1000);
}
}catch(err){
console.error(`\u274c [${i+1}/${items.length}] ${item.golf} \ub4f1\ub85d \uc911 \uc624\ub958:`,err);
if(shouldStopRegistration)break;
try{
await _0x103b(3);
if(/\/(?:join|transfer)?write/i.test(window.location.href)){
await _0x106e();
await _0x100c(700);
}
}catch(e){}
if(!item.__t82Retried){
item.__t82Retried=true;
console.warn(`\ud83d\udd01 [${i+1}/${items.length}] ${item.golf} (${item.date} ${item.time}) 1\ud68c \uc7ac\uc2dc\ub3c4`);
i--;
continue;
}
console.warn(`\u23ed\ufe0f [${i+1}/${items.length}] ${item.golf} (${item.date} ${item.time}) \uc7ac\uc2dc\ub3c4 \ud6c4\uc5d0\ub3c4 \uc2e4\ud328 -> \uac74\ub108\ub700 (\uc644\ub8cc\ub85c \uae30\ub85d\ud558\uc9c0 \uc54a\uc74c)`);
if(i<items.length-1){
console.log("\u26a0\ufe0f \uc624\ub958 \ubc1c\uc0dd \ud6c4 \x33\ucd08 \ub300\uae30 \ud6c4 \ub2e4\uc74c \uac74 \uc9c4\ud589 \uc2dc\ub3c4\x2e\x2e\x2e");
await _0x100c(3000);
}
}
}
isRegistrationRunning=false;
try{
chrome.storage.local.set({golfmon_isRegistrationRunning:false});
}catch(e){}
if(shouldStopRegistration){
console.log(`\ud83d\uded1 [\uace8\ud504\ubaac ${modeLabel} \ub9e4\ud06c\ub85c \uc911\ub2e8\ub428]`);
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x53\x54\x4f\x50\x50\x45\x44',total:items.length});
chrome.runtime.sendMessage({type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x53\x54\x4f\x50\x50\x45\x44',total:items.length,platform:'\x67\x6f\x6c\x66\x6d\x6f\x6e'});
}else{
chrome.runtime.sendMessage({type:'\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',total:items.length});
chrome.runtime.sendMessage({type:'\x52\x45\x47\x49\x53\x54\x45\x52\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',total:items.length,platform:'\x67\x6f\x6c\x66\x6d\x6f\x6e'});
console.log(`\ud83c\udf89 [\uace8\ud504\ubaac ${modeLabel} \ub9e4\ud06c\ub85c \uc885\ub8cc]`);
}
}
async function _0x103e(maxAttempts=15){
console.log("[\ubcf5\uadc0] \ud31d\uc5c5\x2f\ud50c\ub85c\ud305 \ubaa8\ub2ec\uc5d0\uc11c '\ub0b4\uae00 \ubcf4\uae30' \x2f '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ud0d0\uc0c9 \ubc0f \ud074\ub9ad \uc2dc\ub3c4\x2e\x2e\x2e");
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const candidates=Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], \x2e\x71-\x62\x6f\x74\x74\x6f\x6d-\x73\x68\x65\x65\x74, \x2e\x71-\x6d\x65\x6e\x75, \x2e\x71-\x6c\x69\x73\x74, \x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e, \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const raw=(el.innerText||el.textContent||'').trim();
const clean=raw.replace(/[\s·•/]/g,'');
if(clean.includes('\ub4f1\ub85d')&&clean.includes('\ub0b4\uae00\ubcf4\uae30'))return false;
return clean==='\ub0b4\uae00\ubcf4\uae30'||
clean==='\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed'||
clean==='\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed'||
clean==='\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed'||
clean==='\ub0b4\uae00\uad00\ub9ac'||
(clean.startsWith('\ub0b4\uae00\ubcf4\uae30')&&clean.length<=8)||
(clean.includes('\ub0b4\uae00\ubcf4\uae30')&&!clean.includes('\ub4f1\ub85d'));
});
if(candidates.length>0){
candidates.sort((a,b)=>{
const childDiff=a.querySelectorAll('*').length-b.querySelectorAll('*').length;
if(childDiff!==0)return childDiff;
return(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight);
});
const leaf=candidates[0];
const target=leaf.closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||leaf;
console.log(`[\ubcf5\uadc0] \ud558\ub2e8 \ud50c\ub85c\ud305 '\ub0b4\uae00 \ubcf4\uae30' \ubc84\ud2bc \ubc1c\uacac (${target.tagName}, class=${target.className}) -> \ud074\ub9ad \uc2e4\ud589`);
target.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
const rect=target.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={clientX:cx,clientY:cy,bubbles:true,cancelable:true,view:window};
const topEl=document.elementFromPoint(cx,cy)||target;
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(60);
try{
topEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
topEl.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}catch(e){}
try{target.click();}catch(e){}
try{topEl.click();}catch(e){}
await _0x1013(target);
console.log("[\ubcf5\uadc0] '\ub0b4\uae00 \ubcf4\uae30' \ud074\ub9ad \uc644\ub8cc!");
return true;
}
await _0x100c(200);
}
console.warn("[\ubcf5\uadc0] '\ub0b4\uae00 \ubcf4\uae30' \ud56d\ubaa9\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
function _0x103f(){
const candidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x2e\x71-\x69\x74\x65\x6d, \x64\x69\x76, \x73\x70\x61\x6e, \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
if(el.closest('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72'))return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed'||
txt.includes('\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')||
txt.includes('\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')||
txt.includes('\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed')||
(txt.includes('\ub0b4\uac00\ub4f1\ub85d\ud55c')&&txt.includes('\uc0c1\ud488\ub0b4\uc5ed'))||
(txt.includes('\ub4f1\ub85d\ud55c')&&txt.includes('\uc0c1\ud488\ub0b4\uc5ed'));
});
if(candidates.length===0)return null;
candidates.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length);
const leaf=candidates[0];
return leaf.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x2e\x71-\x69\x74\x65\x6d, \x64\x69\x76')||leaf;
}
function _0x1040(){
if(isEditPage()||isDetailPage())return false;
if(_0x1042())return false;
const bodyTxt=document.body?(document.body.innerText||'').replace(/\s+/g,''):'';
if(bodyTxt.includes('\ucc1c\ud55c\ub9e4\ub2c8\uc800')||bodyTxt.includes('\uace8\ud504\ubaac\uc5d0\uc694\uccad')||bodyTxt.includes('\ud68c\uc6d0\uc815\ubcf4\uc218\uc815')||bodyTxt.includes('\ub85c\uadf8\uc544\uc6c3')){
return true;
}
const myPostsBtn=_0x103f();
if(myPostsBtn&&myPostsBtn.offsetHeight>0){
const catBtn=_0x105b();
const hasTabs=Boolean(document.querySelector('\x2e\x71-\x74\x61\x62\x73, [\x72\x6f\x6c\x65="\x74\x61\x62\x6c\x69\x73\x74"]'));
if(!catBtn&&!hasTabs){
return true;
}
}
return false;
}
function _0x1041(){
if(isEditPage()||isDetailPage())return false;
if(_0x1042())return false;
const bodyTxt=document.body?(document.body.innerText||'').replace(/\s+/g,''):'';
if(bodyTxt.includes('\ub4f1\ub85d\ud55c\uc591\ub3c4\uc218')||bodyTxt.includes('\ub4f1\ub85d\ud55c\uc870\uc778\uc218')||bodyTxt.includes('\ucd1d\ub4f1\ub85d\uac74\uc218')){
return true;
}
const regBtn=_0x1015();
if(regBtn&&regBtn.offsetHeight>0)return true;
return false;
}
function _0x1042(){
if(isEditPage()||isDetailPage())return false;
const headerEl=document.querySelector('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72');
const hTxt=(headerEl?headerEl.textContent:'').replace(/\s+/g,'');
if(hTxt.includes('\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed')||hTxt.includes('\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')||hTxt.includes('\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')){
return true;
}
if(window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x6d\x79-\x6c\x69\x73\x74')||window.location.href.includes('\x2f\x6d\x79-\x6c\x69\x73\x74'))return true;
const bodyTxt=document.body?(document.body.innerText||'').replace(/\s+/g,''):'';
const hasListTitle=bodyTxt.includes('\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed')||bodyTxt.includes('\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')||bodyTxt.includes('\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed');
const isMyPageExclusive=bodyTxt.includes('\ucc1c\ud55c\ub9e4\ub2c8\uc800')||bodyTxt.includes('\uace8\ud504\ubaac\uc5d0\uc694\uccad')||bodyTxt.includes('\ud68c\uc6d0\uc815\ubcf4\uc218\uc815');
if(hasListTitle&&!isMyPageExclusive){
return true;
}
if(bodyTxt.includes('\ub4f1\ub85d\ud55c\uc591\ub3c4\uc218')||bodyTxt.includes('\ub4f1\ub85d\ud55c\uc870\uc778\uc218')||bodyTxt.includes('\ucd1d\ub4f1\ub85d\uac74\uc218')){
return false;
}
const regBtn=_0x1015();
if(regBtn&&regBtn.offsetHeight>0)return false;
const catBtn=_0x105b();
const hasTabs=Boolean(document.querySelector('\x2e\x71-\x74\x61\x62\x73, [\x72\x6f\x6c\x65="\x74\x61\x62\x6c\x69\x73\x74"]'));
if(catBtn&&hasTabs){
return true;
}
return false;
}
function _0x1043(){
return _0x1042();
}
async function _0x1044(filterType='',tag='\ubaa9\ub85d'){
try{
if(isEditPage()||isDetailPage()){
await _0x106f(filterType);
await _0x100c(350);
}
if(_0x1042()&&!shouldStopRegistration){
console.log(`[${tag}] \ud544\ud130 \ucd08\uae30\ud654: \ubaa9\ub85d\uc5d0\uc11c \ub4a4\ub85c 1\ud68c \uc774\ub3d9 \ud6c4 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ub2e4\uc2dc \uc9c4\uc785`);
await _0x106e();
for(let w=0;w<20&&_0x1042();w++)await _0x100c(150);
await _0x100c(300);
}
}catch(e){
console.warn(`[${tag}] \ubaa9\ub85d \ub2e4\uc2dc \uc5f4\uae30 \uc911 \uc624\ub958 (\uae30\uc874 \ubc29\uc2dd\uc73c\ub85c \uacc4\uc18d)`,e);
}
if(shouldStopRegistration)return false;
return await _0x1045(filterType);
}
async function _0x1045(filterType=''){
console.log(`[\ubcf5\uadc0] '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \ud654\uba74 \ubcf5\uadc0 \uc2dc\ub3c4... (\ud544\ud130: ${filterType||'\uc720\uc9c0'})`);
if(_0x1042()){
console.log("[\ubcf5\uadc0] \uc774\ubbf8 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \ud654\uba74\uc5d0 \uc704\uce58\ud574 \uc788\uc2b5\ub2c8\ub2e4\x2e (\uc989\uc2dc \uc9c4\ud589)");
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
const regBtn=_0x1015();
if(regBtn||_0x1041()){
console.log("[\ubcf5\uadc0] \ubd80\ud0b9\ud504\ub77c\uc790(\x53\x63\x72\x65\x65\x6e \x41) \ud654\uba74 \uac10\uc9c0 -> '\ub4f1\ub85d \u00b7 \ub0b4\uae00\ubcf4\uae30' \ud074\ub9ad \ud6c4 \ud558\ub2e8 \ud50c\ub85c\ud305 '\ub0b4\uae00 \ubcf4\uae30' \uc5f0\ub3d9 \uc2dc\uc791!");
for(let attempt=0;attempt<3;attempt++){
if(shouldStopRegistration)return false;
const liveRegBtn=_0x1015();
if(liveRegBtn){
console.log(`[\ubcf5\uadc0] (${attempt+1}/3) '\ub4f1\ub85d \u00b7 \ub0b4\uae00\ubcf4\uae30' \ubc84\ud2bc \ud074\ub9ad \uc2e4\ud589...`);
await _0x1017(liveRegBtn);
await _0x100c(400);
}
const clickedFloating=await _0x103e(12);
if(clickedFloating){
for(let w=0;w<35;w++){
await _0x100c(150);
if(_0x1042()){
console.log("\u2705 [\ubcf5\uadc0] '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \uc9c4\uc785 \uc131\uacf5 (\ud50c\ub85c\ud305 '\ub0b4\uae00 \ubcf4\uae30' \uacbd\uc720)!");
await _0x100c(350);
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
}
await _0x100c(300);
}
}
for(let backStep=0;backStep<3&&(isEditPage()||isDetailPage()||window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77'));backStep++){
console.log(`[\ubcf5\uadc0] \uc218\uc815/\uc0c1\uc138 \ud654\uba74 \uac10\uc9c0 -> \ub4a4\ub85c\uac00\uae30 \uc2e4\ud589 (${backStep+1}/3)`);
await _0x106e();
await _0x100c(350);
if(_0x1042()){
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
let myPostsBtn=_0x103f();
if(myPostsBtn){
console.log("[\ubcf5\uadc0] \ub9c8\uc774\ud398\uc774\uc9c0 \uac10\uc9c0\x3a '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubc84\ud2bc \ud074\ub9ad \uc2e4\ud589");
myPostsBtn.scrollIntoView({block:'\x6e\x65\x61\x72\x65\x73\x74',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
myPostsBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
await _0x1013(myPostsBtn);
try{myPostsBtn.click();}catch(e){}
for(let w=0;w<35;w++){
await _0x100c(150);
if(_0x1042()){
console.log("[\ubcf5\uadc0] '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \uc9c4\uc785 \uc131\uacf5 (\ub9c8\uc774\ud398\uc774\uc9c0 \uacbd\uc720)!");
await _0x100c(350);
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
}
if(!_0x1042()){
console.log("[\ubcf5\uadc0] \ud558\ub2e8 '\ub9c8\uc774\ud398\uc774\uc9c0' \ud0ed \ud074\ub9ad \ud6c4 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \uc9c4\uc785 \uc2dc\ub3c4\x2e\x2e\x2e");
const myTabClicked=await _0x1019(8);
if(myTabClicked){
for(let w=0;w<25;w++){
await _0x100c(150);
myPostsBtn=_0x103f();
if(myPostsBtn&&myPostsBtn.offsetHeight>0)break;
}
if(myPostsBtn){
console.log("[\ubcf5\uadc0] \ub9c8\uc774\ud398\uc774\uc9c0 \ub0b4 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubc84\ud2bc \ud074\ub9ad \uc2e4\ud589");
await _0x100c(80);
await _0x1013(myPostsBtn);
try{myPostsBtn.click();}catch(e){}
for(let w=0;w<35;w++){
await _0x100c(150);
if(_0x1042()){
console.log("[\ubcf5\uadc0] '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \uc9c4\uc785 \uc131\uacf5 (\ud558\ub2e8 \ub9c8\uc774\ud398\uc774\uc9c0 \ud0ed \uacbd\uc720)!");
await _0x100c(350);
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
}
}
}
if(!_0x1042()){
console.log("[\ubcf5\uadc0] \ucd5c\uc885 \x66\x61\x6c\x6c\x62\x61\x63\x6b\x3a \ud558\ub2e8 '\ubd80\ud0b9' \ud0ed \ubcf5\uadc0 \ud6c4 \uc7ac\uc2dc\ub3c4\x2e\x2e\x2e");
await _0x1018(5);
await _0x100c(350);
const retryRegBtn=_0x1015();
if(retryRegBtn){
await _0x1017(retryRegBtn);
await _0x100c(350);
const ok=await _0x103e(10);
if(ok){
for(let w=0;w<30;w++){
await _0x100c(150);
if(_0x1042()){
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
}
}
}
return _0x1042();
}
function _0x1046(dateStr){
if(!dateStr)return'';
const clean=dateStr.toString().trim();
const m=clean.match(/(\d{1,2})(?=[^\d]*$)/);
if(m){
return parseInt(m[1],10).toString();
}
return'';
}
function _0x1047(dateStr){
if(!dateStr)return'';
const clean=dateStr.toString().trim();
const m=clean.match(/(?:^|[^\d])(\d{1,2})[./\-](\d{1,2})/);
if(m){
return parseInt(m[1],10).toString();
}
return'';
}
function _0x1048(dateStr){
if(!dateStr)return'';
const clean=dateStr.toString().trim();
const ymdM=clean.match(/(\d{4})[./\-](\d{1,2})[./\-](\d{1,2})/);
if(ymdM){
return`${ymdM[1]}-${ymdM[2].padStart(2,'\x30')}-${ymdM[3].padStart(2,'\x30')}`;
}
const mdM=clean.match(/(?:^|[^\d])(\d{1,2})[./\-](\d{1,2})/);
if(mdM){
const __k=_0x103c(`${mdM[1]}.${mdM[2]}`);
const year=(__k!==Number.MAX_SAFE_INTEGER)?Math.floor(__k/10000):new Date().getFullYear();
return`${year}-${mdM[1].padStart(2,'\x30')}-${mdM[2].padStart(2,'\x30')}`;
}
return'';
}
function _0x1049(){
try{const a=_0x1051().filter(c=>c.active);if(a.length===1)return a[0].month;}catch(e){}
const maxBottom=typeof _0x104b==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x104b():450;
const monthElements=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x6e\x61\x74\x69\x76\x65, \x2e\x71-\x73\x65\x6c\x65\x63\x74, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<0||r.top>maxBottom)return false;
if(r.left<0)return false;
const txt=(el.innerText||el.textContent||'').trim();
if(!txt||txt.length>25)return false;
return/(\d{1,2})\s*월/.test(txt);
});
if(monthElements.length>0){
monthElements.sort((a,b)=>{
const txtA=(a.innerText||a.textContent||'').trim().length;
const txtB=(b.innerText||b.textContent||'').trim().length;
if(txtA!==txtB)return txtA-txtB;
return(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight);
});
for(const el of monthElements){
const txt=(el.innerText||el.textContent||'').trim();
const m=txt.match(/(\d{1,2})\s*월/);
if(m)return parseInt(m[1],10).toString();
}
}
const cardDateElements=Array.from(document.querySelectorAll('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const txt=(el.innerText||el.textContent||'').trim();
return/\b(\d{1,2})\/(\d{1,2})\s*\(/.test(txt);
});
if(cardDateElements.length>0){
for(const el of cardDateElements){
const txt=(el.innerText||el.textContent||'').trim();
const m=txt.match(/\b(\d{1,2})\/(\d{1,2})\s*\(/);
if(m){
return parseInt(m[1],10).toString();
}
}
}
const urlDate=typeof _0x1055==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x1055():'';
if(urlDate){
const urlM=typeof _0x1047==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x1047(urlDate):'';
if(urlM)return urlM;
}
return'';
}
async function _0x104a(targetMonth){
if(!targetMonth)return true;
const cleanTargetMonth=parseInt(targetMonth,10).toString();
const maxBottom=typeof _0x104b==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x104b():450;
const curMonthCheck=_0x1049();
if(curMonthCheck===cleanTargetMonth){
console.log(`[\uc6d4\ubcc0\uacbd] \uc0c1\ub2e8 \uc6d4 (${cleanTargetMonth}\uc6d4) \uc774\ubbf8 \uc77c\uce58\ud568`);
return true;
}
let dialogEl=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], \x2e\x71-\x63\x61\x72\x64');
const isDialogAlreadyOpen=dialogEl&&dialogEl.innerText&&(dialogEl.innerText.includes('\uc120\ud0dd\ud558\uc138\uc694')||dialogEl.innerText.includes('\uc6d4'));
if(!isDialogAlreadyOpen){
const monthElements=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x73\x65\x6c\x65\x63\x74, \x2e\x71-\x66\x69\x65\x6c\x64, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<0||r.top>maxBottom)return false;
if(r.left<0)return false;
const txt=(el.innerText||el.textContent||'').trim();
if(!txt||txt.length>25)return false;
return/(\d{1,2})\s*월/.test(txt);
});
if(monthElements.length===0){
console.warn(`[\uc6d4\ubcc0\uacbd] \uc0c1\ub2e8\uc5d0\uc11c 'X\uc6d4' \ub4dc\ub86d\ub2e4\uc6b4 \uc694\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud568`);
return false;
}
monthElements.sort((a,b)=>{
const txtA=(a.innerText||a.textContent||'').trim().length;
const txtB=(b.innerText||b.textContent||'').trim().length;
if(txtA!==txtB)return txtA-txtB;
return(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight);
});
const currentMonthBtn=monthElements[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x73\x65\x6c\x65\x63\x74, \x2e\x71-\x66\x69\x65\x6c\x64')||monthElements[0];
console.log(`[\uc6d4\ubcc0\uacbd] \ud604\uc7ac \uc6d4 -> \ubaa9\ud45c \uc6d4(${cleanTargetMonth}\uc6d4) \ubaa8\ub2ec \uc5f4\uae30 \ud074\ub9ad \uc2e4\ud589...`);
await _0x1013(currentMonthBtn);
try{currentMonthBtn.click();}catch(e){}
await _0x100c(500);
}else{
console.log(`[\uc6d4\ubcc0\uacbd] '\uc120\ud0dd\ud558\uc138\uc694' \ubaa8\ub2ec\uc774 \uc774\ubbf8 \ud654\uba74\uc5d0 \uc5f4\ub824 \uc788\uc2b5\ub2c8\ub2e4. \uc989\uc2dc \uc120\ud0dd \uc9c4\ud589`);
}
const allItems=Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x2e\x71-\x69\x74\x65\x6d, \x2e\x71-\x6d\x65\x6e\x75 \x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"] \x64\x69\x76, \x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x64\x69\x76, \x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x6c\x69\x73\x74\x62\x6f\x78"] [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"], \x2e\x71-\x69\x74\x65\x6d, \x64\x69\x76, \x73\x70\x61\x6e, \x62\x75\x74\x74\x6f\x6e'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const t=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return new RegExp('^\x30?'+cleanTargetMonth+'\uc6d4').test(t);
});
if(allItems.length>0){
allItems.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
const clickT=allItems[0].closest('\x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"], \x6c\x61\x62\x65\x6c, \x62\x75\x74\x74\x6f\x6e, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||allItems[0];
console.log(`[\uc6d4\ubcc0\uacbd] \ubaa9\ud45c \uc6d4 [${cleanTargetMonth}\uc6d4] \ud56d\ubaa9 \ud074\ub9ad!`);
await _0x1013(clickT);
try{clickT.click();}catch(e){}
await _0x100c(350);
}else{
console.warn(`[\uc6d4\ubcc0\uacbd] \ub4dc\ub86d\ub2e4\uc6b4 \ubaa8\ub2ec\uc5d0\uc11c [${cleanTargetMonth}\uc6d4] \ud56d\ubaa9\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
}
const selectButtons=Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x64\x69\x61\x6c\x6f\x67 \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"] \x62\x75\x74\x74\x6f\x6e, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"] \x2e\x71-\x62\x74\x6e, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const t=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return t==='\uc120\ud0dd'||t==='\ud655\uc778'||t==='\uc644\ub8cc';
});
if(selectButtons.length>0){
const primaryBtn=selectButtons.find(el=>el.offsetWidth>80)||selectButtons[0];
console.log(`[\uc6d4\ubcc0\uacbd] \u2705 \ubaa8\ub2ec \ud558\ub2e8 [\uc120\ud0dd] \ud655\uc778 \ubc84\ud2bc \ud074\ub9ad! (\ud14d\uc2a4\ud2b8: ${primaryBtn.innerText.trim()})`);
await _0x1013(primaryBtn);
try{primaryBtn.click();}catch(e){}
await _0x100c(700);
}else{
console.warn(`[\uc6d4\ubcc0\uacbd] \ubaa8\ub2ec \ud558\ub2e8 [\uc120\ud0dd] \ud655\uc778 \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
}
const afterMonth=_0x1049();
if(afterMonth===cleanTargetMonth){
console.log(`[\uc6d4\ubcc0\uacbd] \u2705 \uc0c1\ub2e8 \uc6d4 (${cleanTargetMonth}\uc6d4) \uc804\ud658 \ubc0f \ubaa8\ub2ec \uc801\uc6a9 \uc644\ub8cc!`);
return true;
}
console.warn(`[\uc6d4\ubcc0\uacbd] UI \uc6d4 \ubcc0\uacbd \ud6c4\uc5d0\ub3c4 \uc0c1\ub2e8 \uc6d4\uc774 ${afterMonth||'\ubbf8\ud655\uc778'}\uc6d4 \uc0c1\ud0dc\uc784`);
return false;
}
function _0x104b(){
const cards=Array.from(document.querySelectorAll('\x2e\x71-\x63\x61\x72\x64, \x2e\x70\x72\x6f\x64\x75\x63\x74-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"]'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
return r.top>160&&r.width>180;
});
if(cards.length>0){
const minCardTop=Math.min(...cards.map(c=>c.getBoundingClientRect().top));
return Math.max(minCardTop-5,450);
}
return 550;
}
function _0x104c(){
const regionNames=['\uc804\uccb4','\uc778\ucc9c\uacbd\uc778','\uacbd\uae30\ubd81\ubd80','\uacbd\uae30\ub3d9\ubd80','\uacbd\uae30\ub0a8\ubd80','\ucda9\uccad','\uac15\uc6d0','\uc804\ub77c','\uacbd\uc0c1','\uc81c\uc8fc'];
const candidates=Array.from(document.querySelectorAll('\x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"], \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const txt=(el.innerText||el.textContent||'').trim();
return regionNames.includes(txt);
});
if(candidates.length>0){
const tops=candidates.map(el=>el.getBoundingClientRect().top).filter(t=>t>30&&t<450);
if(tops.length>0){
return Math.min(...tops);
}
}
return 260;
}
function _0x104d(el,cleanDay){
if(!el)return false;
const raw=(el.innerText||el.textContent||'').trim();
if(!raw)return false;
if(raw.includes('\x3a')||raw.includes('\uc6d0')||raw.includes('\ub9cc')||raw.includes('\ud640')||raw.includes('\uc870\uc778')||raw.includes('\uc591\ub3c4'))return false;
const tokens=raw.split(/[\s\n\r\t]+/).map(t=>t.trim()).filter(Boolean);
if(tokens.some(t=>t===cleanDay||t===`${cleanDay}\uc77c`)){
return true;
}
const nums=raw.match(/\d{1,2}/g);
if(nums&&nums.length===1&&parseInt(nums[0],10).toString()===cleanDay&&!/\d+\s*월/.test(raw)){
return true;
}
return false;
}
function _0x104e(el){
if(!el)return false;
const nodes=[el,...Array.from(el.querySelectorAll('*'))].filter(Boolean);
if(el.parentElement&&el.parentElement.offsetWidth>0&&el.parentElement.offsetWidth<=90&&el.parentElement.offsetHeight<=95){
nodes.push(el.parentElement);
}
for(const node of nodes){
const cls=(node.className&&typeof node.className==='\x73\x74\x72\x69\x6e\x67')?node.className:'';
if(cls.includes('\x62\x61-\x62\x6c\x61\x63\x6b')||cls.includes('\x62\x67-\x62\x6c\x61\x63\x6b')||cls.includes('\x62\x67-\x64\x61\x72\x6b')||cls.includes('\x62\x67-\x70\x72\x69\x6d\x61\x72\x79')||cls.includes('\x74\x65\x78\x74-\x77\x68\x69\x74\x65')){
return true;
}
if(cls.includes('\x61\x63\x74\x69\x76\x65')||cls.includes('\x73\x65\x6c\x65\x63\x74\x65\x64')||cls.includes('\x71-\x74\x61\x62--\x61\x63\x74\x69\x76\x65')||cls.includes('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')){
return true;
}
if(node.getAttribute&&node.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65'){
return true;
}
try{
const style=window.getComputedStyle(node);
const bg=style.backgroundColor||'';
if(bg&&!bg.includes('\x72\x67\x62\x61(')&&bg!=='\x74\x72\x61\x6e\x73\x70\x61\x72\x65\x6e\x74'&&bg!=='\x72\x67\x62(\x32\x35\x35, \x32\x35\x35, \x32\x35\x35)'){
const m=bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
if(m){
const r=parseInt(m[1],10),g=parseInt(m[2],10),b=parseInt(m[3],10);
if(r<80&&g<80&&b<80)return true;
if(b>120&&b>r+30&&b>g+30)return true;
}
}
}catch(e){}
}
return false;
}
function _0x104f(){
try{
const href=window.location.href||'';
if(href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77')||href.includes('\x2f\x6a\x6f\x69\x6e\x77\x72\x69\x74\x65')||href.includes('\x2f\x77\x72\x69\x74\x65'))return false;
if(isDetailPage()||isEditPage())return false;
const bodyTxt=(document.body&&document.body.innerText)||'';
if(/위약규정|상품정보/.test(bodyTxt)&&!/등록\s*상품\s*내역/.test(bodyTxt))return false;
return true;
}catch(e){return true;}
}
function _0x1050(el){
if(!el)return false;
const cands=[el,el.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c'),el.parentElement].filter(Boolean);
return cands.some(c=>{
const t=(c.innerText||c.textContent||'').replace(/\s+/g,'');
return t.length<=6&&/^[일월화수목금토]\d{1,2}$|^\d{1,2}[일월화수목금토]$/.test(t);
});
}
function _0x1051(){
const capRe=/^([일월화수목금토])(\d{1,2})$/;
let els=Array.from(document.querySelectorAll('\x2e\x73\x77\x69\x70\x65\x72-\x73\x6c\x69\x64\x65'))
.filter(e=>capRe.test((e.innerText||e.textContent||'').replace(/\s+/g,'')));
if(els.length===0){
els=Array.from(document.querySelectorAll('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x63\x6f\x6c'))
.filter(e=>!e.closest('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]')&&
capRe.test((e.innerText||e.textContent||'').replace(/\s+/g,'')));
els=els.filter(e=>!els.some(o=>o!==e&&o.contains(e)));
}
if(els.length===0)return[];
const days=els.map(e=>parseInt((e.innerText||e.textContent||'').replace(/\s+/g,'').match(capRe)[2],10));
const now=new Date();
const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
let bestMonth=now.getMonth()+1;
for(const off of[0,1,2]){
const d=new Date(today.getFullYear(),today.getMonth()+off,days[0]);
if(d.getDate()!==days[0])continue;
if(d.getTime()>=today.getTime()-86400000){bestMonth=d.getMonth()+1;break;}
}
try{
const q=_0x1055();
const qm=q&&q.match(/\d{4}-(\d{1,2})-(\d{1,2})/);
if(qm){
const qMonth=parseInt(qm[1],10),qDay=parseInt(qm[2],10);
const ai=els.findIndex((e,i)=>days[i]===qDay&&_0x104e(e));
if(ai>=0){
let m=qMonth;
for(let i=ai;i>0;i--){if(days[i]<days[i-1])m=(m+10)%12+1;}
bestMonth=m;
}
}
}catch(e){}
let month=bestMonth;
return els.map((e,i)=>{
if(i>0&&days[i]<days[i-1])month=(month%12)+1;
const clickEl=e.querySelector('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||e.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||e;
let active=false;
try{active=_0x104e(e)||(clickEl!==e&&_0x104e(clickEl));}catch(x){}
return{el:clickEl,month:String(month),day:String(days[i]),active};
});
}
function _0x1052(cleanDay,targetMonth){
if(!_0x104f()){
console.warn('[\ub0a0\uc9dc\uc120\ud0dd] \ubaa9\ub85d \ud654\uba74\uc774 \uc544\ub2d8 -> \ub0a0\uc9dc \ubc84\ud2bc \ud0d0\uc0c9 \uc0dd\ub7b5 (\uc0c1\uc138 \ud654\uba74 \uc22b\uc790 \uc624\ud074\ub9ad \ubc29\uc9c0)');
return null;
}
if(targetMonth){
const caps=_0x1051();
if(caps.length>0){
const dayStr=String(parseInt(cleanDay,10));
const hit=caps.find(c=>c.day===dayStr&&c.month===String(parseInt(targetMonth,10)));
if(!hit)console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \uc0c1\ub2e8 \ub0a0\uc9dc \ubc14(${caps[0].month}/${caps[0].day}~${caps[caps.length-1].month}/${caps[caps.length-1].day})\uc5d0 ${targetMonth}\uc6d4 ${dayStr}\uc77c \uc5c6\uc74c`);
return hit?hit.el:null;
}
}
const el=_0x1053(cleanDay);
if(el&&_0x1050(el))return el;
const dayNum=parseInt(cleanDay,10);
if(!isNaN(dayNum)){
const re=new RegExp('^[\uc77c\uc6d4\ud654\uc218\ubaa9\uae08\ud1a0]\x30?'+dayNum+'$');
const caps=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x2e\x63\x6f\x6c'))
.filter(e=>{
if(e.offsetHeight<=0||e.offsetWidth<=0||e.offsetWidth>120||e.offsetHeight>95)return false;
if(e.closest('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))return false;
return re.test((e.innerText||e.textContent||'').replace(/\s+/g,''));
});
if(caps.length>0){
caps.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
const cap=caps[0];
return cap.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c')||cap;
}
}
if(el)console.warn('[\ub0a0\uc9dc\uc120\ud0dd] \ucc3e\uc740 \uc694\uc18c\uac00 \ub0a0\uc9dc \ucea1\uc290(\uc694\uc77c+\uc22b\uc790)\uc774 \uc544\ub2d8 -> \ud074\ub9ad\ud558\uc9c0 \uc54a\uc74c\x3a',(el.innerText||'').trim().slice(0,20));
return null;
}
function _0x1053(cleanDay){
if(!cleanDay)return null;
const cleanDayNum=parseInt(cleanDay,10).toString();
const maxBottom=_0x104b();
const regionNames=['\uc804\uccb4','\uc778\ucc9c\uacbd\uc778','\uacbd\uae30\ubd81\ubd80','\uacbd\uae30\ub3d9\ubd80','\uacbd\uae30\ub0a8\ubd80','\ucda9\uccad','\uac15\uc6d0','\uc804\ub77c','\uacbd\uc0c1','\uc81c\uc8fc'];
console.log(`[\uac00\uaca9\uc218\uc815] \uc0c1\ub2e8 \ub0a0\uc9dc(${cleanDayNum}\uc77c) \ud0d0\uc0c9 \ubc94\uc704: Y=0px ~ ${maxBottom}px`);
const topElements=Array.from(document.querySelectorAll('*'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<0||r.bottom>maxBottom)return false;
if(r.width>120||r.height>90)return false;
const txt=(el.innerText||el.textContent||'').trim();
if(regionNames.includes(txt))return false;
return true;
});
const matched=topElements.filter(el=>_0x104d(el,cleanDayNum));
if(matched.length>0){
matched.sort((a,b)=>(a.offsetWidth*a.offsetHeight)-(b.offsetWidth*b.offsetHeight));
const leaf=matched[0];
const clickable=leaf.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c')||leaf;
return clickable;
}
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
let node;
while((node=walker.nextNode())){
const txt=node.textContent.trim();
if(txt===cleanDayNum||txt===`${cleanDayNum}\uc77c`){
const p=node.parentElement;
if(p&&p.offsetHeight>0){
const r=p.getBoundingClientRect();
if(r.top>=0&&r.bottom<=maxBottom){
const clickTarget=p.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c')||p;
return clickTarget;
}
}
}
}
for(const el of document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x2e\x63\x6f\x6c, \x64\x69\x76, \x73\x70\x61\x6e')){
if(el.offsetHeight<=0||el.offsetWidth<=0)continue;
const r=el.getBoundingClientRect();
if(r.top>=0&&r.top<=maxBottom){
const raw=(el.innerText||el.textContent||'').trim();
if(raw.includes('\x3a')||raw.includes('\uc6d0')||raw.includes('\ub9cc')||/\d+\s*월/.test(raw))continue;
if(regionNames.includes(raw))continue;
const lines=raw.split(/[\s\n\r]+/).filter(Boolean);
if(lines.length<=3&&lines.includes(cleanDayNum)){
return el.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c')||el;
}
}
}
const scrollContainers=Array.from(document.querySelectorAll('\x2e\x71-\x74\x61\x62\x73, \x2e\x71-\x74\x61\x62\x73\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x2e\x73\x63\x72\x6f\x6c\x6c, [\x63\x6c\x61\x73\x73*="\x73\x63\x72\x6f\x6c\x6c"], \x64\x69\x76'))
.filter(c=>{
if(c.offsetHeight<=0||c.offsetWidth<=0)return false;
const r=c.getBoundingClientRect();
return r.top>=0&&r.bottom<=maxBottom&&c.scrollWidth>c.clientWidth;
});
for(const sc of scrollContainers){
sc.scrollLeft=0;
for(const el of sc.querySelectorAll('*')){
if(_0x104d(el,cleanDayNum)){
return el.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c')||el;
}
}
sc.scrollLeft=sc.scrollWidth;
for(const el of sc.querySelectorAll('*')){
if(_0x104d(el,cleanDayNum)){
return el.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x6f\x6c')||el;
}
}
}
return null;
}
function _0x1054(){
const maxBottom=_0x104b();
const regionNames=['\uc804\uccb4','\uc778\ucc9c\uacbd\uc778','\uacbd\uae30\ubd81\ubd80','\uacbd\uae30\ub3d9\ubd80','\uacbd\uae30\ub0a8\ubd80','\ucda9\uccad','\uac15\uc6d0','\uc804\ub77c','\uacbd\uc0c1','\uc81c\uc8fc'];
const topElements=Array.from(document.querySelectorAll('*'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<0||r.bottom>maxBottom)return false;
if(r.width>120||r.height>90)return false;
const txt=(el.innerText||el.textContent||'').trim();
if(regionNames.includes(txt))return false;
return true;
});
for(const el of topElements){
if(_0x104e(el)){
const raw=(el.innerText||el.textContent||'').trim();
if(raw.includes('\x3a')||raw.includes('\uc6d0')||raw.includes('\ub9cc')||/\d+\s*월/.test(raw))continue;
const nums=raw.match(/(?:^|[^\d])(\d{1,2})(?=[^\d]|$)/);
if(nums&&nums[1]){
const val=parseInt(nums[1],10);
if(val>=1&&val<=31){
return val.toString();
}
}
}
}
return null;
}
function _0x1055(){
try{
const u=new URL(window.location.href);
const qDate=u.searchParams.get('\x71\x44\x61\x74\x65');
if(qDate)return qDate;
}catch(e){}
return null;
}
function _0x1056(){
try{
const u=new URL(window.location.href);
return u.searchParams.has('\x71\x44\x61\x74\x65')&&!u.searchParams.get('\x71\x44\x61\x74\x65');
}catch(e){return false;}
}
async function _0x1057(dateEl,attempt=0){
if(!dateEl)return false;
try{
dateEl.scrollIntoView({block:'\x6e\x65\x61\x72\x65\x73\x74',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
}catch(e){}
try{
dateEl.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
}catch(e){}
await _0x100c(40);
const targetEl=dateEl.closest('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||dateEl;
const dayM=(dateEl.innerText||dateEl.textContent||'').replace(/\s+/g,'').match(/(\d{1,2})\D*$/);
const day=dayM?String(parseInt(dayM[1],10)):'';
const isOn=()=>{
const q=_0x1055();
if(q)return Boolean(day)&&_0x1046(q)===day;
return!_0x1056()&&_0x104e(dateEl);
};
const waitOn=async()=>{
for(let w=0;w<12;w++){
if(isOn())return true;
await _0x100c(50);
}
return isOn();
};
console.log(`[\uac00\uaca9\uc218\uc815] \uc0c1\ub2e8 \ub0a0\uc9dc \ubc84\ud2bc \ud074\ub9ad \uc2e4\ud589 (${targetEl.tagName}, class=${targetEl.className}, \uc2dc\ub3c4=${attempt+1})`);
if(_0x104e(dateEl)&&isOn())return true;
try{targetEl.click();}catch(e){}
if(await waitOn())return true;
const leaf=dateEl.querySelector('\x2e\x62\x61-\x62\x6c\x61\x63\x6b, \x2e\x72\x6f\x75\x6e\x64\x65\x64-\x63\x69\x72\x63\x6c\x65, \x73\x70\x61\x6e, \x64\x69\x76');
if(leaf&&leaf!==targetEl){
try{leaf.click();}catch(e){}
await waitOn();
}
return true;
}
async function _0x1058(targetDateStr,maxAttempts=5){
if(!targetDateStr)return true;
const onPostScreen=()=>{
try{
return window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77')||isDetailPage()||isEditPage();
}catch(e){return false;}
};
if(onPostScreen()){
console.log('[\ub0a0\uc9dc\uc120\ud0dd] \uc544\uc9c1 \uae00 \uc0c1\uc138\x2f\uc218\uc815 \ud654\uba74 -> \ubaa9\ub85d\uc73c\ub85c \ub3cc\uc544\uc62c \ub54c\uae4c\uc9c0 \ub300\uae30\x2e\x2e\x2e');
for(let w=0;w<20&&onPostScreen();w++){
if(shouldStopRegistration||window.shouldStopRegistration)return false;
await _0x100c(150);
}
if(onPostScreen()){
console.warn('[\ub0a0\uc9dc\uc120\ud0dd] \ubaa9\ub85d \ud654\uba74\uc774 \uc544\ub2c8\uc5b4\uc11c \ub0a0\uc9dc \uc120\ud0dd\uc744 \uac74\ub108\ub700 (\uc0c1\uc138 \ud654\uba74 \uc22b\uc790 \uc624\ud074\ub9ad \ubc29\uc9c0)');
return false;
}
}
try{
window.scrollTo({top:0,left:0,behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
}catch(e){}
const targetMonth=_0x1047(targetDateStr);
const cleanDay=_0x1046(targetDateStr);
const targetYmd=_0x1048(targetDateStr);
if(!cleanDay){
console.warn(`[\ub0a0\uc9dc\uc120\ud0dd] \ub0a0\uc9dc \ud30c\uc2f1 \uc2e4\ud328 (\uc785\ub825: ${targetDateStr})`);
return true;
}
let curActiveMonth=_0x1049();
let curActiveDay=_0x1054();
let curUrlDate=_0x1055();
let curUrlMonth=curUrlDate?_0x1047(curUrlDate):'';
let curUrlDay=curUrlDate?_0x1046(curUrlDate):'';
const isUrlMatch=Boolean(curUrlDate&&(!targetMonth||curUrlMonth===targetMonth)&&curUrlDay===cleanDay);
const isScreenMatch=Boolean((!targetMonth||(curActiveMonth&&curActiveMonth===targetMonth))&&curActiveDay===cleanDay);
if(isUrlMatch||(!curUrlDay&&isScreenMatch&&!_0x1056())){
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \uc0c1\ub2e8 \ub0a0\uc9dc (${targetMonth?targetMonth+'\uc6d4 ':''}${cleanDay}\uc77c) \uc774\ubbf8 \ud65c\uc131\ud654 \ud655\uc778\ub428 (\ud654\uba74: ${curActiveMonth||'?'}\uc6d4 ${curActiveDay||'?'}\uc77c, URL: ${curUrlDate||'\ubbf8\ud45c\uc2dc'}) -> \uc911\ubcf5 \ud074\ub9ad \ubc29\uc9c0 (\uc0dd\ub7b5)`);
return true;
}
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \uc0c1\ub2e8 \ub0a0\uc9dc \uc77c\uce58 \uc120\ud0dd \uc2dc\ub3c4 -> \ubaa9\ud45c: [${targetMonth?targetMonth+'\uc6d4 ':''}${cleanDay}\uc77c] (\ud604\uc7ac \ud654\uba74: ${curActiveMonth||'?'}\uc6d4 ${curActiveDay||'?'}\uc77c, URL: ${curUrlDate||'\ubbf8\ud655\uc778'})`);
const existingTabInBar=_0x1052(cleanDay,targetMonth);
if(!existingTabInBar&&targetMonth&&curActiveMonth&&curActiveMonth!==targetMonth){
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \uc0c1\ub2e8 \ubc14\uc5d0 ${cleanDay}\uc77c \ubbf8\ud45c\uc2dc & \uc6d4 \ubd88\uc77c\uce58 (\ud604\uc7ac: ${curActiveMonth}\uc6d4 -> \ubaa9\ud45c: ${targetMonth}\uc6d4) -> \ub4dc\ub86d\ub2e4\uc6b4 \uc804\ud658 \uc2dc\ub3c4...`);
await _0x104a(targetMonth);
await _0x100c(400);
curActiveMonth=_0x1049();
}
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const dateEl=_0x1052(cleanDay,targetMonth);
if(dateEl){
const isAlreadyActive=_0x104e(dateEl);
curActiveMonth=_0x1049();
const monthMatches=!targetMonth||(curActiveMonth&&curActiveMonth===targetMonth);
if(isAlreadyActive&&isUrlMatch&&monthMatches){
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \uc0c1\ub2e8 \ub0a0\uc9dc (${targetMonth?targetMonth+'\uc6d4 ':''}${cleanDay}\uc77c) \uc774\ubbf8 \ud65c\uc131 \ud074\ub798\uc2a4 \ud655\uc778\ub428 -> \uc644\ub8cc`);
return true;
}
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] [${attempt+1}/${maxAttempts}] \uc0c1\ub2e8 \ub0a0\uc9dc (${cleanDay}\uc77c) \uc694\uc18c \ubc1c\uacac -> \uc815\ubc00 \ud074\ub9ad \uc2e4\ud589`);
await _0x1057(dateEl,attempt);
let verified=false;
for(let wait=0;wait<20;wait++){
await _0x100c(100);
const activeNow=_0x1054();
const activeMonthNow=_0x1049();
const urlNow=_0x1055();
const urlMonthNow=urlNow?_0x1047(urlNow):'';
const urlDayNow=urlNow?_0x1046(urlNow):'';
const monthOk=!targetMonth||(activeMonthNow&&activeMonthNow===targetMonth)||(urlMonthNow&&urlMonthNow===targetMonth);
const urlDayMatch=Boolean(urlDayNow===cleanDay&&(!targetMonth||urlMonthNow===targetMonth));
const screenDayMatch=Boolean(activeNow===cleanDay&&monthOk&&!_0x1056());
if(urlDayMatch||(screenDayMatch&&(!activeMonthNow||activeMonthNow===targetMonth))){
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \u2705 \uc0c1\ub2e8 \ub0a0\uc9dc (${targetMonth?targetMonth+'\uc6d4 ':''}${cleanDay}\uc77c) \ud65c\uc131\ud654 \uc131\uacf5 \ud655\uc778\ub428! (\ud654\uba74: ${activeMonthNow}\uc6d4 ${activeNow}\uc77c, URL: ${urlNow})`);
verified=true;
break;
}
}
if(verified){
await _0x100c(350);
return true;
}
if(attempt+1<maxAttempts){
console.warn(`[\ub0a0\uc9dc\uc120\ud0dd] \uc0c1\ub2e8 \ub0a0\uc9dc (${cleanDay}\uc77c) \ud074\ub9ad \ud6c4 \ubbf8\ubc18\uc601 -> ${attempt+2}\ud68c\ucc28 \uc7ac\uc2dc\ub3c4 \uc900\ube44...`);
}
}else{
console.warn(`[\ub0a0\uc9dc\uc120\ud0dd] [${attempt+1}/${maxAttempts}] \uc0c1\ub2e8 \ub0a0\uc9dc (${cleanDay}\uc77c) \uc694\uc18c\ub97c \ucc3e\uc9c0 \ubabb\ud568 (\ud574\ub2f9 \ub0a0\uc9dc \ub4f1\ub85d\uae00/\ud0ed \uc5c6\uc74c)`);
break;
}
await _0x100c(250);
}
const finalActiveDay=_0x1054();
const finalActiveMonth=_0x1049();
const finalUrlDate=_0x1055();
const finalUrlMonth=finalUrlDate?_0x1047(finalUrlDate):'';
const finalUrlDay=finalUrlDate?_0x1046(finalUrlDate):'';
if((finalUrlDay===cleanDay&&(!targetMonth||finalUrlMonth===targetMonth))||
(!_0x1056()&&finalActiveDay===cleanDay&&(!targetMonth||!finalActiveMonth||finalActiveMonth===targetMonth))){
console.log(`[\ub0a0\uc9dc\uc120\ud0dd] \u2705 \uc0c1\ub2e8 \ub0a0\uc9dc (${targetMonth?targetMonth+'\uc6d4 ':''}${cleanDay}\uc77c) \ucd5c\uc885 \ud655\uc778 \uc131\uacf5`);
return true;
}
console.warn(`[\ub0a0\uc9dc\uc120\ud0dd] \u26a0\ufe0f \uc0c1\ub2e8 \ub0a0\uc9dc (${cleanDay}\uc77c) \ud0ed\uc774 \uc5c6\uac70\ub098 \uc120\ud0dd \ubd88\uac00 (\ud654\uba74: ${finalActiveMonth||'?'}\uc6d4 ${finalActiveDay||'\ubbf8\ud655\uc778'}\uc77c) -> \ub4f1\ub85d\uae00 \uc5c6\uc74c \ucc98\ub9ac`);
return false;
}
async function _0x1059(targetDateStr,maxRetries=3){
if(!targetDateStr)return true;
const targetMonth=_0x1047(targetDateStr);
const targetDay=_0x1046(targetDateStr);
if(!targetDay)return true;
for(let w=0;w<30&&!_0x104f();w++){
if(shouldStopRegistration)return false;
await _0x100c(150);
}
if(!_0x104f()){
console.warn('[\ub0a0\uc9dc\ud655\uc778] \uc544\uc9c1 \ubaa9\ub85d \ud654\uba74\uc774 \uc544\ub2d8 -> \ubaa9\ub85d\uc73c\ub85c \ubcf5\uadc0 \ud6c4 \ub0a0\uc9dc \uc120\ud0dd');
try{await _0x106f();}catch(e){}
for(let w=0;w<30&&!_0x104f();w++){
if(shouldStopRegistration)return false;
await _0x100c(150);
}
if(!_0x104f())return false;
}
try{
window.scrollTo({top:0,left:0,behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65').forEach(el=>{if(el.scrollTop)el.scrollTop=0;});
}catch(e){}
await _0x100c(200);
let hasDateTab=Boolean(_0x1052(targetDay,targetMonth));
const initScreenMonth=_0x1049();
if(!hasDateTab&&targetMonth&&initScreenMonth&&initScreenMonth!==targetMonth){
console.log(`[\ub0a0\uc9dc\ud655\uc778] \uc0c1\ub2e8 \ubc14\uc5d0 ${targetDay}\uc77c \ubbf8\ud45c\uc2dc & \ud654\uba74 \uc6d4(${initScreenMonth}\uc6d4) != \ubaa9\ud45c \uc6d4(${targetMonth}\uc6d4) -> \uc6d4 \uc804\ud658 \uc2e4\ud589...`);
await _0x104a(targetMonth);
await _0x100c(400);
hasDateTab=Boolean(_0x1052(targetDay,targetMonth));
}
for(let w=0;w<16&&!hasDateTab;w++){
if(shouldStopRegistration)return false;
if(w>=4&&_0x1051().length>0)break;
await _0x100c(250);
hasDateTab=Boolean(_0x1052(targetDay,targetMonth));
}
if(!hasDateTab){
console.log(`[\ub0a0\uc9dc\ud655\uc778] \uc0c1\ub2e8 \ub0a0\uc9dc (${targetMonth?targetMonth+'\uc6d4 ':''}${targetDay}\uc77c) \ud0ed\uc774 \ubaa9\ub85d\uc5d0 \uc5c6\uc74c (\ud574\ub2f9 \ub0a0\uc9dc \ub4f1\ub85d\uae00 0\uac74 \uc0c1\ud0dc)`);
return false;
}
for(let r=0;r<maxRetries;r++){
if(shouldStopRegistration)return false;
const curScreenDay=_0x1054();
const curScreenMonth=_0x1049();
const curUrlDate=_0x1055();
const curUrlMonth=curUrlDate?_0x1047(curUrlDate):'';
const curUrlDay=curUrlDate?_0x1046(curUrlDate):'';
const urlMatches=Boolean(curUrlDay&&curUrlDay===targetDay&&(!targetMonth||curUrlMonth===targetMonth));
const screenMatches=Boolean(!_0x1056()&&curScreenDay&&curScreenDay===targetDay&&(!targetMonth||!curScreenMonth||curScreenMonth===targetMonth));
if(screenMatches||urlMatches){
return true;
}
console.log(`[\ub0a0\uc9dc\ud655\uc778] [${r+1}/${maxRetries}] \ud604\uc7ac \ud654\uba74/URL \ub0a0\uc9dc(\ud654\uba74:${curScreenMonth||'?'}\uc6d4 ${curScreenDay||'?'}\uc77c, URL:${curUrlDate||'\ubbf8\ud655\uc778'}) -> \ubaa9\ud45c \ub0a0\uc9dc(${targetMonth?targetMonth+'\uc6d4 ':''}${targetDay}\uc77c)\ub85c \uc804\ud658 \uc2e4\ud589...`);
await _0x1058(targetDateStr,5);
await _0x100c(350);
const postUrlDate=_0x1055();
const postUrlMonth=postUrlDate?_0x1047(postUrlDate):'';
const postUrlDay=postUrlDate?_0x1046(postUrlDate):'';
const postScreenDay=_0x1054();
const postScreenMonth=_0x1049();
if((!_0x1056()&&postScreenDay===targetDay&&(!targetMonth||!postScreenMonth||postScreenMonth===targetMonth))||
(postUrlDay===targetDay&&(!targetMonth||postUrlMonth===targetMonth))){
console.log(`[\ub0a0\uc9dc\ud655\uc778] \u2705 \ubaa9\ud45c \ub0a0\uc9dc(${targetMonth?targetMonth+'\uc6d4 ':''}${targetDay}\uc77c) \uc804\ud658 \ubc0f \ud65c\uc131\ud654 \uc131\uacf5 \ud655\uc778!`);
return true;
}
}
console.warn(`[\ub0a0\uc9dc\ud655\uc778] \u26a0\ufe0f \ubaa9\ud45c \ub0a0\uc9dc(${targetMonth?targetMonth+'\uc6d4 ':''}${targetDay}\uc77c) \uc804\ud658 \uc2dc\ub3c4 \uc644\ub8cc (\ud654\uba74:${_0x1049()||'?'}\uc6d4 ${_0x1054()||'\ubbf8\ud655\uc778'}\uc77c, URL:${_0x1055()||'\ubbf8\ud655\uc778'})`);
return false;
}
async function _0x105a(regionName){
if(!regionName)return true;
const cleanReg=regionName.trim();
if(!cleanReg)return true;
console.log(`[\uac00\uaca9\uc218\uc815] \uc9c0\uc5ed (${cleanReg}) \ud0ed \uc120\ud0dd \uc2dc\ub3c4...`);
const tabs=Array.from(document.querySelectorAll('\x2e\x71-\x74\x61\x62\x73 \x2e\x71-\x74\x61\x62, \x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"], \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76'))
.filter(el=>el.offsetHeight>0&&el.children.length<=2);
let regTab=tabs.find(t=>t.textContent.trim()===cleanReg);
if(!regTab){
const normTarget=cleanReg.replace(/[\s/]/g,'').replace(/^(충청|강원|전라|경상|제주)도$/,'$\x31');
regTab=tabs.find(t=>{
const normTab=t.textContent.trim().replace(/[\s/]/g,'').replace(/^(충청|강원|전라|경상|제주)도$/,'$\x31');
return Boolean(normTab&&(normTab===normTarget||normTab.includes(normTarget)||normTarget.includes(normTab)));
});
}
if(regTab){
const tabWrapper=regTab.closest('\x2e\x71-\x74\x61\x62, [\x72\x6f\x6c\x65="\x74\x61\x62"]')||regTab;
const isActive=tabWrapper.classList.contains('\x71-\x74\x61\x62--\x61\x63\x74\x69\x76\x65')||
tabWrapper.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65'||
regTab.classList.contains('\x71-\x74\x61\x62--\x61\x63\x74\x69\x76\x65')||
regTab.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65'||
regTab.classList.contains('\x74\x65\x78\x74-\x62\x6c\x61\x63\x6b')||
regTab.classList.contains('\x61\x63\x74\x69\x76\x65');
if(!isActive){
console.log(`[\uac00\uaca9\uc218\uc815] \uc9c0\uc5ed \ud0ed (${cleanReg}) \uc989\uc2dc \ud074\ub9ad \uc2e4\ud589`);
const clickTarget=regTab.closest('\x2e\x71-\x74\x61\x62, \x62\x75\x74\x74\x6f\x6e, [\x72\x6f\x6c\x65="\x74\x61\x62"]')||regTab;
await _0x1013(clickTarget);
try{clickTarget.click();}catch(e){}
await _0x100c(350);
}else{
console.log(`[\uac00\uaca9\uc218\uc815] \uc9c0\uc5ed \ud0ed (${cleanReg}) \uc774\ubbf8 \uc120\ud0dd\ub428`);
}
}else{
console.warn(`[\uac00\uaca9\uc218\uc815] \uc9c0\uc5ed \ud0ed (${cleanReg})\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\ud1b5\uacfc)`);
}
return true;
}
function _0x105b(){
const allBtns=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x64\x69\x76'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
if(el.closest('\x2e\x71-\x63\x61\x72\x64, \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x2e\x71-\x69\x74\x65\x6d'))return false;
const r=el.getBoundingClientRect();
if(r.top<80||r.top>350)return false;
if(el.closest('\x2e\x71-\x74\x61\x62\x73, [\x72\x6f\x6c\x65="\x74\x61\x62"], [\x72\x6f\x6c\x65="\x74\x61\x62\x6c\x69\x73\x74"]'))return false;
return true;
});
const golfBtn=allBtns.find(el=>{
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\uace8\ud504\uc7a5'||txt.startsWith('\uace8\ud504\uc7a5');
});
if(golfBtn){
const gClick=golfBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||golfBtn;
const gRect=gClick.getBoundingClientRect();
const leftPills=allBtns.filter(el=>{
if(el===gClick||el.contains(gClick)||gClick.contains(el))return false;
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(Math.abs(r.top-gRect.top)>25)return false;
if(r.right>gRect.left+5)return false;
if(r.width>140||r.height>65)return false;
return true;
});
if(leftPills.length>0){
leftPills.sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right);
return leftPills[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||leftPills[0];
}
}
const categoryPills=allBtns.filter(el=>{
const r=el.getBoundingClientRect();
if(r.left>window.innerWidth*0.45)return false;
if(r.width>140||r.height>65)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\uc804\uccb4'||txt==='\uc591\ub3c4'||txt==='\uc870\uc778'||
txt.startsWith('\uc804\uccb4')||txt.startsWith('\uc591\ub3c4')||txt.startsWith('\uc870\uc778');
});
if(categoryPills.length>0){
categoryPills.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
return categoryPills[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||categoryPills[0];
}
return null;
}
function _0x105c(){
const pills=Array.from(document.querySelectorAll('\x64\x69\x76[\x63\x6c\x61\x73\x73*="\x72\x6f\x75\x6e\x64\x65\x64-\x6d\x64"], \x62\x75\x74\x74\x6f\x6e[\x63\x6c\x61\x73\x73*="\x72\x6f\x75\x6e\x64\x65\x64-\x6d\x64"]')).filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
if(el.closest('\x2e\x71-\x63\x61\x72\x64, \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x2e\x71-\x69\x74\x65\x6d, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, \x2e\x71-\x74\x61\x62\x73, [\x72\x6f\x6c\x65="\x74\x61\x62\x6c\x69\x73\x74"]'))return false;
if(el.querySelector('[\x63\x6c\x61\x73\x73*="\x72\x6f\x75\x6e\x64\x65\x64-\x6d\x64"]'))return false;
const r=el.getBoundingClientRect();
return r.top>=80&&r.top<=400&&r.width>=30&&r.width<=260&&r.height<=65;
});
if(pills.length<2)return null;
pills.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
const cat=pills.find(el=>/^(전체|조인|양도)$/.test((el.innerText||el.textContent||'').trim().replace(/\s+/g,'')));
if(!cat)return null;
const cr=cat.getBoundingClientRect();
const row=pills.filter(el=>el!==cat&&Math.abs(el.getBoundingClientRect().top-cr.top)<=12&&el.getBoundingClientRect().left>=cr.right-2)
.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
return row[0]||null;
}
async function _0x105d(){
try{
const pill=_0x105c();
if(!pill)return false;
const txt=(pill.innerText||pill.textContent||'').trim().replace(/\s+/g,'');
if(!txt||txt==='\uace8\ud504\uc7a5')return false;
console.log(`[\ud544\ud130] \uace8\ud504\uc7a5 \ud544\ud130\uac00 [${txt}]\ub85c \uac78\ub824 \uc788\uc74c -> \ucd08\uae30\ud654`);
const openDlg=()=>Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67')).find(d=>d.offsetHeight>0&&Array.from(d.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e')).some(b=>(b.textContent||'').trim()==='\ucd08\uae30\ud654'));
pill.click();
let dlg=null;
for(let i=0;i<15&&!dlg;i++){await _0x100c(120);dlg=openDlg();}
if(!dlg){console.warn('[\ud544\ud130] \uace8\ud504\uc7a5 \uc120\ud0dd\ucc3d\uc774 \uc5f4\ub9ac\uc9c0 \uc54a\uc74c (\ud1b5\uacfc)');return false;}
const btn=t=>Array.from(dlg.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e')).find(b=>(b.textContent||'').trim()===t);
const reset=btn('\ucd08\uae30\ud654');
if(reset)reset.click();
await _0x100c(400);
if(document.body.contains(dlg)&&dlg.offsetHeight>0){
const ok=btn('\uc120\ud0dd');
if(ok)ok.click();
await _0x100c(400);
}
for(let i=0;i<10;i++){const p=_0x105c();const t=p?(p.innerText||p.textContent||'').trim().replace(/\s+/g,''):'';if(!p||t==='\uace8\ud504\uc7a5')break;await _0x100c(150);}
await _0x100c(500);
return true;
}catch(e){console.warn('[\ud544\ud130] \uace8\ud504\uc7a5 \ud544\ud130 \ucd08\uae30\ud654 \uc2e4\ud328',e);return false;}
}
function _0x105e(){
try{
const b=_0x105b();
if(!b)return'';
const s=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'');
if(s.startsWith('\uc804\uccb4'))return'\uc804\uccb4';
if(s.includes('\uc870\uc778'))return'\uc870\uc778';
if(s.includes('\uc591\ub3c4'))return'\uc591\ub3c4';
}catch(e){}
return'';
}
async function _0x105f(targetType){
if(!targetType||(targetType!=='\uc591\ub3c4'&&targetType!=='\uc870\uc778'&&targetType!=='\uc804\uccb4'))return false;
await _0x105d();
console.log(`[\ud544\ud130] \uad6c\ubd84(\uc591\ub3c4/\uc870\uc778/\uc804\uccb4) \ud544\ud130 \ud655\uc778 -> \ubaa9\ud45c: [${targetType}]`);
let categoryBtn=null;
for(let attempt=0;attempt<15;attempt++){
categoryBtn=_0x105b();
if(categoryBtn)break;
await _0x100c(200);
}
if(!categoryBtn){
console.warn("[\ud544\ud130] \uad6c\ubd84 \ud544\ud130 \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\ud1b5\uacfc)");
return false;
}
const curTxt=(categoryBtn.innerText||categoryBtn.textContent||'').trim().replace(/\s+/g,'');
console.log(`[\ud544\ud130] \ud604\uc7ac \uad6c\ubd84 \ud544\ud130 \uc0c1\ud0dc: [${curTxt}] (\ubaa9\ud45c: [${targetType}])`);
const isTargetAll=targetType==='\uc804\uccb4';
const curIsAll=curTxt==='\uc804\uccb4'||curTxt.startsWith('\uc804\uccb4');
if(isTargetAll&&curIsAll){
console.log(`[\ud544\ud130] \uad6c\ubd84 \ud544\ud130\uac00 \uc774\ubbf8 [\uc804\uccb4]\ub85c \uc124\uc815\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4. (\uc720\uc9c0)`);
return true;
}
if(!isTargetAll&&curTxt.includes(targetType)&&!curIsAll){
console.log(`[\ud544\ud130] \uad6c\ubd84 \ud544\ud130\uac00 \uc774\ubbf8 [${targetType}]\ub85c \uc124\uc815\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4. (\uc720\uc9c0)`);
return true;
}
console.log(`[\ud544\ud130] \uad6c\ubd84 \ud544\ud130 \ubc84\ud2bc \ud074\ub9ad -> \uc120\ud0dd \ubaa8\ub2ec \uc624\ud508`);
categoryBtn.scrollIntoView({block:'\x6e\x65\x61\x72\x65\x73\x74',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
categoryBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
await _0x1013(categoryBtn);
await _0x100c(140);
const isPopupOpen=()=>Boolean(document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74([\x73\x74\x79\x6c\x65*="\x64\x69\x73\x70\x6c\x61\x79\x3a \x6e\x6f\x6e\x65"]), \x2e\x71-\x62\x6f\x74\x74\x6f\x6d-\x73\x68\x65\x65\x74, \x2e\x71-\x6d\x65\x6e\x75, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], [\x72\x6f\x6c\x65="\x6c\x69\x73\x74\x62\x6f\x78"]'));
if(!isPopupOpen()){
try{categoryBtn.click();}catch(e){}
await _0x100c(140);
}
for(let w=0;w<10;w++){
await _0x100c(120);
const dialog=document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74([\x73\x74\x79\x6c\x65*="\x64\x69\x73\x70\x6c\x61\x79\x3a \x6e\x6f\x6e\x65"]), \x2e\x71-\x62\x6f\x74\x74\x6f\x6d-\x73\x68\x65\x65\x74, \x2e\x71-\x6d\x65\x6e\x75, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], [\x72\x6f\x6c\x65="\x6c\x69\x73\x74\x62\x6f\x78"]');
if(!dialog&&w<3)continue;
const searchScope=dialog||document.body;
const options=Array.from(searchScope.querySelectorAll('\x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"], \x62\x75\x74\x74\x6f\x6e, \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
if(!dialog){
if(el.closest('\x2e\x71-\x63\x61\x72\x64, \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x2e\x71-\x74\x61\x62\x73, [\x72\x6f\x6c\x65="\x74\x61\x62\x6c\x69\x73\x74"]'))return false;
if(el===categoryBtn||categoryBtn.contains(el))return false;
}
const t=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return t===targetType;
});
if(options.length>0){
const leaf=options.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
const opt=leaf.closest('\x2e\x71-\x69\x74\x65\x6d, [\x72\x6f\x6c\x65="\x6f\x70\x74\x69\x6f\x6e"], \x62\x75\x74\x74\x6f\x6e, \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||leaf;
opt.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
await _0x1013(opt);
await _0x100c(120);
const afterTxt=(categoryBtn.innerText||categoryBtn.textContent||'').trim().replace(/\s+/g,'');
if(!afterTxt.includes(targetType)){
try{opt.click();}catch(e){}
}
console.log(`[\ud544\ud130] \ubaa8\ub2ec \ub0b4 [${targetType}] \ud074\ub9ad \uc644\ub8cc!`);
await _0x100c(350);
return true;
}
}
console.warn(`[\ud544\ud130] \uad6c\ubd84 \ud544\ud130 \ubaa8\ub2ec \ub0b4\uc5d0\uc11c [${targetType}] \uc635\uc158\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
return false;
}
function _0x1060(str){
let s=(str||'').toLowerCase();
s=s.replace(/골프클럽\s*q|골프클럽\s*큐|안성\s*q|안성\s*큐/gi,'\uace8\ud504\ud074\ub7fd\x71');
s=s.replace(/(?:비에이비스타|비에이|ba\s*vista)\s*[\(\[]?\s*(?:p(?:9|\d+)?|퍼블릭|대중제)\s*[\)\]]?|(?:비에이비스타|비에이)p(?:9|\d+)?/gi,'\x23\x23\x23\x42\x41\x50\x55\x42\x54\x4f\x4b\x45\x4e\x23\x23\x23')
.replace(/(?:비에이비스타|비에이|ba\s*vista)\s*[\(\[]?\s*(?:회원제|정규)?\s*[\)\]]?(?:\s*(?:cc|gc))?/gi,'\x23\x23\x23\x42\x41\x4d\x45\x4d\x54\x4f\x4b\x45\x4e\x23\x23\x23')
.replace(/###BAPUBTOKEN###/g,'\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0\x70')
.replace(/###BAMEMTOKEN###/g,'\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0')
.replace(/떼제베\s*(?:cc|gc|골프클럽|골프장|컨트리클럽)?\s*[\(\[]?\s*(?:서남(?:서)?|누리\s*[\/,·]?\s*가람)(?:\s*코스)?\s*[\)\]]?/gi,'\ub5bc\uc81c\ubca0\uc11c\ub0a8')
.replace(/떼제베\s*(?:cc|gc|골프클럽|골프장|컨트리클럽)?\s*[\(\[]?\s*(?:동북(?:동)?|한울\s*[\/,·]?\s*마루)(?:\s*코스)?\s*[\)\]]?/gi,'\ub5bc\uc81c\ubca0\ub3d9\ubd81')
.replace(/떼제베(?!서남|동북)/g,'\ub5bc\uc81c\ubca0\uc11c\ub0a8');
s=s.replace(/(?:알펜시아|알펜)\s*700(?:\s*[\(\[]?(?:대중제|퍼블릭|gc|cc)?[\)\]]?)?/gi,'\x23\x23\x23\x41\x4c\x50\x45\x4e\x37\x30\x30\x23\x23\x23')
.replace(/(?:알펜시아|알펜)\s*[\(\[]?\s*(?:명문|회원제)?\s*[\)\]]?(?:\s*(?:cc|gc))?/gi,'\x23\x23\x23\x41\x4c\x50\x45\x4e\x4d\x45\x4d\x4f\x4f\x4e\x23\x23\x23')
.replace(/###ALPEN700###/g,'\uc54c\ud39c\uc2dc\uc544\x37\x30\x30')
.replace(/###ALPENMEMOON###/g,'\uc54c\ud39c\uc2dc\uc544\uba85\ubb38');
s=s.replace(/엠스클럽\s*(?:의성)?/gi,'\x23\x23\x23\x4d\x53\x43\x4c\x55\x42\x55\x49\x53\x45\x4f\x4e\x47\x23\x23\x23')
.replace(/엠스\s*의성/gi,'\x23\x23\x23\x4d\x53\x43\x4c\x55\x42\x55\x49\x53\x45\x4f\x4e\x47\x23\x23\x23');
s=s.replace(/남양주\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ub0a8\uc591\uc8fc');
s=s.replace(/보령베이스\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ubcf4\ub839\ubca0\uc774\uc2a4')
.replace(/보령\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ubcf4\ub839\ubca0\uc774\uc2a4');
s=s.replace(/더반\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ub354\ubc18')
.replace(/빅토리아\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ube45\ud1a0\ub9ac\uc544')
.replace(/링크나인\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ub9c1\ud06c\ub098\uc778')
.replace(/한림안성\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\ud55c\ub9bc\uc548\uc131')
.replace(/스프링베일\s*(?:cc|gc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\uc2a4\ud504\ub9c1\ubca0\uc77c')
.replace(/글렌로스\s*(?:cc)?(?:\s*[\(\[]?\s*(?:9홀(?:\s*[x*X]\s*2)?|p9|p18|18홀|퍼블릭)\s*[\)\]]?)?/gi,'\uae00\ub80c\ub85c\uc2a4')
.replace(/아세코\s*(?:밸리)?(?:\s*[\(\[]?(?:시흥|9홀|p9)?[\)\]]?)?/gi,'\uc544\uc138\ucf54')
.replace(/동서울\s*(?:cc)?(?:\s*[\(\[]?(?:구\s*)?레스피아(?:\s*\(?p?\d+\)?)?[\)\]]?)?(?:\s*[\(\[]?\s*(?:9홀|10홀|p9|p10|18홀)\s*[\)\]]?)?/gi,'\ub3d9\uc11c\uc6b8')
.replace(/(?:코브스윙\s*[\(\[]?\s*(?:구\s*)?참밸리(?:cc)?[\)\]]?|참밸리|코브스윙)/gi,'\ucf54\ube0c\uc2a4\uc719\ucc38\ubc38\ub9ac')
.replace(/(?:모카\s*[\(\[]?\s*(?:구\s*[.:]?)?\s*세일(?:cc)?[\)\]]?|세일|모카)/gi,'\ubaa8\uce74\uc138\uc77c')
.replace(/소피아그린\s*(?:cc)?(?:\s*[\(\[]?제휴특별가[\)\]]?)?/gi,'\uc18c\ud53c\uc544\uadf8\ub9b0');
s=s.replace(/(?:클럽\s*72|club\s*72)\s*(?:cc|gc)?\s*[\(\[]?\s*(?:오션|ocean)(?:\s*코스)?\s*[\)\]]?|(?:클럽\s*72|club\s*72)\s*(?:cc|gc)?\s*(?:오션|ocean)|클오|오션\s*코스|(?<![가-힣a-z0-9])오션(?!\s*(?:힐스|비치|힐|포레|뷰|드라이브|블루))(?![가-힣a-z0-9])/gi,'@@\x43\x37\x32\x4f\x43\x45\x41\x4e@@')
.replace(/(?:클럽\s*72|club\s*72)\s*(?:cc|gc)?\s*[\(\[]?\s*(?:하늘|sky)(?:\s*코스)?\s*[\)\]]?|(?:클럽\s*72|club\s*72)\s*(?:cc|gc)?\s*(?:하늘|sky)|클하/gi,'@@\x43\x37\x32\x53\x4b\x59@@')
.replace(/(?:클럽\s*72|club\s*72)\s*(?:cc|gc)?\s*[\(\[]?\s*(?:레이크\s*[\/&,·\s]?\s*클래식|클래식\s*[\/&,·\s]?\s*레이크|레\s*[\/&,·\s]?\s*클|클\s*[\/&,·\s]?\s*레|레이크|클래식|lake\s*[\/&,·\s]?\s*classic|classic\s*[\/&,·\s]?\s*lake|lake|classic)\s*[\)\]]?/gi,'@@\x43\x37\x32\x4c\x41\x4b\x45\x43\x4c\x41\x53\x53\x49\x43@@')
.replace(/(?:레이크\s*[\/&,·\s]?\s*클래식|클래식\s*[\/&,·\s]?\s*레이크|레\s*[\/&,·\s]?\s*클)/gi,'@@\x43\x37\x32\x4c\x41\x4b\x45\x43\x4c\x41\x53\x53\x49\x43@@')
.replace(/(?:클럽\s*72|club\s*72)\s*(?:cc|gc)?/gi,'@@\x43\x37\x32\x4c\x41\x4b\x45\x43\x4c\x41\x53\x53\x49\x43@@');
s=s.replace(/@@C72OCEAN@@/g,'\ud074\ub7fd\x37\x32\uc624\uc158')
.replace(/@@C72SKY@@/g,'\ud074\ub7fd\x37\x32\ud558\ub298')
.replace(/@@C72LAKECLASSIC@@/g,'\ud074\ub7fd\x37\x32\ub808\uc774\ud06c\ud074\ub798\uc2dd');
s=s.replace(/\(?\s*p?\d+\s*홀(?:\s*[x*]\s*\d+)?\s*\)?/gi,'')
.replace(/\(?\s*p\d+\s*\)?/gi,'')
.replace(/\(\s*p\s*\)/gi,'');
s=s.replace(/cc|gc|골프장|골프클럽|골프코스/gi,'');
s=s.replace(/club\s*d/gi,'\ud074\ub7fd\ub514')
.replace(/\bclub\b/gi,'\ud074\ub7fd')
.replace(/###MSCLUBUISEONG###/g,'\uc5e0\uc2a4\ud074\ub7fd\uc758\uc131')
.replace(/route\s*52/gi,'\ub8e8\ud2b8\x35\x32')
.replace(/route/gi,'\ub8e8\ud2b8')
.replace(/spring/gi,'\uc2a4\ud504\ub9c1')
.replace(/orange/gi,'\uc624\ub80c\uc9c0')
.replace(/smart/gi,'\uc2a4\ub9c8\ud2b8')
.replace(/pine/gi,'\ud30c\uc778')
.replace(/lake/gi,'\ub808\uc774\ud06c')
.replace(/hill/gi,'\ud790')
.replace(/valley/gi,'\ubc38\ub9ac')
.replace(/벨리/g,'\ubc38\ub9ac')
.replace(/골프존카운티/g,'\uace8\ud504\uc874')
.replace(/golfzon/gi,'\uace8\ud504\uc874');
s=s.replace(/[^a-z0-9가-힣]/g,'');
return s;
}
async function _0x1061(el,customX=null,customY=null){
if(!el)return;
const rect=el.getBoundingClientRect();
const x=customX!==null?customX:(rect.left+rect.width/2);
const y=customY!==null?customY:(rect.top+rect.height/2);
const opts={
bubbles:true,
cancelable:true,
view:window,
clientX:x,
clientY:y,
buttons:1,
pointerId:1,
pointerType:'\x6d\x6f\x75\x73\x65',
isPrimary:true
};
try{
el.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x6f\x76\x65\x72',opts));
el.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x65\x6e\x74\x65\x72',opts));
el.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
}catch(e){}
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x65\x6e\x74\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x6f\x76\x65\x72',opts));
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
await _0x100c(40);
try{el.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));}catch(e){}
el.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
el.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
try{el.click();}catch(e){}
}
function _0x1062(cardEl,rawTxt=''){
const text=(rawTxt||cardEl.innerText||cardEl.textContent||'').toLowerCase();
const badgeElements=Array.from(cardEl.querySelectorAll('\x2e\x71-\x62\x61\x64\x67\x65, [\x63\x6c\x61\x73\x73*="\x62\x61\x64\x67\x65"], \x2e\x71-\x63\x68\x69\x70, \x73\x70\x61\x6e, \x64\x69\x76'))
.filter(el=>el.offsetHeight>0&&el.children.length<=1);
let hasTransferBadge=false;
let hasJoinBadge=false;
let hasJoinChip=false;
let hasTransferTag=false;
for(const b of badgeElements){
const bTxt=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'');
if(/^양도\d*건?$/.test(bTxt)||bTxt==='\uc591\ub3c4'){
hasTransferBadge=true;
}
if(/^조인\d*건?$/.test(bTxt)||bTxt==='\uc870\uc778'){
hasJoinBadge=true;
}
if(/부부|커플|[남여]성|\d명/.test(bTxt)){
hasJoinChip=true;
}
if(/4인필수|4인|1팀/.test(bTxt)){
hasTransferTag=true;
}
}
const textHasTransferBadge=/양도\s*\d*\s*건/.test(text);
const textHasJoinBadge=/조인\s*\d*\s*건/.test(text);
const textHasJoinChip=/부부|커플|\d+명|남성|여성/.test(text);
const textHasTransferTag=/4인\s*필수|4인필수/.test(text);
const isTransfer=hasTransferBadge||textHasTransferBadge||(hasTransferTag&&!hasJoinBadge&&!hasJoinChip);
const isJoin=hasJoinBadge||textHasJoinBadge||hasJoinChip||textHasJoinChip;
if(isTransfer&&!isJoin)return'\uc591\ub3c4';
if(isJoin&&!isTransfer)return'\uc870\uc778';
if(hasTransferBadge&&!hasJoinBadge)return'\uc591\ub3c4';
if(hasJoinBadge&&!hasTransferBadge)return'\uc870\uc778';
return isTransfer?'\uc591\ub3c4':(isJoin?'\uc870\uc778':'\x75\x6e\x6b\x6e\x6f\x77\x6e');
}
function _0x1063(normCard,normG1,normG2){
if(!normCard)return 0;
if(normG1&&_0x1026(normG1,normCard))return 0;
if(normG2&&_0x1026(normG2,normCard))return 0;
if(normG1==='\ud074\ub7fd\x37\x32\uc624\uc158'||normG2==='\ud074\ub7fd\x37\x32\uc624\uc158'){
if(normCard.includes('\ud074\ub7fd\x37\x32\uc624\uc158')||normCard.includes('\uc624\uc158')){
if(!normCard.includes('\ub808\uc774\ud06c')&&!normCard.includes('\ud074\ub798\uc2dd')&&!normCard.includes('\ub808\ud074')&&!normCard.includes('\ud558\ub298')){
return 100;
}
}
}
if(normG1==='\ud074\ub7fd\x37\x32\ub808\uc774\ud06c\ud074\ub798\uc2dd'||normG2==='\ud074\ub7fd\x37\x32\ub808\uc774\ud06c\ud074\ub798\uc2dd'){
if(normCard.includes('\ud074\ub7fd\x37\x32')||normCard.includes('\ub808\uc774\ud06c\ud074\ub798\uc2dd')||normCard.includes('\ud074\ub798\uc2dd\ub808\uc774\ud06c')||normCard.includes('\ub808\ud074')){
if(!normCard.includes('\uc624\uc158')&&!normCard.includes('\ud558\ub298')){
return 100;
}
}
}
const specialMatchList=[
{key:'\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0\x70',card:['\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0\x70','\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0(\x70)','\ube44\uc5d0\uc774(\x70)','\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0\ub300\uc911\uc81c','\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0\ud37c\ube14\ub9ad']},
{key:'\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0',card:['\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0','\ube44\uc5d0\uc774\ube44\uc2a4\ud0c0\ud68c\uc6d0\uc81c','\ube44\uc5d0\uc774\ud68c\uc6d0\uc81c']},
{key:'\uace8\ud504\uc874\uc548\uc131\x68',card:['\uace8\ud504\uc874\uc548\uc131\x68','\uc548\uc131\x68']},
{key:'\uace8\ud504\uc874\uc548\uc131\x77',card:['\uace8\ud504\uc874\uc548\uc131\x77','\uc548\uc131\x77']},
{key:'\uace8\ud504\uc874\uc9c4\ucc9c',card:['\uace8\ud504\uc874\uc9c4\ucc9c','\uc9c4\ucc9c']},
{key:'\uace8\ud504\uc874\ucc9c\uc548',card:['\uace8\ud504\uc874\ucc9c\uc548','\ucc9c\uc548']},
{key:'\uace8\ud504\uc874\ud654\ub791',card:['\uace8\ud504\uc874\ud654\ub791','\ud654\ub791']},
{key:'\ud074\ub7fd\x37\x32\uc624\uc158',card:['\ud074\ub7fd\x37\x32\uc624\uc158','\uc624\uc158']},
{key:'\ud074\ub7fd\x37\x32\ub808\uc774\ud06c\ud074\ub798\uc2dd',card:['\ud074\ub7fd\x37\x32\ub808\uc774\ud06c\ud074\ub798\uc2dd','\ud074\ub7fd\x37\x32','\ub808\uc774\ud06c\ud074\ub798\uc2dd','\ud074\ub798\uc2dd\ub808\uc774\ud06c','\ub808\ud074']},
{key:'\uc54c\ud39c\uc2dc\uc544\x37\x30\x30',card:['\uc54c\ud39c\uc2dc\uc544\x37\x30\x30','\uc54c\ud39c\x37\x30\x30']},
{key:'\uc54c\ud39c\uc2dc\uc544\uba85\ubb38',card:['\uc54c\ud39c\uc2dc\uc544\uba85\ubb38','\uc54c\ud39c\uc2dc\uc544\x63\x63','\uc54c\ud39c\uc2dc\uc544\ud68c\uc6d0\uc81c','\uc54c\ud39c\uc2dc\uc544']},
{key:'\uc54c\ud39c\uc2dc\uc544',card:['\uc54c\ud39c\uc2dc\uc544\uba85\ubb38','\uc54c\ud39c\uc2dc\uc544\x63\x63','\uc54c\ud39c\uc2dc\uc544\ud68c\uc6d0\uc81c','\uc54c\ud39c\uc2dc\uc544']},
{key:'\ub0a8\uc591\uc8fc',card:'\ub0a8\uc591\uc8fc'},
{key:'\ubcf4\ub839\ubca0\uc774\uc2a4',card:'\ubcf4\ub839\ubca0\uc774\uc2a4'},
{key:'\ub354\ubc18',card:'\ub354\ubc18'},
{key:'\ube45\ud1a0\ub9ac\uc544',card:'\ube45\ud1a0\ub9ac\uc544'},
{key:'\ub9c1\ud06c\ub098\uc778',card:'\ub9c1\ud06c\ub098\uc778'},
{key:'\ud55c\ub9bc\uc548\uc131',card:'\ud55c\ub9bc\uc548\uc131'},
{key:'\uc2a4\ud504\ub9c1\ubca0\uc77c',card:'\uc2a4\ud504\ub9c1\ubca0\uc77c'},
{key:'\uae00\ub80c\ub85c\uc2a4',card:'\uae00\ub80c\ub85c\uc2a4'},
{key:'\ub3d9\uc11c\uc6b8',card:['\ub3d9\uc11c\uc6b8','\ub808\uc2a4\ud53c\uc544']},
{key:'\ucc38\ubc38\ub9ac',card:['\ucc38\ubc38\ub9ac','\ucf54\ube0c\uc2a4\uc719']},
{key:'\ucf54\ube0c\uc2a4\uc719',card:['\ucc38\ubc38\ub9ac','\ucf54\ube0c\uc2a4\uc719']},
{key:'\ubaa8\uce74',card:['\ubaa8\uce74','\uc138\uc77c']},
{key:'\uc138\uc77c',card:['\ubaa8\uce74','\uc138\uc77c']},
{key:'\uc544\uc138\ucf54',card:'\uc544\uc138\ucf54'},
{key:'\uc18c\ud53c\uc544\uadf8\ub9b0',card:'\uc18c\ud53c\uc544\uadf8\ub9b0'},
{key:'\ud55c\ub9bc\uad11\ub989',card:['\ud55c\ub9bc\uad11\ub989','\uad11\ub989']},
{key:'\uc5e0\uc2a4\ud074\ub7fd\uc758\uc131',card:['\uc5e0\uc2a4\ud074\ub7fd\uc758\uc131','\uc5e0\uc2a4\ud074\ub7fd','\uc5e0\uc2a4\uc758\uc131']}
];
for(const sm of specialMatchList){
const matchesTarget=(normG1&&normG1.includes(sm.key))||(normG2&&normG2.includes(sm.key));
if(matchesTarget){
const cardMatches=Array.isArray(sm.card)?sm.card.some(c=>normCard.includes(c)):normCard.includes(sm.card);
if(cardMatches)return 100;
if(/^(?:비에이비스타|클럽72|알펜시아)/.test(sm.key))return 0;
}
}
if(normG1&&(normCard.includes(normG1)||(normG1.includes(normCard)&&normCard.length>=2)))return 100;
if(normG2&&(normCard.includes(normG2)||(normG2.includes(normCard)&&normCard.length>=2)))return 95;
const chainPrefixRegex=/^(골프존|클럽디|한림)/;
const stripped1=(normG1&&chainPrefixRegex.test(normG1))?normG1.replace(chainPrefixRegex,''):'';
const stripped2=(normG2&&chainPrefixRegex.test(normG2))?normG2.replace(chainPrefixRegex,''):'';
const commonGolfWords=/^(스톤|밸리|힐스|레이크|크리크|비치|포레|파크|골프|안성|용인|화성|송도)$/;
if(stripped1&&stripped1.length>=2&&!commonGolfWords.test(stripped1)&&normCard.includes(stripped1)){
return 85;
}
if(stripped2&&stripped2.length>=2&&!commonGolfWords.test(stripped2)&&normCard.includes(stripped2)){
return 80;
}
return 0;
}
function _0x1064(){
const allNodes=Array.from(document.querySelectorAll('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x71-\x63\x61\x72\x64"], \x2e\x71-\x69\x74\x65\x6d, \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x63\x61\x72\x64"], \x64\x69\x76[\x63\x6c\x61\x73\x73*="\x62\x6f\x72\x64\x65\x72"], \x64\x69\x76'))
.filter(el=>{
if(el.offsetHeight<55||el.offsetHeight>550)return false;
if(el.offsetWidth<110)return false;
if(el.closest('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72, \x2e\x71-\x66\x6f\x6f\x74\x65\x72, \x66\x6f\x6f\x74\x65\x72, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]'))return false;
const txt=el.innerText||el.textContent||'';
if(!/\d{1,2}:\d{2}/.test(txt)||!/원/.test(txt))return false;
if(!/진행중|마감|조인|양도|\d+\s*홀/.test(txt))return false;
if((txt.match(/(?:\d{1,3}(?:,\d{3})+|\d+\s*만)\s*원/g)||[]).length>1)return false;
if((txt.match(/(?:^|[\s\n])(?:진행중|마감)(?=[\s\n]|$)/g)||[]).length>1)return false;
return true;
});
const leafCards=allNodes.filter(item=>{
return!allNodes.some(other=>other!==item&&item.contains(other));
});
const uniqueCardEls=[];
for(const el of leafCards){
let boxEl=el;
let curr=el;
for(let up=0;up<4;up++){
const p=curr.parentElement;
if(!p||p===document.body)break;
const cRect=curr.getBoundingClientRect();
const pRect=p.getBoundingClientRect();
const containsOtherLeaf=leafCards.some(other=>other!==el&&p.contains(other));
const isCardClass=p.classList.contains('\x71-\x63\x61\x72\x64')||(p.className&&typeof p.className==='\x73\x74\x72\x69\x6e\x67'&&(p.className.includes('\x63\x61\x72\x64')||p.className.includes('\x62\x6f\x72\x64\x65\x72')));
if(!containsOtherLeaf&&p.offsetHeight>=65&&p.offsetHeight<=550&&
(Math.abs(pRect.width-cRect.width)<=45||isCardClass)){
boxEl=p;
curr=p;
}else{
break;
}
}
const rBox=boxEl.getBoundingClientRect();
const isDup=uniqueCardEls.some(existing=>{
if(existing===boxEl||existing.contains(boxEl)||boxEl.contains(existing))return true;
const rEx=existing.getBoundingClientRect();
return Math.abs(rEx.top-rBox.top)<25&&Math.abs(rEx.left-rBox.left)<25;
});
if(!isDup){
uniqueCardEls.push(boxEl);
}
}
uniqueCardEls.sort((a,b)=>{
const rA=a.getBoundingClientRect();
const rB=b.getBoundingClientRect();
if(Math.abs(rA.top-rB.top)>25)return rA.top-rB.top;
return rA.left-rB.left;
});
return uniqueCardEls;
}
function _0x1065(golfName,rawGolfName,timeStr,targetRoomType='',prevFee='',targetFee=''){
const digitsOnlyTime=(timeStr||'').replace(/[^\d]/g,'');
const hh=digitsOnlyTime.length===4?digitsOnlyTime.substring(0,2):(digitsOnlyTime.length===3?'\x30'+digitsOnlyTime[0]:'');
const mm=digitsOnlyTime.length>=3?digitsOnlyTime.slice(-2):'';
const colonTime=(hh&&mm)?`${hh}:${mm}`:'';
const shortColonTime=(hh&&mm)?`${parseInt(hh,10)}:${mm}`:'';
const normG1=_0x1060(golfName);
const normG2=_0x1060(rawGolfName);
const cleanPrevNum=(prevFee||'').toString().replace(/[^\d.]/g,'');
const cleanTargetNum=(targetFee||'').toString().replace(/[^\d.]/g,'');
const allDivs=_0x1064();
const matched=[];
for(const el of allDivs){
const rawTxt=(el.innerText||el.textContent||'').toLowerCase();
const normCard=_0x1060(rawTxt);
const digitsInCard=rawTxt.replace(/[^\d]/g,'');
const timeMatches=(colonTime&&rawTxt.includes(colonTime))||
(shortColonTime&&rawTxt.includes(shortColonTime))||
(digitsOnlyTime&&digitsInCard.includes(digitsOnlyTime));
if(!timeMatches)continue;
const cardCourseName=_0x1066(el);
const normCardCourse=cardCourseName?_0x1060(cardCourseName):'';
let golfScore=_0x1063(normCard,normG1,normG2);
if(normCardCourse&&golfScore<90){
const courseScore=_0x1063(normCardCourse,normG1,normG2);
if(courseScore>golfScore)golfScore=courseScore;
}
if(golfScore<90)continue;
const isTargetTransfer=(targetRoomType||'').includes('\uc591\ub3c4');
const isTargetJoin=(targetRoomType||'').includes('\uc870\uc778')||
(targetRoomType||'').includes('\uc120\ud2f0')||
(targetRoomType||'').includes('\ub300\uae30');
const cardType=_0x1062(el,rawTxt);
if(isTargetTransfer){
if(cardType==='\uc870\uc778')continue;
}else if(isTargetJoin){
if(cardType==='\uc591\ub3c4')continue;
}
let roomScore=0;
if(isTargetTransfer&&cardType==='\uc591\ub3c4'){
roomScore=150;
}else if(isTargetJoin&&cardType==='\uc870\uc778'){
roomScore=150;
}
let feeScore=0;
if(cleanPrevNum&&_0x102d(rawTxt,cleanPrevNum)){
feeScore+=25;
}
if(cleanTargetNum&&_0x102d(rawTxt,cleanTargetNum)){
feeScore-=20;
}
matched.push({el,totalScore:golfScore+roomScore+feeScore});
}
if(matched.length===0)return null;
const leafCards=matched.filter(item=>{
return!matched.some(other=>other!==item&&item.el.contains(other.el));
});
const candidates=leafCards.length>0?leafCards:matched;
candidates.sort((a,b)=>b.totalScore-a.totalScore);
return candidates[0].el;
}
function _0x1066(cardEl){
if(!cardEl)return'';
const rawTxt=(cardEl.innerText||cardEl.textContent||'').trim();
const lines=rawTxt.split('\n').map(l=>l.trim()).filter(Boolean);
for(const line of lines){
if(/^\d+$/.test(line))continue;
if(/^\d{1,2}:\d{2}/.test(line))continue;
if(/^\d{1,2}[./\-]\d{1,2}/.test(line))continue;
if(/^[0-9.,]+(?:만|만원|원)/.test(line))continue;
if(/^(?:진행중|마감|완료|대기|삭제)$/.test(line))continue;
if(/^(?:양도|조인)\s*\d*건?$/.test(line))continue;
if(/^(?:부부|커플|\d+인|\d+명|무관|남성|여성|남자|여자)/.test(line))continue;
if(/^(?:노캐디|캐디|운전캐디|마샬캐디|\d+\s*홀)$/.test(line))continue;
if((line.includes('\uc218\uc815')||line.includes('\ub4f1\ub85d'))&&(line.includes('\x2f')||line.includes('\x3a')||line.includes('\x2e')))continue;
let cleaned=line
.replace(/진행중|마감|완료/g,'')
.replace(/\d{1,2}[./\-]\d{1,2}\s*(?:\([가-힣]\))?/g,'')
.replace(/\d{1,2}:\d{2}/g,'')
.replace(/양도\s*\d*건?|조인\s*\d*건?/g,'')
.replace(/[0-9.,]+(?:만|만원|원)/g,'')
.replace(/부부|커플|\d+인|\d+명|무관|남자|여자|남성|여성/g,'')
.replace(/노캐디|운전캐디|마샬캐디|캐디|\d+\s*홀/g,'')
.replace(/등록\.?|수정\.?/g,'')
.replace(/[\r\n\t]+/g,' ')
.trim();
if(cleaned.length>=2&&cleaned.length<=25&&!/^\d+$/.test(cleaned)){
return cleaned;
}
}
return'';
}
function _0x1067(targetRoomType=''){
const leafCandidates=_0x1064();
const list=[];
for(const el of leafCandidates){
const rawTxt=(el.innerText||el.textContent||'').trim();
const postType=_0x1062(el,rawTxt);
if(targetRoomType==='\uc591\ub3c4'&&postType==='\uc870\uc778')continue;
if(targetRoomType==='\uc870\uc778'&&postType==='\uc591\ub3c4')continue;
const courseName=_0x1066(el);
const teeTime=typeof _0x1077==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'?_0x1077(rawTxt):'';
const timeMatch=rawTxt.match(/(\d{1,2}:\d{2})/);
const timeStr=teeTime||(timeMatch?timeMatch[1]:'');
const feeMatch=rawTxt.match(/([0-9.,]+)\s*(?:만|만원|원)/);
const feeStr=feeMatch?feeMatch[0]:'';
list.push({
el:el,
courseName:courseName||'\uad6c\uc7a5\uba85 \ubbf8\ud655\uc778',
timeStr:timeStr,
feeStr:feeStr,
postType:postType,
rawTxt:rawTxt
});
}
return list;
}
async function _0x1068(rawGolf,golfmonName){
if(!rawGolf||!golfmonName)return;
try{
const res=await new Promise(r=>chrome.storage.local.get(['\x76\x32\x5f\x67\x6f\x6c\x66\x44\x69\x63\x74'],r));
let dict=(res&&res.v2_golfDict&&typeof res.v2_golfDict==='\x6f\x62\x6a\x65\x63\x74')?res.v2_golfDict:{};
const cleanRaw=rawGolf.trim();
const cleanGm=golfmonName.trim();
const existing=dict[cleanRaw]||{};
dict[cleanRaw]={
region:existing.region||'',
golfmon:cleanGm,
golfpang:existing.golfpang||cleanGm,
golmarket:existing.golmarket||cleanGm,
golfrock:existing.golfrock||cleanGm,
golfland:existing.golfland||cleanGm,
name:cleanGm
};
await new Promise(r=>chrome.storage.local.set({v2_golfDict:dict},r));
console.log(`[\ub9e4\uce6d\uc0ac\uc804] \uc800\uc7a5 \uc644\ub8cc: '${cleanRaw}' \u2794 '${cleanGm}'`);
}catch(e){
console.error("[\ub9e4\uce6d\uc0ac\uc804] \uc800\uc7a5 \uc911 \uc624\ub958\x3a",e);
}
}
function _0x1069({mode,rawGolf,targetGolf,date,time,fee,sizenum,roomType,cardsOnScreen}){
return new Promise((resolve)=>{
const existingModal=document.getElementById('\x71-\x64\x69\x61\x6c\x6f\x67-\x63\x6f\x75\x72\x73\x65-\x76\x65\x72\x69\x66\x79');
if(existingModal)existingModal.remove();
const overlay=document.createElement('\x64\x69\x76');
overlay.id='\x71-\x64\x69\x61\x6c\x6f\x67-\x63\x6f\x75\x72\x73\x65-\x76\x65\x72\x69\x66\x79';
overlay.style.cssText=`
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(4px);
            z-index: 99999999; display: flex; align-items: center; justify-content: center;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans KR", sans-serif;
            box-sizing: border-box; padding: 16px;
        `;
const escapeStr=(s)=>(s||'').replace(/&/g,'&\x61\x6d\x70;').replace(/</g,'&\x6c\x74;').replace(/>/g,'&\x67\x74;').replace(/"/g,'&\x71\x75\x6f\x74;');
const uniqueCourses=[];
const seen=new Set();
(cardsOnScreen||[]).forEach(c=>{
const cn=(c.courseName||'').trim();
if(cn&&!seen.has(cn)&&cn!=='\uad6c\uc7a5\uba85 \ubbf8\ud655\uc778'){
seen.add(cn);
uniqueCourses.push({
courseName:cn,
postType:c.postType||'',
timeStr:c.timeStr||'',
feeStr:c.feeStr||''
});
}
});
let cardsHtml='';
if((cardsOnScreen||[]).length>0){
cardsHtml=cardsOnScreen.slice(0,10).map((cand,idx)=>{
const isSelected=idx===0;
return`
                    <label class="q-verify-cand-item" style="display: flex; align-items: center; gap: 8px; padding: 7px 10px; margin-bottom: 5px; background: #F8FAFC; border: 1.5px solid ${isSelected?'\x23\x36\x33\x36\x36\x46\x31':'\x23\x45\x32\x45\x38\x46\x30'}; border-radius: 6px; cursor: pointer; transition: all 0.15s ease;">
                        <input type="radio" name="q_cand_radio" value="${escapeStr(cand.courseName)}" ${isSelected?'\x63\x68\x65\x63\x6b\x65\x64':''} style="margin: 0; cursor: pointer; accent-color: #6366F1;">
                        <span style="font-size: 9.5px; font-weight: 700; padding: 1.5px 5px; border-radius: 4px; background: ${cand.postType==='\uc591\ub3c4'?'\x23\x46\x45\x46\x33\x43\x37':'\x23\x44\x43\x46\x43\x45\x37'}; color: ${cand.postType==='\uc591\ub3c4'?'\x23\x42\x34\x35\x33\x30\x39':'\x23\x31\x36\x36\x35\x33\x34'};">${cand.postType||'\uc870\uc778'}</span>
                        <span style="font-size: 11.5px; font-weight: 700; color: #1E293B; flex: 1;">${escapeStr(cand.courseName)}</span>
                        <span style="font-size: 10.5px; color: #64748B; font-weight: 600;">\u23f0 ${escapeStr(cand.timeStr||'-')}</span>
                        <span style="font-size: 10.5px; color: #047857; font-weight: 700;">\ud83d\udcb5 ${escapeStr(cand.feeStr||'-')}</span>
                    </label>
                `;
}).join('');
}else{
cardsHtml=`<div style="padding: 12px; text-align: center; color: #94A3B8; font-size: 11px;">\ud604\uc7ac \uace8\ud504\ubaac \ud654\uba74\uc5d0 \ub4f1\ub85d\ub41c \uae00 \uce74\ub4dc\uac00 \uc5c6\uc2b5\ub2c8\ub2e4.</div>`;
}
const defaultSelectedName=(uniqueCourses.length>0)?uniqueCourses[0].courseName:targetGolf;
overlay.innerHTML=`
            <div style="background: white; width: 480px; max-width: 96vw; max-height: 92vh; border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.4); border: 2px solid #F59E0B; overflow: hidden; display: flex; flex-direction: column;">
                <div style="background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%); padding: 12px 16px; border-bottom: 1px solid #FDE68A; display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 18px;">\u26a0\ufe0f</span>
                        <div>
                            <div style="font-size: 13px; font-weight: 800; color: #B45309;">\uad6c\uc7a5\uba85 \ud655\uc778 (\ub2e4\ub978 \uad6c\uc7a5 \uc624\ub4f1\ub85d \ubc29\uc9c0)</div>
                            <div style="font-size: 10px; color: #92400E; margin-top: 1px;">\uace8\ud504\ubaac\uc5d0 \ub4f1\ub85d\ub41c \uae00 \uc911 \ub300\uc0c1 \uad6c\uc7a5\uacfc \uc815\ud655\ud788 \uc77c\uce58\ud558\ub294 \uce74\ub4dc\ub97c \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.</div>
                        </div>
                    </div>
                </div>

                <div style="padding: 14px 16px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 10px;">
                    <div style="background: #EEF2FF; border: 1px solid #C7D2FE; border-radius: 8px; padding: 10px 12px; font-size: 11px; line-height: 1.45;">
                        <div style="font-weight: 700; color: #3730A3; margin-bottom: 4px; display: flex; align-items: center; gap: 4px;">
                            <span>\ud83c\udfaf \uc218\uc815\ud558\ub824\ub294 \ud2f0\ud0c0\uc784 \ub370\uc774\ud130</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                            <span style="color: #4B5563;">\uc6d0\ubcf8 \uad6c\uc7a5\uba85: <strong style="color: #4338CA;">${escapeStr(rawGolf||'-')}</strong></span>
                            <span style="color: #4B5563;">\ud604\uc7ac \ubcc0\ud658\uba85: <strong style="color: #1E1B4B;">${escapeStr(targetGolf||'-')}</strong></span>
                        </div>
                        <div style="display: flex; justify-content: space-between; color: #4B5563;">
                            <span>\uc77c\uc2dc: <strong>${escapeStr(date||'')} ${escapeStr(time||'')}</strong> (${escapeStr(roomType||'\uc870\uc778')})</span>
                            <span>\uadf8\ub9b0\ud53c: <strong style="color: #047857;">${escapeStr(fee||'')}\ub9cc</strong> / ${escapeStr(sizenum||'\x34\uc778')}</span>
                        </div>
                    </div>

                    <div>
                        <div style="font-size: 11px; font-weight: 700; color: #1E293B; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center;">
                            <span>\ud83d\udccb \ud604\uc7ac \uace8\ud504\ubaac\uc5d0 \ub4f1\ub85d\ub41c \uae00 (${(cardsOnScreen||[]).length}\uac74):</span>
                            <span style="font-size: 9.5px; color: #64748B;">\uc218\uc815\ud560 \ub300\uc0c1\uc744 \ud074\ub9ad\ud558\uc138\uc694</span>
                        </div>
                        <div id="q-verify-cand-list" style="max-height: 160px; overflow-y: auto; border: 1px solid #E2E8F0; border-radius: 8px; padding: 6px;">
                            ${cardsHtml}
                        </div>
                    </div>

                    <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px 12px;">
                        <label style="font-size: 10.5px; font-weight: 700; color: #334155; display: block; margin-bottom: 4px;">
                            \ub9e4\uce6d\ud560 \uace8\ud504\ubaac \uad6c\uc7a5\uba85:
                        </label>
                        <input type="text" id="q-verify-name-input" value="${escapeStr(defaultSelectedName)}" style="width: 100%; box-sizing: border-box; font-size: 12px; font-weight: 700; padding: 6px 8px; border: 1.5px solid #6366F1; border-radius: 5px; outline: none; font-family: inherit; color: #1E1B4B;">
                        <label style="display: flex; align-items: center; gap: 5px; margin-top: 6px; font-size: 10px; color: #4F46E5; font-weight: 600; cursor: pointer;">
                            <input type="checkbox" id="q-verify-save-dict" checked style="accent-color: #6366F1; cursor: pointer;">
                            <span>\uc774 \uc774\ub984\uc744 \ub9e4\uce6d\uc0ac\uc804\uc5d0 \uc601\uad6c \uc800\uc7a5\ud558\uae30 (\ub2e4\uc74c\ubd80\ud130 \uc790\ub3d9 \ub9e4\ud551)</span>
                        </label>
                    </div>
                </div>

                <div style="padding: 10px 16px; background: #F8FAFC; border-top: 1px solid #E2E8F0; display: flex; gap: 6px; justify-content: flex-end;">
                    <button type="button" id="btnVerifyDialogStop" style="background: #EF4444; color: white; border: none; padding: 6px 12px; border-radius: 5px; font-size: 10.5px; font-weight: 700; cursor: pointer;">
                        \ud83d\uded1 \uc791\uc5c5 \uc911\ub2e8
                    </button>
                    <button type="button" id="btnVerifyDialogSkip" style="background: #64748B; color: white; border: none; padding: 6px 12px; border-radius: 5px; font-size: 10.5px; font-weight: 700; cursor: pointer;">
                        \u23ed\ufe0f \uac74\ub108\ub6f0\uae30
                    </button>
                    ${mode==='\x72\x65\x70\x6c\x61\x63\x65'?`
                    <button type="button" id="btnVerifyDialogNew" style="background: #F59E0B; color: white; border: none; padding: 6px 12px; border-radius: 5px; font-size: 10.5px; font-weight: 700; cursor: pointer;">
                        \u2795 \uc2e0\uaddc \ub4f1\ub85d \uc9c4\ud589
                    </button>
                    `:''}
                    <button type="button" id="btnVerifyDialogConfirm" style="background: #4F46E5; color: white; border: none; padding: 6px 16px; border-radius: 5px; font-size: 11px; font-weight: 800; cursor: pointer; box-shadow: 0 2px 4px rgba(79, 70, 229, 0.25);">
                        \u2705 \uc774 \uad6c\uc7a5\uc73c\ub85c \uc218\uc815 \uc9c4\ud589
                    </button>
                </div>
            </div>
        `;
document.body.appendChild(overlay);
const nameInput=overlay.querySelector('\x23\x71-\x76\x65\x72\x69\x66\x79-\x6e\x61\x6d\x65-\x69\x6e\x70\x75\x74');
const saveDictChk=overlay.querySelector('\x23\x71-\x76\x65\x72\x69\x66\x79-\x73\x61\x76\x65-\x64\x69\x63\x74');
const candRadios=overlay.querySelectorAll('\x69\x6e\x70\x75\x74[\x6e\x61\x6d\x65="\x71\x5f\x63\x61\x6e\x64\x5f\x72\x61\x64\x69\x6f"]');
candRadios.forEach(radio=>{
radio.closest('\x6c\x61\x62\x65\x6c')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
nameInput.value=radio.value;
overlay.querySelectorAll('\x2e\x71-\x76\x65\x72\x69\x66\x79-\x63\x61\x6e\x64-\x69\x74\x65\x6d').forEach(item=>{
item.style.borderColor='\x23\x45\x32\x45\x38\x46\x30';
});
radio.closest('\x6c\x61\x62\x65\x6c').style.borderColor='\x23\x36\x33\x36\x36\x46\x31';
});
});
overlay.querySelector('\x23\x62\x74\x6e\x56\x65\x72\x69\x66\x79\x44\x69\x61\x6c\x6f\x67\x43\x6f\x6e\x66\x69\x72\x6d')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
const confirmedName=(nameInput.value||'').trim();
if(!confirmedName){
alert('\ub9e4\uce6d\ud560 \uace8\ud504\ubaac \uad6c\uc7a5\uba85\uc744 \uc785\ub825\ud574\uc8fc\uc138\uc694\x2e');
nameInput.focus();
return;
}
const saveToDict=saveDictChk?saveDictChk.checked:true;
overlay.remove();
resolve({
action:'\x70\x72\x6f\x63\x65\x65\x64',
confirmedGolfName:confirmedName,
saveToDict:saveToDict
});
});
overlay.querySelector('\x23\x62\x74\x6e\x56\x65\x72\x69\x66\x79\x44\x69\x61\x6c\x6f\x67\x4e\x65\x77')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
overlay.remove();
resolve({action:'\x72\x65\x67\x69\x73\x74\x65\x72\x5f\x6e\x65\x77'});
});
overlay.querySelector('\x23\x62\x74\x6e\x56\x65\x72\x69\x66\x79\x44\x69\x61\x6c\x6f\x67\x53\x6b\x69\x70')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
const skipName=(nameInput.value||'').trim();
const skipSaveDict=saveDictChk?saveDictChk.checked:false;
overlay.remove();
resolve({action:'\x73\x6b\x69\x70',confirmedGolfName:skipName,saveToDict:skipSaveDict});
});
overlay.querySelector('\x23\x62\x74\x6e\x56\x65\x72\x69\x66\x79\x44\x69\x61\x6c\x6f\x67\x53\x74\x6f\x70')?.addEventListener('\x63\x6c\x69\x63\x6b',()=>{
overlay.remove();
resolve({action:'\x73\x74\x6f\x70'});
});
});
}
function isEditPage(){
const href=window.location.href||'';
if(href.includes('\x2f\x65\x64\x69\x74')||href.includes('\x2f\x6d\x6f\x64\x69\x66\x79'))return true;
const headerEl=document.querySelector('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72');
const hTxt=(headerEl?headerEl.textContent:'').replace(/\s+/g,'');
if(hTxt.includes('\uc218\uc815')&&(hTxt.includes('\uc591\ub3c4')||hTxt.includes('\uc870\uc778')||hTxt.includes('\ub4f1\ub85d')||hTxt.includes('\uae00')||hTxt.includes('\u2190')))return true;
return Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.some(el=>{
if(el.offsetHeight<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<80)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\uc218\uc815\ud558\uae30'||txt==='\uc218\uc815\uc644\ub8cc';
});
}
function isCurrentlyOnTargetEditPage(item){
if(!isEditPage()||!item)return false;
const bodyText=(document.body.innerText||'').toLowerCase();
const timeDigits=(item.time||'').replace(/[^\d]/g,'');
const timeInputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74')).map(inp=>(inp.value||'').replace(/[^\d]/g,''));
const timeInputMatched=Boolean(timeDigits&&timeInputs.some(v=>v===timeDigits||v.includes(timeDigits)));
const normGolf=_0x1060(item.golf);
const rawGolf=_0x1060(item.rawGolf);
const normBody=_0x1060(bodyText);
const golfMatched=Boolean((normGolf&&normBody.includes(normGolf))||(rawGolf&&normBody.includes(rawGolf)));
const timeMatched=Boolean(timeInputMatched||(timeDigits&&bodyText.replace(/[^\d]/g,'').includes(timeDigits)));
return Boolean(golfMatched&&timeMatched);
}
function findDetailMoreButton(){
const allTopIcons=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69, \x2e\x71-\x69\x63\x6f\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x73\x70\x61\x6e, \x64\x69\x76'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<-10||r.top>140)return false;
if(r.width>90||r.height>90)return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
return txt==='\x6d\x6f\x72\x65\x5f\x76\x65\x72\x74'||txt==='\x6d\x6f\x72\x65'||txt==='\u22ee'||txt==='\ue5d4'||txt.includes('\x6d\x6f\x72\x65\x5f\x76\x65\x72\x74');
});
if(allTopIcons.length>0){
allTopIcons.sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right);
const iconMatch=allTopIcons[0];
const btn=iconMatch.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||iconMatch;
return btn;
}
const headers=Array.from(document.querySelectorAll('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72, [\x63\x6c\x61\x73\x73*="\x68\x65\x61\x64\x65\x72"], [\x63\x6c\x61\x73\x73*="\x74\x6f\x6f\x6c\x62\x61\x72"]'))
.filter(el=>el.offsetHeight>0&&el.getBoundingClientRect().top<=80);
for(const h of headers){
const hRect=h.getBoundingClientRect();
const btns=Array.from(h.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.width>90||r.height>90)return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
if(txt.includes('\x62\x61\x63\x6b')||txt.includes('\x61\x72\x72\x6f\x77')||txt.includes('\x63\x68\x65\x76\x72\x6f\x6e')||txt.includes('\ub4a4\ub85c')||txt.includes('\x63\x68\x65\x76\x72\x6f\x6e\x5f\x6c\x65\x66\x74')||txt.includes('\x61\x72\x72\x6f\x77\x5f\x62\x61\x63\x6b')){
return false;
}
return r.right>(hRect.left+hRect.width*0.4);
});
if(btns.length>0){
btns.sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right);
return btns[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||btns[0];
}
}
const upperClickables=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x69\x2e\x71-\x69\x63\x6f\x6e'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<-5||r.top>80)return false;
if(r.width>80||r.height>80)return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
if(txt.includes('\x62\x61\x63\x6b')||txt.includes('\x61\x72\x72\x6f\x77')||txt.includes('\x63\x68\x65\x76\x72\x6f\x6e')||txt.includes('\ub4a4\ub85c'))return false;
return true;
});
if(upperClickables.length>0){
upperClickables.sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right);
const rightmost=upperClickables[0];
return rightmost.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||rightmost;
}
const container=document.querySelector('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72, \x23\x71-\x61\x70\x70, \x2e\x71-\x6c\x61\x79\x6f\x75\x74, \x6d\x61\x69\x6e')||document.body;
if(container){
const cRect=container.getBoundingClientRect();
const testPoints=[
{x:cRect.right-25,y:cRect.top+25},
{x:cRect.right-35,y:cRect.top+30},
{x:cRect.right-15,y:cRect.top+20}
];
for(const pt of testPoints){
if(pt.x>0&&pt.y>0){
const el=document.elementFromPoint(pt.x,pt.y);
if(el&&el!==document.body&&el!==document.documentElement&&el!==container){
const btn=el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||el;
if(btn&&btn.getBoundingClientRect().top<=80){
return btn;
}
}
}
}
}
return null;
}
function findMenuEditItem(){
const menuContainers=Array.from(document.querySelectorAll('\x2e\x71-\x6d\x65\x6e\x75, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75"], \x2e\x71-\x70\x6f\x72\x74\x61\x6c, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, \x2e\x71-\x62\x6f\x74\x74\x6f\x6d-\x73\x68\x65\x65\x74, \x2e\x71-\x6c\x69\x73\x74, \x62\x6f\x64\x79 > \x64\x69\x76[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const r=el.getBoundingClientRect();
return r.width>0&&r.height>0;
});
for(const menu of menuContainers){
const items=Array.from(menu.querySelectorAll('*')).filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\uc218\uc815'||txt==='\uc218\uc815\ud558\uae30'||txt==='\uac8c\uc2dc\uae00\uc218\uc815'||txt==='\uae00\uc218\uc815';
});
if(items.length>0){
return items[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||items[0];
}
const iconItems=Array.from(menu.querySelectorAll('\x69, \x2e\x71-\x69\x63\x6f\x6e')).filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
return txt==='\x65\x64\x69\x74'||txt==='\x6d\x6f\x64\x65\x5f\x65\x64\x69\x74'||txt==='\x63\x72\x65\x61\x74\x65';
});
if(iconItems.length>0){
return iconItems[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||iconItems[0];
}
}
const allCandidates=Array.from(document.querySelectorAll('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
if(txt.length>6||txt.includes('\x2f')||txt.includes('\x3a')||txt.includes('('))return false;
return txt==='\uc218\uc815'||txt==='\uc218\uc815\ud558\uae30'||txt==='\uac8c\uc2dc\uae00\uc218\uc815'||txt==='\uae00\uc218\uc815';
});
if(allCandidates.length>0){
allCandidates.sort((a,b)=>{
const zA=parseInt(window.getComputedStyle(a.closest('[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]')||a).zIndex,10)||0;
const zB=parseInt(window.getComputedStyle(b.closest('[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]')||b).zIndex,10)||0;
return zB-zA;
});
return allCandidates[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||allCandidates[0];
}
return null;
}
function findMenuDeleteItem(){
const menuContainers=Array.from(document.querySelectorAll('\x2e\x71-\x6d\x65\x6e\x75, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75"], \x2e\x71-\x70\x6f\x72\x74\x61\x6c, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, \x2e\x71-\x62\x6f\x74\x74\x6f\x6d-\x73\x68\x65\x65\x74, \x2e\x71-\x6c\x69\x73\x74, \x62\x6f\x64\x79 > \x64\x69\x76[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const r=el.getBoundingClientRect();
return r.width>0&&r.height>0;
});
for(const menu of menuContainers){
const items=Array.from(menu.querySelectorAll('*')).filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\uc0ad\uc81c'||txt==='\uc0ad\uc81c\ud558\uae30'||txt==='\uac8c\uc2dc\uae00\uc0ad\uc81c'||txt==='\uae00\uc0ad\uc81c';
});
if(items.length>0){
return items[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||items[0];
}
const iconItems=Array.from(menu.querySelectorAll('\x69, \x2e\x71-\x69\x63\x6f\x6e')).filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
return txt==='\x64\x65\x6c\x65\x74\x65'||txt==='\x64\x65\x6c\x65\x74\x65\x5f\x66\x6f\x72\x65\x76\x65\x72'||txt==='\x64\x65\x6c\x65\x74\x65\x5f\x6f\x75\x74\x6c\x69\x6e\x65'||txt.includes('\x64\x65\x6c\x65\x74\x65');
});
if(iconItems.length>0){
return iconItems[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||iconItems[0];
}
}
const allCandidates=Array.from(document.querySelectorAll('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
if(txt.length>8||txt.includes('\x2f')||txt.includes('\x3a')||txt.includes('('))return false;
return txt==='\uc0ad\uc81c'||txt==='\uc0ad\uc81c\ud558\uae30'||txt==='\uac8c\uc2dc\uae00\uc0ad\uc81c'||txt==='\uae00\uc0ad\uc81c';
});
if(allCandidates.length>0){
allCandidates.sort((a,b)=>{
const zA=parseInt(window.getComputedStyle(a.closest('[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]')||a).zIndex,10)||0;
const zB=parseInt(window.getComputedStyle(b.closest('[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]')||b).zIndex,10)||0;
return zB-zA;
});
return allCandidates[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||allCandidates[0];
}
return null;
}
function findMenuSoldOutItem(){
const menuContainers=Array.from(document.querySelectorAll('\x2e\x71-\x6d\x65\x6e\x75, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75"], \x2e\x71-\x70\x6f\x72\x74\x61\x6c, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, \x2e\x71-\x62\x6f\x74\x74\x6f\x6d-\x73\x68\x65\x65\x74, \x2e\x71-\x6c\x69\x73\x74, \x62\x6f\x64\x79 > \x64\x69\x76[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const r=el.getBoundingClientRect();
return r.width>0&&r.height>0;
});
for(const menu of menuContainers){
const items=Array.from(menu.querySelectorAll('*')).filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\ub9c8\uac10'||txt==='\ub9c8\uac10\ud558\uae30'||txt==='\uc870\uc778\ub9c8\uac10'||txt==='\uc591\ub3c4\ub9c8\uac10'||txt==='\uc608\uc57d\ub9c8\uac10';
});
if(items.length>0){
return items[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||items[0];
}
const iconItems=Array.from(menu.querySelectorAll('\x69, \x2e\x71-\x69\x63\x6f\x6e')).filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
return txt==='\x62\x6c\x6f\x63\x6b'||txt==='\x63\x61\x6e\x63\x65\x6c'||txt==='\x65\x76\x65\x6e\x74\x5f\x62\x75\x73\x79';
});
if(iconItems.length>0){
return iconItems[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||iconItems[0];
}
}
const allCandidates=Array.from(document.querySelectorAll('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x64\x69\x76, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
if(txt.length>8||txt.includes('\x2f')||txt.includes('\x3a')||txt.includes('('))return false;
return txt==='\ub9c8\uac10'||txt==='\ub9c8\uac10\ud558\uae30'||txt==='\uc870\uc778\ub9c8\uac10'||txt==='\uc591\ub3c4\ub9c8\uac10';
});
if(allCandidates.length>0){
allCandidates.sort((a,b)=>{
const zA=parseInt(window.getComputedStyle(a.closest('[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]')||a).zIndex,10)||0;
const zB=parseInt(window.getComputedStyle(b.closest('[\x73\x74\x79\x6c\x65*="\x7a-\x69\x6e\x64\x65\x78"]')||b).zIndex,10)||0;
return zB-zA;
});
return allCandidates[0].closest('\x2e\x71-\x69\x74\x65\x6d, \x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x6d\x65\x6e\x75\x69\x74\x65\x6d"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||allCandidates[0];
}
return null;
}
function findConfirmDialogButton(){
const dialogs=Array.from(document.querySelectorAll('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], \x2e\x71-\x64\x69\x61\x6c\x6f\x67\x5f\x5f\x69\x6e\x6e\x65\x72, \x2e\x71-\x63\x61\x72\x64'))
.filter(d=>{
if(d.offsetHeight<=0||d.style.display==='\x6e\x6f\x6e\x65')return false;
const txt=(d.innerText||d.textContent||'').trim();
return txt.includes('\uc0ad\uc81c')||txt.includes('\ub9c8\uac10')||txt.includes('\ud655\uc778')||txt.includes('\uc815\ub9d0')||txt.includes('\ucde8\uc18c');
});
for(const dlg of dialogs){
const realBtns=Array.from(dlg.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(b=>b.offsetHeight>0);
for(const b of realBtns){
const txt=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\uc0ad\uc81c'||txt==='\ub124'||txt==='\uc608'||txt==='\ub9c8\uac10'){
return b;
}
}
const texts=Array.from(dlg.querySelectorAll('\x73\x70\x61\x6e, \x64\x69\x76, \x62, \x73\x74\x72\x6f\x6e\x67'))
.filter(el=>el.offsetHeight>0);
for(const t of texts){
const txt=(t.innerText||t.textContent||'').trim().replace(/\s+/g,'');
if(txt==='\ud655\uc778'||txt==='\uc0ad\uc81c'||txt==='\ub124'||txt==='\uc608'||txt==='\ub9c8\uac10'){
return t.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||t;
}
}
}
return null;
}
function isDetailPage(){
if(isEditPage())return false;
if(window.location.href.includes('\x2f\x64\x65\x74\x61\x69\x6c\x2f')||window.location.href.includes('\x2f\x69\x74\x65\x6d\x2f')||window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77')){
return true;
}
const curH=document.querySelector('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72');
const hTxt=curH?(curH.textContent||'').trim().replace(/\s+/g,''):'';
if(hTxt.includes('\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed')||hTxt.includes('\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')||hTxt.includes('\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed'))return false;
const rawBodyTxt=document.body?(document.body.innerText||''):'';
const bodyTxt=rawBodyTxt.replace(/\s+/g,'');
if(bodyTxt.includes('\ub4f1\ub85d\uc0c1\ud488\ub0b4\uc5ed')||bodyTxt.includes('\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed')||bodyTxt.includes('\ub0b4\uac00\ub4f1\ub85d\ud55c\uc0c1\ud488\ub0b4\uc5ed'))return false;
const hasDetailKeywords=rawBodyTxt.includes('\uc0c1\ud488\uc815\ubcf4')||rawBodyTxt.includes('\uc704\uc57d\uaddc\uc815')||rawBodyTxt.includes('\uc870\uc778 \uc2e0\uccad')||rawBodyTxt.includes('\uc591\ub3c4 \uc2e0\uccad')||rawBodyTxt.includes('\ud76c\ub9dd \uc870\uc778');
if(rawBodyTxt.includes('\uc0c1\ud488\uc815\ubcf4')&&rawBodyTxt.includes('\uc704\uc57d\uaddc\uc815'))return true;
const hasDetailHeader=hTxt.includes('\uc591\ub3c4')||hTxt.includes('\uc870\uc778');
const moreBtn=findDetailMoreButton();
if(hasDetailHeader&&(hasDetailKeywords||moreBtn))return true;
if(hasDetailKeywords&&moreBtn)return true;
if(hasDetailKeywords&&(rawBodyTxt.includes('\ud640\uc218')||rawBodyTxt.includes('\uc77c\uc2dc')))return true;
return false;
}
function isCurrentlyOnTargetDetailPage(item){
if(!isDetailPage())return false;
const bodyText=(document.body.innerText||'').toLowerCase();
const timeDigits=(item.time||'').replace(/[^\d]/g,'');
const hh=timeDigits.length===4?timeDigits.substring(0,2):(timeDigits.length===3?'\x30'+timeDigits[0]:'');
const mm=timeDigits.length>=3?timeDigits.slice(-2):'';
const colonTime=(hh&&mm)?`${hh}:${mm}`:'';
const shortColonTime=(hh&&mm)?`${parseInt(hh,10)}:${mm}`:'';
const normGolf=_0x1060(item.golf);
const rawGolf=_0x1060(item.rawGolf);
const chainPrefixRegex=/^(골프존|클럽디|한림)/;
const strippedGolf=(normGolf&&chainPrefixRegex.test(normGolf))?normGolf.replace(chainPrefixRegex,''):'';
const normBody=_0x1060(bodyText);
const timeMatch=!timeDigits||
(colonTime&&bodyText.includes(colonTime))||
(shortColonTime&&bodyText.includes(shortColonTime))||
(timeDigits&&bodyText.replace(/[^\d]/g,'').includes(timeDigits))||
bodyText.includes(item.time);
const golfMatch=(normGolf&&normBody.includes(normGolf))||
(rawGolf&&normBody.includes(rawGolf))||
(strippedGolf&&strippedGolf.length>=2&&normBody.includes(strippedGolf));
if(!timeMatch||!golfMatch)return false;
if(_0x1026(item.golf||item.rawGolf,bodyText))return false;
const isTargetTransfer=(item.roomType||'').includes('\uc591\ub3c4');
const isTargetJoin=(item.roomType||'').includes('\uc870\uc778')||
(item.roomType||'').includes('\uc120\ud2f0')||
(item.roomType||'').includes('\ub300\uae30');
const curH=document.querySelector('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72');
const hTxt=curH?(curH.textContent||'').trim().replace(/\s+/g,''):'';
const pageIsTransfer=hTxt.includes('\uc591\ub3c4')||/양도\s*문의|양도\s*신청/.test(bodyText);
const pageIsJoin=hTxt.includes('\uc870\uc778')||/조인\s*신청|조인\s*등록/.test(bodyText);
if(isTargetTransfer&&pageIsJoin&&!pageIsTransfer)return false;
if(isTargetJoin&&pageIsTransfer&&!pageIsJoin)return false;
return true;
}
async function findAndClickPostCardByNameOnly(golfName,roomType='',maxScrolls=8){
console.log(`[\uac00\uaca9\uc218\uc815] \ud83d\udd0d \uad6c\uc7a5\uba85 \ub2e8\ub3c5 \uce74\ub4dc \ud0d0\uc0c9 (\uc2dc\uac04 \ubb34\uc2dc): ${golfName} [\ud0c0\uc785: ${roomType||'\ubbf8\uc9c0\uc815'}]...`);
const normTarget=_0x1060(golfName);
if(!normTarget)return false;
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
await _0x100c(250);
for(let scroll=0;scroll<maxScrolls;scroll++){
if(shouldStopRegistration)return false;
const allDivs=_0x1064();
const matched=[];
for(const el of allDivs){
const rawTxt=(el.innerText||el.textContent||'').toLowerCase();
const normCard=_0x1060(rawTxt);
const golfScore=_0x1063(normCard,normTarget,'');
if(golfScore<90)continue;
const isTargetTransfer=(roomType||'').includes('\uc591\ub3c4');
const isTargetJoin=(roomType||'').includes('\uc870\uc778')||(roomType||'').includes('\uc120\ud2f0')||(roomType||'').includes('\ub300\uae30');
const cardType=_0x1062(el,rawTxt);
if(isTargetTransfer&&cardType==='\uc870\uc778')continue;
if(isTargetJoin&&cardType==='\uc591\ub3c4')continue;
let roomScore=0;
if(isTargetTransfer&&cardType==='\uc591\ub3c4')roomScore=150;
else if(isTargetJoin&&cardType==='\uc870\uc778')roomScore=150;
matched.push({el,totalScore:golfScore+roomScore});
}
const leafCards=matched.filter(item=>{
return!matched.some(other=>other!==item&&item.el.contains(other.el));
});
const candidates=leafCards.length>0?leafCards:matched;
candidates.sort((a,b)=>b.totalScore-a.totalScore);
if(candidates.length>0){
console.log(`[\uac00\uaca9\uc218\uc815] \uad6c\uc7a5\uba85 \ub2e8\ub3c5 \ub9e4\uce6d \uce74\ub4dc \ubc1c\uacac! [${golfName}] (${candidates.length}\uac74 \uc911 \ucd5c\uace0 \uc810\uc218 \uce74\ub4dc \ud074\ub9ad)`);
const ok=await clickPostCardReliably(candidates[0].el);
if(ok){
console.log(`[\uac00\uaca9\uc218\uc815] \uad6c\uc7a5\uba85 \ub2e8\ub3c5 \ub9e4\uce6d \u2192 \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc131\uacf5!`);
await _0x100c(350);
return true;
}
console.warn(`[\uac00\uaca9\uc218\uc815] \uad6c\uc7a5\uba85 \ub2e8\ub3c5 \ub9e4\uce6d \uce74\ub4dc \ud074\ub9ad \ud6c4 \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \ubbf8\ud655\uc778`);
return false;
}
window.scrollBy(0,350);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop+=350;
});
await _0x100c(250);
}
console.warn(`[\uac00\uaca9\uc218\uc815] \uad6c\uc7a5\uba85 \ub2e8\ub3c5 \ub9e4\uce6d \uce74\ub4dc \ubbf8\ubc1c\uacac (${golfName})`);
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
return false;
}
async function findAndClickPostCard(golfName,rawGolfName,timeStr,roomType='',maxScrolls=8,prevFee='',targetFee=''){
console.log(`[\uac00\uaca9\uc218\uc815] \ub4f1\ub85d \uc0c1\ud488 \uce74\ub4dc \ud0d0\uc0c9: ${golfName} (${timeStr}) [\ud0c0\uc785: ${roomType||'\ubbf8\uc9c0\uc815'}] (\uae30\uc874: ${prevFee||'\ubbf8\uc9c0\uc815'}, \ubaa9\ud45c: ${targetFee||'\ubbf8\uc9c0\uc815'})...`);
if(isCurrentlyOnTargetDetailPage({golf:golfName,rawGolf:rawGolfName,time:timeStr,roomType:roomType})){
console.log(`[\uac00\uaca9\uc218\uc815] \uc774\ubbf8 \ub300\uc0c1 \uae00(${golfName} ${timeStr} [${roomType}])\uc758 \uc0c1\uc138 \ud398\uc774\uc9c0\uc5d0 \uc704\uce58\ud574 \uc788\uc2b5\ub2c8\ub2e4.`);
return true;
}
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
await _0x100c(250);
for(let scroll=0;scroll<maxScrolls;scroll++){
if(shouldStopRegistration)return false;
const foundCard=_0x1065(golfName,rawGolfName,timeStr,roomType,prevFee,targetFee);
if(foundCard){
console.log(`[\uac00\uaca9\uc218\uc815] \uc77c\uce58\ud558\ub294 \ub4f1\ub85d \ud0c0\uc784 \uce74\ub4dc \ubc1c\uacac! [${golfName} ${timeStr}]`);
const ok=await clickPostCardReliably(foundCard);
if(ok){
console.log(`[\uac00\uaca9\uc218\uc815] \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc131\uacf5!`);
await _0x100c(350);
return true;
}
console.warn(`[\uac00\uaca9\uc218\uc815] \uce74\ub4dc \ud074\ub9ad \ud6c4 \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \ubbf8\ud655\uc778`);
return false;
}
window.scrollBy(0,350);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop+=350;
});
await _0x100c(250);
}
console.warn(`[\uac00\uaca9\uc218\uc815] ${golfName} (${timeStr}) \uce74\ub4dc\ub97c \ucc3e\uc9c0 \ubabb\ud568 -> \uc2a4\ud06c\ub864 \uc0c1\ub2e8 \uc6d0\ubcf5`);
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
return false;
}
async function clickPostCardReliably(cardEl){
if(!cardEl)return false;
if(isDetailPage()||isEditPage())return true;
document.querySelectorAll('[\x64\x61\x74\x61-\x74\x65\x65\x38\x32-\x6f\x75\x74\x6c\x69\x6e\x65="\x74\x72\x75\x65"]').forEach(el=>{
el.style.outline='';
el.style.boxShadow='';
delete el.dataset.tee82Outline;
});
const closestCard=cardEl.closest('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x71-\x63\x61\x72\x64"]');
const actualCard=(closestCard&&((closestCard.innerText||'').match(/\d[\d,]*\s*원/g)||[]).length<=1)
?closestCard
:cardEl;
actualCard.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
actualCard.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
actualCard.style.setProperty('\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77','\x30 \x30 \x31\x32\x70\x78 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
actualCard.dataset.tee82Outline='\x74\x72\x75\x65';
await _0x100c(200);
const rect=actualCard.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const innerTarget=actualCard.querySelector('\x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72\x3a\x6e\x6f\x74(\x2e\x71-\x62\x61\x64\x67\x65)\x3a\x6e\x6f\x74(\x2e\x71-\x63\x68\x69\x70), \x61, \x2e\x71-\x69\x74\x65\x6d')||actualCard;
console.log(`[\uce74\ub4dc\ud074\ub9ad] 1\ucc28 \ub0b4\ubd80 \ud0c0\uac9f \ud074\ub9ad \uc2dc\ub3c4: <${innerTarget.tagName} class="${innerTarget.className}"> (\uc88c\ud45c: ${Math.round(cx)}, ${Math.round(cy)})`);
await _0x1013(innerTarget,cx,cy);
try{innerTarget.click();}catch(e){}
if(actualCard!==innerTarget){
try{actualCard.click();}catch(e){}
}
for(let w=0;w<18;w++){
await _0x100c(100);
if(isDetailPage()||isEditPage()){
console.log(`[\uce74\ub4dc\ud074\ub9ad] \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc131\uacf5! (1\ucc28)`);
await _0x100c(300);
return true;
}
}
const centerPointEl=document.elementFromPoint(cx,cy);
if(centerPointEl){
console.log(`[\uce74\ub4dc\ud074\ub9ad] 2\ucc28 \uc911\uc559 \uc88c\ud45c(${Math.round(cx)}, ${Math.round(cy)}) \ud074\ub9ad: <${centerPointEl.tagName}>`);
await _0x1061(centerPointEl,cx,cy);
try{centerPointEl.click();}catch(e){}
}
for(let w=0;w<18;w++){
await _0x100c(100);
if(isDetailPage()||isEditPage()){
console.log(`[\uce74\ub4dc\ud074\ub9ad] \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc131\uacf5! (2\ucc28 \uc911\uc559 \uc88c\ud45c)`);
await _0x100c(300);
return true;
}
}
const topCy=rect.top+Math.min(35,rect.height*0.3);
const topPointEl=document.elementFromPoint(cx,topCy);
if(topPointEl){
console.log(`[\uce74\ub4dc\ud074\ub9ad] 3\ucc28 \uc0c1\ub2e8 \ud14d\uc2a4\ud2b8 \uc88c\ud45c(${Math.round(cx)}, ${Math.round(topCy)}) \ud074\ub9ad: <${topPointEl.tagName}>`);
await _0x1061(topPointEl,cx,topCy);
try{topPointEl.click();}catch(e){}
}
for(let w=0;w<20;w++){
await _0x100c(100);
if(isDetailPage()||isEditPage()){
console.log(`[\uce74\ub4dc\ud074\ub9ad] \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc131\uacf5! (3\ucc28 \uc0c1\ub2e8 \ud14d\uc2a4\ud2b8 \uc88c\ud45c)`);
await _0x100c(300);
return true;
}
}
console.log(`[\uce74\ub4dc\ud074\ub9ad] 4\ucc28 \uce74\ub4dc \uc804\uccb4 \uc2dc\ubbac\ub808\uc774\uc158`);
await _0x1061(actualCard,cx,cy);
try{actualCard.click();}catch(e){}
for(let w=0;w<20;w++){
await _0x100c(100);
if(isDetailPage()||isEditPage()){
console.log(`[\uce74\ub4dc\ud074\ub9ad] \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc131\uacf5! (4\ucc28)`);
await _0x100c(300);
return true;
}
}
console.warn(`[\uce74\ub4dc\ud074\ub9ad] \uce74\ub4dc \ud074\ub9ad \ud6c4 \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc2e4\ud328`);
return false;
}
async function openMenuAndClickEdit(maxAttempts=20){
console.log("[\uac00\uaca9\uc218\uc815] \uc0c1\uc138 \ud398\uc774\uc9c0 \uc6b0\uce21 \uc0c1\ub2e8 \ub354\ubcf4\uae30 \uba54\ub274(\u22ee) \ud074\ub9ad \uc2dc\ub3c4\x2e\x2e\x2e");
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
if(isEditPage()){
console.log("[\uac00\uaca9\uc218\uc815] \uc774\ubbf8 \uc218\uc815 \ud3fc \uc9c4\uc785 \ud655\uc778!");
return true;
}
if(attempt>=3&&window.location.hash.includes('\x2f\x64\x65\x74\x61\x69\x6c\x2f')){
console.log(`[\uac00\uaca9\uc218\uc815] \u26a1 \uba54\ub274 \ud31d\uc5c5 \ubcf4\uc870 -> URL \ud574\uc2dc \uc9c1\uc811 \uc804\ud658 \uc2dc\ub3c4: ${window.location.hash}`);
window.location.hash=window.location.hash.replace('\x2f\x64\x65\x74\x61\x69\x6c\x2f','\x2f\x65\x64\x69\x74\x2f');
for(let w=0;w<15;w++){
await _0x100c(120);
if(isEditPage()){
console.log("[\uac00\uaca9\uc218\uc815] \x55\x52\x4c \ud574\uc2dc \uc804\ud658\uc744 \ud1b5\ud55c \uc218\uc815 \ud3fc \uc9c4\uc785 \uc131\uacf5!");
await _0x100c(250);
return true;
}
}
}
const menuBtn=findDetailMoreButton();
if(menuBtn){
const targetBtn=menuBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||menuBtn;
targetBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x37\x43\x33\x41\x45\x44','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
targetBtn.style.setProperty('\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77','\x30 \x30 \x31\x32\x70\x78 \x23\x37\x43\x33\x41\x45\x44','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
const rect=targetBtn.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
await _0x1061(targetBtn,cx,cy);
try{targetBtn.click();}catch(e){}
const innerIcon=targetBtn.querySelector('\x69, \x2e\x71-\x69\x63\x6f\x6e');
if(innerIcon){
try{innerIcon.click();}catch(e){}
}
const ptEl=document.elementFromPoint(cx,cy);
if(ptEl&&ptEl!==targetBtn&&ptEl!==innerIcon){
try{ptEl.click();}catch(e){}
}
let editTarget=null;
for(let m=0;m<15;m++){
await _0x100c(100);
editTarget=findMenuEditItem();
if(editTarget)break;
}
if(!editTarget&&rect.width>0&&rect.height>0){
await _0x1013(targetBtn,cx,cy);
try{targetBtn.click();}catch(e){}
for(let m=0;m<10;m++){
await _0x100c(100);
editTarget=findMenuEditItem();
if(editTarget)break;
}
}
if(editTarget){
console.log("[\uac00\uaca9\uc218\uc815] \ud31d\uc5c5 \uba54\ub274 \ub0b4 '\uc218\uc815' \ud56d\ubaa9 \ubc1c\uacac! \ud074\ub9ad\ud569\ub2c8\ub2e4\x2e");
editTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(100);
await _0x1061(editTarget);
try{editTarget.click();}catch(e){}
for(let w=0;w<25;w++){
await _0x100c(160);
if(isEditPage()){
console.log("[\uac00\uaca9\uc218\uc815] \uc218\uc815 \ud3fc \ud654\uba74 \uc9c4\uc785 \uc131\uacf5!");
await _0x100c(300);
return true;
}
}
return true;
}
}
await _0x100c(250);
}
console.error("[\uac00\uaca9\uc218\uc815] \uc6b0\uce21 \uc0c1\ub2e8 \ub354\ubcf4\uae30(\u22ee) -> '\uc218\uc815' \uba54\ub274 \uc9c4\uc785 \uc2e4\ud328");
return false;
}
function _0x1032(el){
if(!el)return false;
const radioLike=el.matches('[\x72\x6f\x6c\x65="\x72\x61\x64\x69\x6f"], [\x72\x6f\x6c\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"], \x2e\x71-\x72\x61\x64\x69\x6f, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78')?el
:(el.closest('[\x72\x6f\x6c\x65="\x72\x61\x64\x69\x6f"], [\x72\x6f\x6c\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"], \x2e\x71-\x72\x61\x64\x69\x6f, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78')||el.querySelector('[\x72\x6f\x6c\x65="\x72\x61\x64\x69\x6f"], [\x72\x6f\x6c\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"], \x2e\x71-\x72\x61\x64\x69\x6f, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78'));
if(radioLike){
const aria=radioLike.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64');
if(aria==='\x74\x72\x75\x65'||aria==='\x66\x61\x6c\x73\x65')return aria==='\x74\x72\x75\x65';
const inp=radioLike.querySelector('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x72\x61\x64\x69\x6f"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"]');
if(inp)return inp.checked===true;
if(radioLike.classList.contains('\x71-\x72\x61\x64\x69\x6f--\x74\x72\x75\x74\x68\x79')||radioLike.classList.contains('\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78--\x74\x72\x75\x74\x68\x79'))return true;
if(radioLike.querySelector('\x2e\x71-\x72\x61\x64\x69\x6f\x5f\x5f\x69\x6e\x6e\x65\x72--\x74\x72\x75\x74\x68\x79, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78\x5f\x5f\x69\x6e\x6e\x65\x72--\x74\x72\x75\x74\x68\x79'))return true;
return false;
}
const targets=[
el,
el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], [\x72\x6f\x6c\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"], [\x72\x6f\x6c\x65="\x72\x61\x64\x69\x6f"], \x6c\x61\x62\x65\x6c'),
el.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x69\x6e\x70\x75\x74')
].filter(Boolean);
for(const t of targets){
const cls=t.className&&typeof t.className==='\x73\x74\x72\x69\x6e\x67'?t.className:'';
if(
t.classList.contains('\x62\x67-\x70\x72\x69\x6d\x61\x72\x79')||
t.classList.contains('\x62\x67-\x74\x65\x61\x6c')||
t.classList.contains('\x62\x67-\x67\x72\x65\x65\x6e')||
t.classList.contains('\x62\x67-\x62\x6c\x75\x65')||
t.classList.contains('\x71-\x62\x74\x6e--\x61\x63\x74\x69\x76\x65')||
t.classList.contains('\x61\x63\x74\x69\x76\x65')||
t.classList.contains('\x73\x65\x6c\x65\x63\x74\x65\x64')||
t.classList.contains('\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78--\x74\x72\x75\x74\x68\x79')||
t.classList.contains('\x71-\x72\x61\x64\x69\x6f--\x74\x72\x75\x74\x68\x79')||
(t.classList.contains('\x74\x65\x78\x74-\x77\x68\x69\x74\x65')&&!t.classList.contains('\x62\x67-\x77\x68\x69\x74\x65'))||
t.getAttribute('\x61\x72\x69\x61-\x70\x72\x65\x73\x73\x65\x64')==='\x74\x72\x75\x65'||
t.getAttribute('\x61\x72\x69\x61-\x73\x65\x6c\x65\x63\x74\x65\x64')==='\x74\x72\x75\x65'||
t.getAttribute('\x61\x72\x69\x61-\x63\x68\x65\x63\x6b\x65\x64')==='\x74\x72\x75\x65'||
(t.tagName==='\x49\x4e\x50\x55\x54'&&t.checked===true)
){
return true;
}
try{
const cs=window.getComputedStyle(t);
const bg=cs.backgroundColor||'';
const m=bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
if(m){
const r=parseInt(m[1],10),g=parseInt(m[2],10),b=parseInt(m[3],10);
const a=m[4]!==undefined?parseFloat(m[4]):1;
if(a>0.5&&!(r>235&&g>235&&b>235)){
return true;
}
}
}catch(e){}
}
return false;
}
function isQuasarOptionDisabled(el){
if(!el)return false;
const btn=el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x6c\x61\x62\x65\x6c')||el;
if(
btn.disabled===true||
btn.hasAttribute('\x64\x69\x73\x61\x62\x6c\x65\x64')||
btn.getAttribute('\x61\x72\x69\x61-\x64\x69\x73\x61\x62\x6c\x65\x64')==='\x74\x72\x75\x65'||
btn.classList.contains('\x64\x69\x73\x61\x62\x6c\x65\x64')||
btn.classList.contains('\x71-\x62\x74\x6e--\x64\x69\x73\x61\x62\x6c\x65\x64')
){
return true;
}
const innerInput=btn.querySelector('\x69\x6e\x70\x75\x74, \x62\x75\x74\x74\x6f\x6e');
if(innerInput&&(innerInput.disabled===true||innerInput.hasAttribute('\x64\x69\x73\x61\x62\x6c\x65\x64'))){
return true;
}
return false;
}
function _0x1031(candidate){
if(!candidate)return null;
const closestInteractive=candidate.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], [\x72\x6f\x6c\x65="\x63\x68\x65\x63\x6b\x62\x6f\x78"], [\x72\x6f\x6c\x65="\x72\x61\x64\x69\x6f"]');
if(closestInteractive)return closestInteractive;
const innerInteractive=candidate.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x69\x6e\x70\x75\x74');
if(innerInteractive)return innerInteractive.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x6c\x61\x62\x65\x6c')||innerInteractive;
const closestLabel=candidate.closest('\x6c\x61\x62\x65\x6c');
if(closestLabel)return closestLabel;
return candidate;
}
async function _0x1033(rawTarget,labelForLog=''){
const clickTarget=_0x1031(rawTarget);
if(!clickTarget)return false;
clickTarget.scrollIntoView({behavior:'\x69\x6e\x73\x74\x61\x6e\x74',block:'\x63\x65\x6e\x74\x65\x72'});
clickTarget.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
clickTarget.style.setProperty('\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77','\x30 \x30 \x31\x30\x70\x78 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(60);
for(let tryIdx=0;tryIdx<3;tryIdx++){
if(_0x1032(clickTarget)){
console.log(`[\uc635\uc158\uc120\ud0dd] [${labelForLog}] \ud65c\uc131 \uc0c1\ud0dc \ud655\uc778\ub428 (\uc2dc\ub3c4 ${tryIdx})`);
return true;
}
const rect=clickTarget.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const topEl=(cx>0&&cy>0&&document.elementFromPoint(cx,cy))||clickTarget;
const innerBtn=clickTarget.querySelector('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69\x6e\x70\x75\x74, \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78\x5f\x5f\x69\x6e\x6e\x65\x72, \x2e\x71-\x72\x61\x64\x69\x6f\x5f\x5f\x69\x6e\x6e\x65\x72')||clickTarget;
const dispatchTargets=[];
[topEl,innerBtn,clickTarget].forEach(t=>{
if(t&&!dispatchTargets.includes(t))dispatchTargets.push(t);
});
const eventOpts={bubbles:true,cancelable:true,composed:true,view:window,clientX:cx,clientY:cy,button:0,buttons:1};
if(tryIdx===0){
for(const t of dispatchTargets){
try{t.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',eventOpts));}catch(e){}
try{t.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',eventOpts));}catch(e){}
}
await _0x100c(45);
for(const t of dispatchTargets){
try{t.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',eventOpts));}catch(e){}
try{t.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',eventOpts));}catch(e){}
}
try{
if(typeof clickTarget.click==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')clickTarget.click();
}catch(e){}
await _0x100c(90);
if(!_0x1032(clickTarget)&&topEl!==clickTarget){
try{
if(typeof topEl.click==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')topEl.click();
}catch(e){}
await _0x100c(90);
}
}else if(tryIdx===1){
console.log(`[\uc635\uc158\uc120\ud0dd] [${labelForLog}] 1\ucc28 \ud074\ub9ad \ud6c4 \ubbf8\ud65c\uc131 -> 2\ucc28 \uc815\ubc00 \ud074\ub9ad \uc7ac\uc2dc\ub3c4...`);
try{innerBtn.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',eventOpts));}catch(e){}
await _0x100c(80);
if(!_0x1032(clickTarget)){
await _0x1013(topEl,cx,cy);
await _0x100c(90);
}
}else{
console.log(`[\uc635\uc158\uc120\ud0dd] [${labelForLog}] 2\ucc28 \ud074\ub9ad \ud6c4 \ubbf8\ud65c\uc131 -> 3\ucc28 \ud558\uc704 \uc694\uc18c \uac15\uc81c \ud074\ub9ad...`);
const subClickables=Array.from(clickTarget.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69\x6e\x70\x75\x74, \x73\x70\x61\x6e, \x64\x69\x76'))
.filter(el=>el.offsetHeight>0);
for(const sub of subClickables){
try{sub.click();}catch(e){}
await _0x100c(60);
if(_0x1032(clickTarget))break;
}
}
if(_0x1032(clickTarget)){
console.log(`[\uc635\uc158\uc120\ud0dd] [${labelForLog}] \ud074\ub9ad \ubc0f \ud65c\uc131\ud654 \uc644\ub8cc! (\uc2dc\ub3c4 ${tryIdx+1}\ud68c)`);
return true;
}
}
console.log(`[\uc635\uc158\uc120\ud0dd] [${labelForLog}] \ubb3c\ub9ac\uc801 \ud074\ub9ad \uc2dc\ud000\uc2a4 \uc804\uc1a1 \uc644\ub8cc`);
return true;
}
async function updatePeopleCountInEditForm(targetPeopleNum){
if(!targetPeopleNum)return false;
const pNum=(targetPeopleNum||'').toString().replace(/[^\d]/g,'')||targetPeopleNum;
const targetText=`${pNum}\uba85`;
console.log(`[\uac00\uaca9\uc218\uc815] \uc778\uc6d0 \ubcc0\uacbd \ud0d0\uc0c9 (\ubaa9\ud45c: ${targetText})...`);
const findPeopleBtn=()=>{
let found=null;
const headers=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c, \x70, \x68\x36, \x68\x35, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x6c\x61\x62\x65\x6c'))
.filter(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt.includes('\uc694\uccad\uc778\uc6d0')||txt.includes('\uc694\uccad\uc778\uc6d0\uc744\uc120\ud0dd\ud558\uc138\uc694')||txt.includes('\uc778\uc6d0\uc120\ud0dd'))&&el.offsetHeight>0;
});
if(headers.length>0){
const headerEl=headers.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
let container=headerEl.parentElement;
for(let depth=0;depth<5&&container;depth++){
const candidates=Array.from(container.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=el.textContent.trim().replace(/\s+/g,'');
return txt===targetText||txt===`${pNum}\uc778`;
});
if(candidates.length>0){
const btnMatch=candidates.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'));
found=_0x1031(btnMatch||candidates[0]);
break;
}
container=container.parentElement;
}
}
if(!found){
const allButtons=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=el.textContent.trim().replace(/\s+/g,'');
return txt===targetText||txt===`${pNum}\uc778`;
});
if(allButtons.length>0){
const btnMatch=allButtons.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'));
found=_0x1031(btnMatch||allButtons[0]);
}
}
if(!found){
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
let node;
while((node=walker.nextNode())){
const txt=node.textContent.trim().replace(/\s+/g,'');
if(txt===targetText||txt===`${pNum}\uc778`){
const p=node.parentElement;
if(p&&p.offsetHeight>0&&!['\x53\x43\x52\x49\x50\x54','\x53\x54\x59\x4c\x45'].includes(p.tagName)){
found=_0x1031(p);
break;
}
}
}
}
return found;
};
let clickTarget=findPeopleBtn();
if(!clickTarget){
console.warn(`[\uac00\uaca9\uc218\uc815] \uc778\uc6d0 [${targetText}] \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\ud1b5\uacfc)`);
return false;
}
if(isQuasarOptionDisabled(clickTarget)&&String(pNum)!=='\x32'){
console.log(`[\uac00\uaca9\uc218\uc815] \uc778\uc6d0 [${targetText}] \ubc84\ud2bc\uc774 \uc7a0\uae08(disabled) \uc0c1\ud0dc\uc785\ub2c8\ub2e4 -> '\ubb34\uad00' \uac15\uc81c \uc804\ud658 \ubc0f \uc7a0\uae08 \ud574\uc81c \ub300\uae30...`);
await updateJoinConditionInEditForm('\ubb34\uad00');
for(let w=0;w<10;w++){
await _0x100c(80);
clickTarget=findPeopleBtn()||clickTarget;
if(!isQuasarOptionDisabled(clickTarget)){
console.log(`[\uac00\uaca9\uc218\uc815] \uc778\uc6d0 [${targetText}] \ubc84\ud2bc \uc7a0\uae08(disabled) \ud574\uc81c \ud655\uc778 \uc644\ub8cc!`);
break;
}
}
}
if(_0x1032(clickTarget)){
console.log(`[\uac00\uaca9\uc218\uc815] \uc778\uc6d0 [${targetText}] \uc774\ubbf8 \uc120\ud0dd\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4.`);
return true;
}
console.log(`[\uac00\uaca9\uc218\uc815] \uc778\uc6d0 [${targetText}] \ud074\ub9ad\ud558\uc5ec \ubcc0\uacbd\ud569\ub2c8\ub2e4.`);
await _0x1033(clickTarget,`\uc778\uc6d0:${targetText}`);
return true;
}
function __t82NormCondition(v){
const raw=String(v||'').replace(/\s+/g,'');
if(/불가/.test(raw))return'\ubb34\uad00';
if(/부부|커플|남여만|남녀만/.test(raw))return'\ubd80\ubd80\x2f\ucee4\ud50c';
if(/남자|남성|남남만/.test(raw))return'\ub0a8\uc790';
if(/여자|여성|여여만/.test(raw))return'\uc5ec\uc790';
return'\ubb34\uad00';
}
function __t82TargetCondition(item){
const cond=__t82NormCondition(item&&item.condition);
const m=String((item&&item.sizenum)||'').match(/\d+/);
if(cond==='\ubd80\ubd80\x2f\ucee4\ud50c'&&m&&m[0]!=='\x32')return'\ubb34\uad00';
return cond;
}
function __t82CadyKind(raw){
const s=String(raw||'').replace(/\s+/g,'');
if(/신입|교육생/.test(s))return'\uad50\uc721\uc0dd\uce90\ub514';
if(/운전|드라이빙|특수/.test(s))return'\uc6b4\uc804\uce90\ub514';
if(/마샬/.test(s))return'\ub9c8\uc0ec';
if(/노캐디|셀프/.test(s))return'\ub178\uce90\ub514';
return'\uce90\ub514';
}
function __t82CardOptions(rawTxt){
const txt=String(rawTxt||'');
const lines=txt.split(/\n+/).map(l=>l.replace(/\s+/g,''));
const m=txt.match(/(무관|부부\s*[^\s\d가-힣]?\s*커플|남[자성]|여[자성])\s*\d\s*명/);
const kindLine=lines.length>1?lines.find(l=>/^(?:캐디|노캐디|운전캐디|드라이빙캐디|교육생캐디|신입캐디|마샬|마샬캐디)$/.test(l)):null;
return{noCady:lines.length>1?lines.includes('\ub178\uce90\ub514'):null,cadyKind:kindLine?__t82CadyKind(kindLine):null,condition:m?__t82NormCondition(m[1]):''};
}
function __t82OptionsDiff(item,opts){
const diff=[];
if(!item||!opts)return diff;
const wantKind=__t82CadyKind(item.cady||'\uce90\ub514');
if(opts.cadyKind){
if(wantKind!==opts.cadyKind)diff.push(opts.cadyKind+' \u2794 '+wantKind);
}else if(opts.noCady!==null&&opts.noCady!==undefined){
const wantNo=wantKind==='\ub178\uce90\ub514';
if(wantNo!==opts.noCady)diff.push(opts.noCady?'\ub178\uce90\ub514 \u2794 \uce90\ub514':'\uce90\ub514 \u2794 \ub178\uce90\ub514');
else if(item.manualCady&&!wantNo&&wantKind!=='\uce90\ub514')diff.push('\uce90\ub514 \u2794 '+wantKind);
}else if(item.manualCady&&wantKind!=='\uce90\ub514'){
diff.push('\uce90\ub514 \u2794 '+wantKind);
}
if(item.roomType!=='\uc591\ub3c4'&&opts.condition){
const want=__t82TargetCondition(item);
if(want!==opts.condition)diff.push(opts.condition+' \u2794 '+want);
}
return diff;
}
function __t82FindFormOption(words){
const els=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x6c\x61\x62\x65\x6c'))
.filter(el=>el.offsetHeight>0&&words.includes(el.textContent.trim().replace(/\s+/g,'')));
return els.length?_0x1031(els[0]):null;
}
async function __t82EnsureCoupleConsistent(tag){
try{
for(let i=0;i<2;i++){
const couple=__t82FindFormOption(['\ubd80\ubd80\x2f\ucee4\ud50c','\ubd80\ubd80\ucee4\ud50c','\ubd80\ubd80\u00b7\ucee4\ud50c','\ubd80\ubd80\u318d\ucee4\ud50c']);
if(!couple||!_0x1032(couple))return true;
let activePeople='';
for(const n of['\x31','\x32','\x33','\x34']){
const b=__t82FindFormOption([n+'\uba85',n+'\uc778']);
if(b&&_0x1032(b)){activePeople=n;break;}
}
if(!activePeople||activePeople==='\x32')return true;
console.warn('['+tag+'] \ubd80\ubd80\x2f\ucee4\ud50c\uc778\ub370 \uc778\uc6d0\uc774 '+activePeople+'\uba85 \u2192 \uc870\uac74\uc744 \ubb34\uad00\uc73c\ub85c \ubc14\ub85c\uc7a1\uc74c');
await updateJoinConditionInEditForm('\ubb34\uad00');
await _0x100c(300);
}
}catch(e){}
return true;
}
async function updateJoinConditionInEditForm(targetCondition='\ubb34\uad00'){
let raw=(targetCondition||'\ubb34\uad00').toString().trim();
let cleanTarget='\ubb34\uad00';
if(raw==='\ub0a8\uc790'||raw==='\ub0a8\uc790\ub9cc'||raw==='\ub0a8\uc131'||raw==='\ub0a8\uc131\ub9cc'||raw==='\ub0a8\uc790 \uc804\uc6a9'||raw==='\ub0a8\uc131 \uc804\uc6a9'||raw==='\ub0a8\ub0a8\ub9cc'||raw.includes('\ub0a8\uc790')||raw.includes('\ub0a8\uc131')){
cleanTarget='\ub0a8\uc790';
}else if(raw==='\uc5ec\uc790'||raw==='\uc5ec\uc790\ub9cc'||raw==='\uc5ec\uc131'||raw==='\uc5ec\uc131\ub9cc'||raw==='\uc5ec\uc790 \uc804\uc6a9'||raw==='\uc5ec\uc131 \uc804\uc6a9'||raw==='\uc5ec\uc5ec\ub9cc'||raw.includes('\uc5ec\uc790')||raw.includes('\uc5ec\uc131')){
cleanTarget='\uc5ec\uc790';
}else if(raw==='\ubd80\ubd80\x2f\ucee4\ud50c'||raw==='\ub0a8\uc5ec\ub9cc'||raw==='\ub0a8\ub140\ub9cc'||raw==='\ubd80\ubd80'||raw==='\ucee4\ud50c'||raw.includes('\ubd80\ubd80')||raw.includes('\ucee4\ud50c')){
cleanTarget='\ubd80\ubd80\x2f\ucee4\ud50c';
}else{
cleanTarget='\ubb34\uad00';
}
console.log(`[\uc218\uc815] \uc870\uc778 \uc870\uac74 \ud0d0\uc0c9 \ubc0f \uc120\ud0dd -> \ubaa9\ud45c: [${cleanTarget}] (\uc785\ub825: ${raw})...`);
const matchWords=[cleanTarget];
if(cleanTarget==='\ub0a8\uc790')matchWords.push('\ub0a8\uc131','\ub0a8\uc131\ub9cc','\ub0a8\uc790\ub9cc','\ub0a8');
if(cleanTarget==='\uc5ec\uc790')matchWords.push('\uc5ec\uc131','\uc5ec\uc131\ub9cc','\uc5ec\uc790\ub9cc','\uc5ec');
if(cleanTarget==='\ubd80\ubd80\x2f\ucee4\ud50c')matchWords.push('\ubd80\ubd80','\ucee4\ud50c','\ubd80\ubd80\ucee4\ud50c','\ubd80\ubd80\u00b7\ucee4\ud50c','\ubd80\ubd80\u318d\ucee4\ud50c');
if(cleanTarget==='\ubb34\uad00')matchWords.push('\uc131\ubcc4\ubb34\uad00','\uc870\uac74\ubb34\uad00');
let targetBtn=null;
const headers=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x6c\x61\x62\x65\x6c, \x70, \x68\x36, \x68\x35, \x2e\x71-\x66\x69\x65\x6c\x64\x5f\x5f\x6c\x61\x62\x65\x6c'))
.filter(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt.includes('\uc870\uc778\uc870\uac74')||txt.includes('\uc870\uc778\uc870\uac74\uc744\uc120\ud0dd\ud558\uc138\uc694')||txt.includes('\uc870\uac74\uc120\ud0dd')||txt.includes('\uc131\ubcc4'))&&el.offsetHeight>0;
});
if(headers.length>0){
const headerEl=headers.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
let container=headerEl.parentElement;
for(let depth=0;depth<5&&container;depth++){
const candidates=Array.from(container.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=el.textContent.trim().replace(/\s+/g,'');
return matchWords.some(w=>txt===w);
});
if(candidates.length>0){
const directBtn=candidates.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'));
const bestCandidate=directBtn||candidates.sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0];
targetBtn=_0x1031(bestCandidate);
break;
}
container=container.parentElement;
}
}
if(!targetBtn){
const allCandidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, \x6c\x61\x62\x65\x6c, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x71-\x62\x74\x6e\x5f\x5f\x63\x6f\x6e\x74\x65\x6e\x74, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0)return false;
const txt=el.textContent.trim().replace(/\s+/g,'');
return matchWords.some(w=>txt===w);
});
if(allCandidates.length>0){
const directBtn=allCandidates.find(el=>el.matches('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||el.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x2e\x71-\x63\x68\x65\x63\x6b\x62\x6f\x78, \x2e\x71-\x72\x61\x64\x69\x6f, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'));
targetBtn=_0x1031(directBtn||allCandidates[0]);
}
}
if(!targetBtn){
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
let node;
while((node=walker.nextNode())){
const txt=node.textContent.trim().replace(/\s+/g,'');
if(matchWords.some(w=>txt===w)){
const p=node.parentElement;
if(p&&p.offsetHeight>0&&!['\x53\x43\x52\x49\x50\x54','\x53\x54\x59\x4c\x45'].includes(p.tagName)){
targetBtn=_0x1031(p);
break;
}
}
}
}
if(targetBtn){
const clickTarget=_0x1031(targetBtn);
if(_0x1032(clickTarget)){
console.log(`[\uc218\uc815] \uc870\uc778 \uc870\uac74 [${cleanTarget}] \uc774\ubbf8 \uc120\ud0dd\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4.`);
return true;
}
console.log(`[\uc218\uc815] \uc870\uc778 \uc870\uac74 [${cleanTarget}] \ud074\ub9ad \uc120\ud0dd!`);
await _0x1033(clickTarget,`\uc870\uc778\uc870\uac74:${cleanTarget}`);
await _0x100c(200);
return true;
}else{
console.warn(`[\uc218\uc815] \uc870\uc778 \uc870\uac74 [${cleanTarget}] \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568`);
}
return false;
}
var _submittedButtonsSet=window._submittedButtonsSet||new WeakSet();
var _replacedCardsSet=window._replacedCardsSet||new WeakSet();
var _submitLocked=false;
var _submittedUrls=window._submittedUrls||new Set();
var _submittedItems=window._submittedItems||new Set();
var _priceUpdateRunning=false;
function findEditSubmitButton(){
const allCandidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x73\x75\x62\x6d\x69\x74"], [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x64\x69\x76, \x73\x70\x61\x6e, \x61'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<80)return false;
if(_submittedButtonsSet.has(el)||el.disabled)return false;
if(el.style.pointerEvents==='\x6e\x6f\x6e\x65')return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt==='\uc218\uc815\ud558\uae30'||txt==='\uc218\uc815\uc644\ub8cc'||txt==='\uc218\uc815'||txt==='\ub4f1\ub85d\ud558\uae30';
});
if(allCandidates.length===0){
const subCandidates=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<80)return false;
if(_submittedButtonsSet.has(el)||el.disabled)return false;
if(el.style.pointerEvents==='\x6e\x6f\x6e\x65')return false;
const txt=(el.innerText||el.textContent||'').trim().replace(/\s+/g,'');
return txt.includes('\uc218\uc815')&&txt.length<=6;
});
allCandidates.push(...subCandidates);
}
if(allCandidates.length===0)return null;
allCandidates.sort((a,b)=>{
const aIsBtn=(a.tagName==='\x42\x55\x54\x54\x4f\x4e'||a.classList.contains('\x71-\x62\x74\x6e')||a.getAttribute('\x72\x6f\x6c\x65')==='\x62\x75\x74\x74\x6f\x6e')?100:0;
const bIsBtn=(b.tagName==='\x42\x55\x54\x54\x4f\x4e'||b.classList.contains('\x71-\x62\x74\x6e')||b.getAttribute('\x72\x6f\x6c\x65')==='\x62\x75\x74\x74\x6f\x6e')?100:0;
const aExact=(a.innerText||a.textContent||'').trim().replace(/\s+/g,'')==='\uc218\uc815\ud558\uae30'?50:0;
const bExact=(b.innerText||b.textContent||'').trim().replace(/\s+/g,'')==='\uc218\uc815\ud558\uae30'?50:0;
const aTop=a.getBoundingClientRect().top;
const bTop=b.getBoundingClientRect().top;
return(bIsBtn+bExact+bTop/10)-(aIsBtn+aExact+aTop/10);
});
const best=allCandidates[0];
return best.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||best;
}
var isEditSubmittingLock=false;
function resetEditSubmitLock(){
isEditSubmittingLock=false;
_submitLocked=false;
}
const __t82Report={
data:null,
pending:null,
items:[],
_norm(s){return String(s||'').replace(/[^\d]/g,'');},
_findItem(golf,date,time){
const t=this._norm(time);
return this.items.find(it=>it.golf===golf&&String(it.date)===String(date)&&this._norm(it.time)===t)||null;
},
async start(title,items){
const resume=Boolean(window.__t82ResumeFlag);
window.__t82ResumeFlag=false;
this.items=(items||[]).slice();
this.pending=null;
if(resume&&!this.data){
try{
const res=await new Promise(r=>chrome.storage.local.get(['\x67\x6f\x6c\x66\x6d\x6f\x6e\x5f\x6c\x61\x73\x74\x5f\x72\x65\x70\x6f\x72\x74'],r));
const st=res&&res.golfmon_last_report;
if(st&&st.status==='\x72\x75\x6e\x6e\x69\x6e\x67'&&Date.now()-(st.updatedAt||0)<15*60*1000)this.data=st;
}catch(e){}
}
if(resume&&this.data&&this.data.status==='\x72\x75\x6e\x6e\x69\x6e\x67'){
this.data.resumedCount=(this.data.resumedCount||0)+1;
}else{
this.data={
title,status:'\x72\x75\x6e\x6e\x69\x6e\x67',startedAt:Date.now(),finishedAt:0,updatedAt:Date.now(),
total:this.items.length,seen:false,resumedCount:0,
counts:{'\uc218\uc815':0,'\uc2e0\uaddc\ub4f1\ub85d':0,'\ub3d9\uc77c\uc720\uc9c0':0,'\uac74\ub108\ub700':0,'\uc2e4\ud328':0},
entries:[]
};
}
this.save();
},
begin(golf,date,time){
if(!this.data)return;
this.finalizePending();
this.pending={golf,date,time};
window.__t82LastWarn='';
},
record(kind,golf,date,time,reason,regIdHint,roomTypeHint){
if(!this.data)return;
const it=this._findItem(golf,date,time);
const entry={
kind,golf:golf||'',date:date||'',time:time||'',reason:reason||'',
regId:regIdHint||(it&&it.regId)||'',rawGolf:(it&&it.rawGolf)||'',
roomType:roomTypeHint||(it&&it.roomType)||''
};
this.data.entries.push(entry);
this.data.counts[kind]=(this.data.counts[kind]||0)+1;
if(this.pending&&this.pending.golf===golf&&this._norm(this.pending.time)===this._norm(time))this.pending=null;
this.save();
},
finalizePending(){
if(!this.pending||!this.data)return;
const p=this.pending;
this.pending=null;
const why=String(window.__t82LastWarn||'').replace(/^\[[^\]]*\]\s*/,'').slice(0,120)||'\ucc98\ub9ac \uacb0\uacfc \uc5c6\uc774 \ub118\uc5b4\uac10';
this.record('\uc2e4\ud328',p.golf,p.date,p.time,why);
},
finish(status){
if(!this.data)return;
this.finalizePending();
this.data.status=status;
this.data.finishedAt=Date.now();
this.save();
},
save(){
if(!this.data)return;
this.data.updatedAt=Date.now();
try{chrome.storage.local.set({golfmon_last_report:this.data});}catch(e){}
},
onMessage(msg){
if(!msg||!msg.type)return;
const t=msg.type;
if(t==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x50\x52\x4f\x47\x52\x45\x53\x53'||t==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x50\x52\x4f\x47\x52\x45\x53\x53'){
this.begin(msg.golf,msg.date,msg.time);
}else if(t==='\x49\x54\x45\x4d\x5f\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x55\x43\x43\x45\x53\x53'||t==='\x49\x54\x45\x4d\x5f\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x55\x43\x43\x45\x53\x53'){
const it=msg.item||{};
const kind=msg.isSkipped?'\ub3d9\uc77c\uc720\uc9c0':(msg.kind==='\x72\x65\x67\x69\x73\x74\x65\x72'?'\uc2e0\uaddc\ub4f1\ub85d':'\uc218\uc815');
this.record(kind,it.golf,it.date,msg.newTime||it.time,msg.note||'',msg.regId||it.regId,it.roomType);
}else if(t==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44'){
this.record(msg.failed?'\uc2e4\ud328':'\uac74\ub108\ub700',msg.golf,msg.date,msg.time,msg.reason||'');
}else if(t==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44'||t==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44'){
this.finish('\x64\x6f\x6e\x65');
}else if(t==='\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x54\x4f\x50\x50\x45\x44'||t==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x54\x4f\x50\x50\x45\x44'){
this.finish('\x73\x74\x6f\x70\x70\x65\x64');
}
},
showPanel(){
const d=this.data;
if(!d)return;
const old=document.getElementById('\x74\x38\x32\x5f\x72\x65\x73\x75\x6c\x74\x5f\x70\x61\x6e\x65\x6c');
if(old)old.remove();
const c=d.counts||{};
const esc=(s)=>String(s||'').replace(/[&<>"]/g,ch=>({'&':'&\x61\x6d\x70;','<':'&\x6c\x74;','>':'&\x67\x74;','"':'&\x71\x75\x6f\x74;'}[ch]));
const problems=(d.entries||[]).filter(e=>e.kind==='\uc2e4\ud328'||e.kind==='\uac74\ub108\ub700');
const notes=(d.entries||[]).filter(e=>(e.kind==='\uc218\uc815'||e.kind==='\uc2e0\uaddc\ub4f1\ub85d')&&e.reason);
const noteRows=notes.slice(0,20).map(e=>`<div style="padding:6px 0;border-top:1px solid #eef2f7;font-size:12px;line-height:1.4;">
                <b style="color:#7c3aed">\ucc38\uace0</b> <span style="color:#0f172a;font-weight:600;">${esc(e.golf)}</span> ${esc(e.date)} ${esc(e.time)} ${e.roomType?'<\x73\x70\x61\x6e \x73\x74\x79\x6c\x65="\x63\x6f\x6c\x6f\x72\x3a\x23\x36\x34\x37\x34\x38\x62">['+esc(e.roomType)+']<\x2f\x73\x70\x61\x6e>':''}
                <div style="color:#475569;">${esc(e.reason)}</div></div>`).join('');
const chip=(label,n,bg,fg)=>`<span style="display:inline-block;margin:2px 4px 2px 0;padding:3px 9px;border-radius:999px;background:${bg};color:${fg};font-weight:700;font-size:12px;">${label} ${n||0}</span>`;
const rows=problems.slice(0,40).map(e=>`<div style="padding:6px 0;border-top:1px solid #eef2f7;font-size:12px;line-height:1.4;">
                <b style="color:${e.kind==='\uc2e4\ud328'?'\x23\x64\x63\x32\x36\x32\x36':'\x23\x62\x34\x35\x33\x30\x39'}">${e.kind}</b>
                <span style="color:#0f172a;font-weight:600;">${esc(e.golf)}</span> ${esc(e.date)} ${esc(e.time)} ${e.roomType?'<\x73\x70\x61\x6e \x73\x74\x79\x6c\x65="\x63\x6f\x6c\x6f\x72\x3a\x23\x36\x34\x37\x34\x38\x62">['+esc(e.roomType)+']<\x2f\x73\x70\x61\x6e>':''}
                <div style="color:#475569;">${esc(e.reason)}</div></div>`).join('');
const panel=document.createElement('\x64\x69\x76');
panel.id='\x74\x38\x32\x5f\x72\x65\x73\x75\x6c\x74\x5f\x70\x61\x6e\x65\x6c';
panel.setAttribute('\x73\x74\x79\x6c\x65','\x70\x6f\x73\x69\x74\x69\x6f\x6e\x3a\x66\x69\x78\x65\x64;\x72\x69\x67\x68\x74\x3a\x31\x36\x70\x78;\x62\x6f\x74\x74\x6f\x6d\x3a\x39\x30\x70\x78;\x7a-\x69\x6e\x64\x65\x78\x3a\x32\x31\x34\x37\x34\x38\x33\x36\x34\x36;\x77\x69\x64\x74\x68\x3a\x33\x34\x30\x70\x78;\x6d\x61\x78-\x68\x65\x69\x67\x68\x74\x3a\x37\x30\x76\x68;\x6f\x76\x65\x72\x66\x6c\x6f\x77\x3a\x61\x75\x74\x6f;\x62\x61\x63\x6b\x67\x72\x6f\x75\x6e\x64\x3a\x23\x66\x66\x66;\x62\x6f\x72\x64\x65\x72\x3a\x31\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x65\x32\x65\x38\x66\x30;\x62\x6f\x72\x64\x65\x72-\x72\x61\x64\x69\x75\x73\x3a\x31\x34\x70\x78;\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77\x3a\x30 \x31\x32\x70\x78 \x33\x32\x70\x78 \x72\x67\x62\x61(\x31\x35,\x32\x33,\x34\x32,\x2e\x31\x38);\x70\x61\x64\x64\x69\x6e\x67\x3a\x31\x34\x70\x78 \x31\x34\x70\x78 \x31\x30\x70\x78;\x66\x6f\x6e\x74-\x66\x61\x6d\x69\x6c\x79\x3a-\x61\x70\x70\x6c\x65-\x73\x79\x73\x74\x65\x6d,"\x4d\x61\x6c\x67\x75\x6e \x47\x6f\x74\x68\x69\x63",\x73\x61\x6e\x73-\x73\x65\x72\x69\x66;\x63\x6f\x6c\x6f\x72\x3a\x23\x30\x66\x31\x37\x32\x61;');
const statusLabel=d.status==='\x73\x74\x6f\x70\x70\x65\x64'?'\uc911\ub2e8\ub428':'\uc644\ub8cc';
panel.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                <b style="font-size:14px;">${esc(d.title||'\uace8\ud504\ubaac \uc791\uc5c5')} \uacb0\uacfc \u00b7 ${statusLabel}</b>
                <button id="t82_result_close" style="border:0;background:#f1f5f9;border-radius:8px;padding:4px 10px;cursor:pointer;font-size:12px;">\ub2eb\uae30</button></div>
            <div>${chip('\uc218\uc815',c['\uc218\uc815'],'\x23\x64\x63\x66\x63\x65\x37','\x23\x31\x36\x36\x35\x33\x34')}${chip('\uc2e0\uaddc\ub4f1\ub85d',c['\uc2e0\uaddc\ub4f1\ub85d'],'\x23\x64\x62\x65\x61\x66\x65','\x23\x31\x65\x34\x30\x61\x66')}${chip('\ub3d9\uc77c\uc720\uc9c0',c['\ub3d9\uc77c\uc720\uc9c0'],'\x23\x66\x31\x66\x35\x66\x39','\x23\x33\x33\x34\x31\x35\x35')}${chip('\uac74\ub108\ub700',c['\uac74\ub108\ub700'],'\x23\x66\x65\x66\x33\x63\x37','\x23\x39\x32\x34\x30\x30\x65')}${chip('\uc2e4\ud328',c['\uc2e4\ud328'],'\x23\x66\x65\x65\x32\x65\x32','\x23\x39\x39\x31\x62\x31\x62')}</div>
            ${problems.length?`<div style="margin-top:8px;font-size:12px;color:#64748b;">\uc2e4\ud328\u00b7\uac74\ub108\ub700 ${problems.length}\uac74 (\uc624\ud1a0\ub9e4\ud2f0 \ucc3d\uc758 [\uc2e4\ud328\u00b7\uac74\ub108\ub700\ub9cc \ub2e4\uc2dc \uc120\ud0dd]\uc73c\ub85c \ub2e4\uc2dc \ub3cc\ub9b4 \uc218 \uc788\uc74c)</div>${rows}`:'<\x64\x69\x76 \x73\x74\x79\x6c\x65="\x6d\x61\x72\x67\x69\x6e-\x74\x6f\x70\x3a\x38\x70\x78;\x66\x6f\x6e\x74-\x73\x69\x7a\x65\x3a\x31\x32\x70\x78;\x63\x6f\x6c\x6f\x72\x3a\x23\x31\x36\x36\x35\x33\x34;">\uc2e4\ud328\u00b7\uac74\ub108\ub700 \uc5c6\uc774 \ubaa8\ub450 \ucc98\ub9ac\ub410\uc2b5\ub2c8\ub2e4\x2e<\x2f\x64\x69\x76>'}
            ${notes.length?`<div style="margin-top:10px;font-size:12px;color:#64748b;">\uc2e0\uccad\uc790\uac00 \uc788\ub358 \uae00 ${notes.length}\uac74 (\ucc38\uace0)</div>${noteRows}`:''}`;
document.body.appendChild(panel);
const btn=document.getElementById('\x74\x38\x32\x5f\x72\x65\x73\x75\x6c\x74\x5f\x63\x6c\x6f\x73\x65');
if(btn)btn.onclick=()=>panel.remove();
}
};
try{
if(chrome&&chrome.runtime&&chrome.runtime.sendMessage&&!chrome.runtime.__t82ReportWrapped){
const __t82OrigSend=chrome.runtime.sendMessage.bind(chrome.runtime);
chrome.runtime.sendMessage=function(msg){
try{__t82Report.onMessage(msg);}catch(e){}
return __t82OrigSend.apply(null,arguments);
};
chrome.runtime.__t82ReportWrapped=true;
}
}catch(e){}
window.__t82LastSubmitFail='';
function _0x106a(){
const t0=performance.now();
const texts=[];
const pushText=(el)=>{
try{
const txt=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
if(txt&&txt.length<=200&&!texts.includes(txt))texts.push(txt);
}catch(e){}
};
const sel='\x2e\x71-\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e, \x2e\x71-\x6e\x6f\x74\x69\x66\x69\x63\x61\x74\x69\x6f\x6e\x73\x5f\x5f\x6c\x69\x73\x74, \x2e\x71-\x64\x69\x61\x6c\x6f\x67, [\x72\x6f\x6c\x65="\x61\x6c\x65\x72\x74"], [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"], \x2e\x71-\x62\x61\x6e\x6e\x65\x72, \x2e\x74\x6f\x61\x73\x74, \x2e\x73\x6e\x61\x63\x6b\x62\x61\x72';
const okRe=/수정\s*되었|수정\s*완료|등록\s*되었|등록\s*완료|저장\s*되었/;
const failRe=/불가|할\s*수\s*없|실패|초과|최대\s*\d|오류|에러|권한|거부|제한|신청자|신청\s*중|마감된|삭제된|존재하지/;
let obs=null;
try{
obs=new MutationObserver(muts=>{
for(const m of muts){
for(const n of m.addedNodes){
if(!(n instanceof Element))continue;
if(n.id==='\x67\x6d\x5f\x68\x75\x64\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c'||(n.closest&&n.closest('\x23\x67\x6d\x5f\x68\x75\x64\x5f\x73\x74\x61\x74\x75\x73\x5f\x70\x61\x6e\x65\x6c, \x23\x74\x38\x32\x5f\x72\x65\x73\x75\x6c\x74\x5f\x70\x61\x6e\x65\x6c')))continue;
if(n.matches&&n.matches(sel))pushText(n);
else if(n.closest&&n.closest(sel))pushText(n.closest(sel));
else if(n.querySelectorAll)n.querySelectorAll(sel).forEach(pushText);
const tx=(n.innerText||n.textContent||'').trim();
if(tx&&tx.length<=150&&(okRe.test(tx)||failRe.test(tx))){
let p=n,floating=false;
for(let up=0;up<5&&p&&p!==document.body;up++,p=p.parentElement){
const pos=getComputedStyle(p).position;
if(pos==='\x66\x69\x78\x65\x64'||pos==='\x61\x62\x73\x6f\x6c\x75\x74\x65'||pos==='\x73\x74\x69\x63\x6b\x79'){floating=true;break;}
}
if(floating)pushText(n);
}
}
}
});
obs.observe(document.body,{childList:true,subtree:true});
}catch(e){}
const startHref=location.href;
return{
async finish(maxWaitMs=3500){
const getStatuses=()=>{
try{
return performance.getEntriesByType('\x72\x65\x73\x6f\x75\x72\x63\x65')
.filter(e=>e.startTime>=t0&&/\/api\/booking\/(?:post_|put_|update|modify|edit|write)|post_transfer_join/i.test(e.name))
.map(e=>e.responseStatus||0);
}catch(e){return[];}
};
const start=Date.now();
while(Date.now()-start<maxWaitMs){
document.querySelectorAll(sel).forEach(el=>{if(el.offsetHeight>0)pushText(el);});
const st=getStatuses();
if(st.some(s=>s>=400)||texts.some(t=>okRe.test(t)||failRe.test(t))||st.some(s=>s>=200&&s<300)){
await _0x100c(300);
document.querySelectorAll(sel).forEach(el=>{if(el.offsetHeight>0)pushText(el);});
break;
}
await _0x100c(150);
}
try{if(obs)obs.disconnect();}catch(e){}
const statuses=getStatuses();
const failText=texts.find(t=>failRe.test(t)&&!okRe.test(t))||'';
const okText=texts.find(t=>okRe.test(t))||'';
const badStatus=statuses.find(s=>s>=400);
let failed=false,reason='';
if(badStatus){failed=true;reason=failText||`\uace8\ud504\ubaac \uc11c\ubc84\uac00 \uac70\uc808\ud568 (HTTP ${badStatus})`;}
else if(failText&&!okText){failed=true;reason=failText;}
const verified=Boolean(okText||statuses.some(s=>s>=200&&s<300));
console.log(`[\uacb0\uacfc\ud655\uc778] \uc11c\ubc84\uc751\ub2f5=[${statuses.join(',')||'\uc5c6\uc74c'}] \uc548\ub0b4=[${texts.join(' \x2f ').slice(0,200)||'\uc5c6\uc74c'}] -> ${failed?'\uc2e4\ud328\x3a '+reason:(verified?'\uc131\uacf5 \ud655\uc778':'\ud655\uc778 \ubd88\uac00(\uc131\uacf5\uc73c\ub85c \ucc98\ub9ac)')}`);
return{failed,reason,verified,texts,statuses,navigated:location.href!==startHref};
}
};
}
async function _0x106b(submitBtn,item=null){
if(!submitBtn)return false;
const currentUrlKey=window.location.href;
const itemKey=item?`${item.golf}_${item.date}_${item.time}_${item.fee}`:'';
if(isEditSubmittingLock||
_submitLocked||
_submittedButtonsSet.has(submitBtn)||
submitBtn.disabled){
console.warn("[\uac00\uaca9\uc218\uc815] \uc774\ubbf8 \uc81c\ucd9c \uc9c4\ud589 \uc911\uc778 '\uc218\uc815\ud558\uae30'\uc785\ub2c8\ub2e4\x2e \uc911\ubcf5 \ud074\ub9ad \uc6d0\ucc9c \ucc28\ub2e8!");
return true;
}
isEditSubmittingLock=true;
_submitLocked=true;
_submittedUrls.add(currentUrlKey);
if(itemKey)_submittedItems.add(itemKey);
try{
if(document.activeElement&&typeof document.activeElement.blur==='\x66\x75\x6e\x63\x74\x69\x6f\x6e'){
document.activeElement.blur();
}
}catch(e){}
await _0x100c(150);
const targetEl=submitBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"]')||submitBtn;
targetEl.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
targetEl.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x35\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
targetEl.style.setProperty('\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77','\x30 \x30 \x31\x36\x70\x78 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(150);
try{
targetEl.click();
}catch(e){
const rect=targetEl.getBoundingClientRect();
const opts={clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2,bubbles:true,cancelable:true,view:window};
targetEl.dispatchEvent(new MouseEvent('\x63\x6c\x69\x63\x6b',opts));
}
[targetEl,submitBtn].forEach(el=>{
if(!el)return;
_submittedButtonsSet.add(el);
el.disabled=true;
el.setAttribute('\x64\x69\x73\x61\x62\x6c\x65\x64','\x74\x72\x75\x65');
el.classList.add('\x64\x69\x73\x61\x62\x6c\x65\x64','\x71-\x62\x74\x6e--\x64\x69\x73\x61\x62\x6c\x65\x64');
el.style.setProperty('\x70\x6f\x69\x6e\x74\x65\x72-\x65\x76\x65\x6e\x74\x73','\x6e\x6f\x6e\x65','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
el.style.setProperty('\x6f\x70\x61\x63\x69\x74\x79','\x30\x2e\x33','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
el.style.setProperty('\x63\x75\x72\x73\x6f\x72','\x6e\x6f\x74-\x61\x6c\x6c\x6f\x77\x65\x64','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
});
console.log("[\uac00\uaca9\uc218\uc815] '\uc218\uc815\ud558\uae30' \ubc84\ud2bc \ub2e8 \x31\ud68c \ud074\ub9ad \uc644\ub8cc (\ucd94\uac00 \uc911\ubcf5 \ud074\ub9ad \x31\x30\x30% \uc6d0\ucc9c \ucc28\ub2e8)");
return true;
}
async function _0x106c(item,maxAttempts=15){
console.log(`[\uac00\uaca9\uc218\uc815] \uc218\uc815 \ud3fc \ucc98\ub9ac \uc2dc\uc791: \ubaa9\ud45c \uadf8\ub9b0\ud53c [${item.fee}\ub9cc], \ubaa9\ud45c \uc778\uc6d0 [${item.sizenum||'\ubbf8\uc9c0\uc815'}]...`);
resetEditSubmitLock();
let feeInput=null;
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration)return false;
const inputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74[\x69\x6e\x70\x75\x74\x6d\x6f\x64\x65="\x6e\x75\x6d\x65\x72\x69\x63"], \x69\x6e\x70\x75\x74'))
.filter(el=>el.offsetHeight>0);
const validInputs=inputs.filter(inp=>{
const val=inp.value||'';
if(val.includes('-')&&val.length>=8)return false;
return true;
});
const feeSection=Array.from(document.querySelectorAll('\x64\x69\x76, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, \x70'))
.find(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt==='\uadf8\ub9b0\ud53c\ub97c\uc785\ub825\ud558\uc138\uc694'||txt.includes('\uadf8\ub9b0\ud53c\ub97c\uc785\ub825'))&&el.offsetHeight>0;
});
if(feeSection){
const nextInp=feeSection.parentElement?.querySelector('\x69\x6e\x70\x75\x74')||feeSection.nextElementSibling?.querySelector('\x69\x6e\x70\x75\x74');
if(nextInp&&nextInp.offsetHeight>0)feeInput=nextInp;
}
if(!feeInput){
feeInput=validInputs.find(inp=>{
const parent=inp.closest('\x2e\x71-\x66\x69\x65\x6c\x64, \x2e\x71-\x69\x6e\x70\x75\x74, \x64\x69\x76\x2e\x72\x6f\x77, \x64\x69\x76\x2e\x63\x6f\x6c, \x64\x69\x76');
const txt=parent?.textContent||'';
const ph=inp.placeholder||'';
return txt.includes('\ub9cc\uc6d0')||txt.includes('\uadf8\ub9b0\ud53c')||ph.includes('\uadf8\ub9b0\ud53c')||ph.includes('\uc22b\uc790');
});
}
if(!feeInput&&validInputs.length>=2){
feeInput=validInputs[validInputs.length-1];
}else if(!feeInput&&validInputs.length===1){
feeInput=validInputs[0];
}
if(feeInput)break;
await _0x100c(250);
}
if(!feeInput){
console.error("[\uac00\uaca9\uc218\uc815] \uadf8\ub9b0\ud53c \uc785\ub825\ub780\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
const cleanFeeNum=_0x102c((item.fee?.toString()||'').replace(/[^\d.]/g,''));
if(cleanFeeNum){
feeInput.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});
feeInput.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x1013(feeInput);
await _0x1014(feeInput,cleanFeeNum);
console.log(`[\uac00\uaca9\uc218\uc815] \ub2ec\ub77c\uc9c4 \uadf8\ub9b0\ud53c(${cleanFeeNum}\ub9cc\uc6d0) \ud55c \uae00\uc790\uc529 \ud0c0\uc774\ud551 \uc785\ub825 \uc644\ub8cc!`);
await _0x100c(250);
}
await _0x1034(item.cady||'\uce90\ub514',true);
await _0x100c(200);
if(item.isMeal!==undefined){
await _0x1030(Boolean(item.isMeal));
await _0x100c(150);
}
if(item.isPrepaid===true||item.isPrepaid==='\x74\x72\x75\x65'){
await _0x102f(true);
await _0x100c(150);
}
const targetPeopleMatch=(item.sizenum||'').toString().match(/\d+/);
const targetPeopleNum=targetPeopleMatch?targetPeopleMatch[0]:(/부부|커플|남여만|남녀만/.test(String(item.condition||''))?'\x32':'');
const resolvedCondition=__t82TargetCondition(item);
if(resolvedCondition){
console.log(`[\uac00\uaca9\uc218\uc815] \uc870\uc778 \uc870\uac74 \uba3c\uc800 \ubcc0\uacbd: [${resolvedCondition}]`);
await updateJoinConditionInEditForm(resolvedCondition);
await _0x100c(250);
}
if(targetPeopleNum){
console.log(`[\uac00\uaca9\uc218\uc815] \ubaa9\ud45c \uc778\uc6d0 \ubcc0\uacbd: [${targetPeopleNum}\uba85]`);
await updatePeopleCountInEditForm(targetPeopleNum);
await _0x100c(250);
}
await __t82EnsureCoupleConsistent('\uac00\uaca9\uc218\uc815');
console.log("[\uac00\uaca9\uc218\uc815] \ud558\ub2e8 '\uc218\uc815\ud558\uae30' \ubc84\ud2bc \ub77c\uc774\ube0c \ud0d0\uc0c9 \ubc0f \uc81c\ucd9c \uc2e4\ud589\x2e\x2e\x2e");
const liveSubmitBtn=findEditSubmitButton();
if(!liveSubmitBtn){
console.error("[\uac00\uaca9\uc218\uc815] '\uc218\uc815\ud558\uae30' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
console.log(`[\uac00\uaca9\uc218\uc815] live '\uc218\uc815\ud558\uae30' \ubc84\ud2bc \ubc1c\uacac (${liveSubmitBtn.tagName}, ${liveSubmitBtn.textContent.trim()}) -> \ub2e8 1\ud68c \ud074\ub9ad \uc2e4\ud589`);
await _0x106b(liveSubmitBtn,item);
await _0x100c(500);
await _0x103b(25);
await _0x100c(400);
await _0x100c(350);
await _0x106d();
if(isEditPage()||isDetailPage()){
console.log("[\uac00\uaca9\uc218\uc815] \ud655\uc778 \uc644\ub8cc \ud6c4 \uc544\uc9c1 \uc218\uc815\x2f\uc0c1\uc138 \ud654\uba74 \uac10\uc9c0 -> \ub4a4\ub85c\uac00\uae30 \x31\ud68c \uc2e4\ud589");
await _0x106e();
await _0x100c(500);
}
console.log("[\uac00\uaca9\uc218\uc815] '\uc218\uc815\ud558\uae30' \uc81c\ucd9c \ubc0f \ud31d\uc5c5 [\ud655\uc778] \ucc98\ub9ac \uc644\ub8cc!");
return true;
}
async function _0x106d(maxMs=1200){
const startUrl=window.location.href;
for(let t=0;t<maxMs;t+=150){
if(window.location.href!==startUrl||_0x1042()){
await _0x100c(300);
return true;
}
await _0x100c(150);
}
return false;
}
async function _0x106e(){
console.log("[\uac00\uaca9\uc218\uc815] \uc0c1\ub2e8 \ub4a4\ub85c\uac00\uae30(\u2190) \ub2e8 \x31\ud68c \uc2e4\ud589\x2e\x2e\x2e");
resetEditSubmitLock();
const prevUrl=window.location.href;
let backBtn=null;
const isMoreMenuIcon=(el)=>{
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
return txt==='\x6d\x6f\x72\x65\x5f\x76\x65\x72\x74'||txt==='\x6d\x6f\x72\x65'||txt==='\u22ee'||txt==='\ue5d4'||txt.includes('\x6d\x6f\x72\x65\x5f\x76\x65\x72\x74');
};
const explicitBackIcons=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69, \x2e\x71-\x69\x63\x6f\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x61, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.top<-5||r.top>90||r.width>90||r.height>90)return false;
if(isMoreMenuIcon(el))return false;
const txt=(el.innerText||el.textContent||'').trim().toLowerCase();
const cls=(typeof el.className==='\x73\x74\x72\x69\x6e\x67'?el.className:'').toLowerCase();
return txt==='\x61\x72\x72\x6f\x77\x5f\x62\x61\x63\x6b'||txt==='\x77\x65\x73\x74'||txt==='\x6b\x65\x79\x62\x6f\x61\x72\x64\x5f\x62\x61\x63\x6b\x73\x70\x61\x63\x65'||
txt==='\x63\x68\x65\x76\x72\x6f\x6e\x5f\x6c\x65\x66\x74'||txt==='\x6e\x61\x76\x69\x67\x61\x74\x65\x5f\x62\x65\x66\x6f\x72\x65'||txt==='\u2190'||
txt==='\x61\x72\x72\x6f\x77\x5f\x62\x61\x63\x6b\x5f\x69\x6f\x73'||cls.includes('\x61\x72\x72\x6f\x77-\x6c\x65\x66\x74')||cls.includes('\x62\x61\x63\x6b');
});
if(explicitBackIcons.length>0){
explicitBackIcons.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
backBtn=explicitBackIcons[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x61, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||explicitBackIcons[0];
}
if(!backBtn){
const headerCandidates=Array.from(document.querySelectorAll('\x2e\x71-\x68\x65\x61\x64\x65\x72, \x68\x65\x61\x64\x65\x72, \x2e\x71-\x74\x6f\x6f\x6c\x62\x61\x72, [\x63\x6c\x61\x73\x73*="\x68\x65\x61\x64\x65\x72"], [\x63\x6c\x61\x73\x73*="\x74\x6f\x6f\x6c\x62\x61\x72"]'))
.filter(el=>el.offsetHeight>0&&el.getBoundingClientRect().top<=85);
for(const h of headerCandidates){
const hRect=h.getBoundingClientRect();
const maxLeft=hRect.left+Math.min(130,Math.max(85,hRect.width*0.35));
const clickables=Array.from(h.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69, \x2e\x71-\x69\x63\x6f\x6e, \x73\x76\x67, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72, \x61, \x73\x70\x61\x6e'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.width>90||r.height>90)return false;
if(isMoreMenuIcon(el))return false;
return r.left>=hRect.left-10&&r.left<=maxLeft&&r.top>=-5&&r.top<=90;
});
if(clickables.length>0){
clickables.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
backBtn=clickables[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x61, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||clickables[0];
break;
}
}
}
if(!backBtn){
const winW=window.innerWidth||document.documentElement.clientWidth||1000;
const topElements=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x69, \x2e\x71-\x69\x63\x6f\x6e, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72'))
.filter(el=>{
if(el.offsetHeight<=0||el.offsetWidth<=0)return false;
const r=el.getBoundingClientRect();
if(r.width>85||r.height>85)return false;
if(isMoreMenuIcon(el))return false;
return r.left>=0&&r.left<winW*0.55&&r.top>=0&&r.top<=80;
});
if(topElements.length>0){
topElements.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left);
backBtn=topElements[0].closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x61, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||topElements[0];
}
}
if(backBtn&&backBtn.offsetHeight>0){
const targetEl=backBtn.closest('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x61, [\x72\x6f\x6c\x65="\x62\x75\x74\x74\x6f\x6e"], \x2e\x63\x75\x72\x73\x6f\x72-\x70\x6f\x69\x6e\x74\x65\x72')||backBtn;
console.log(`[\uac00\uaca9\uc218\uc815] \uc88c\uc0c1\ub2e8 \ub4a4\ub85c\uac00\uae30(\u2190) \ubc84\ud2bc \ubc1c\uacac -> \uc815\ubc00 \ud074\ub9ad (${targetEl.tagName}, left=${Math.round(targetEl.getBoundingClientRect().left)}px)`);
targetEl.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x33\x42\x38\x32\x46\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(60);
const rect=targetEl.getBoundingClientRect();
const cx=rect.left+rect.width/2;
const cy=rect.top+rect.height/2;
const opts={clientX:cx,clientY:cy,bubbles:true,cancelable:true,view:window};
try{
targetEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e',opts));
targetEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e',opts));
}catch(e){}
await _0x100c(40);
try{
targetEl.dispatchEvent(new PointerEvent('\x70\x6f\x69\x6e\x74\x65\x72\x75\x70',opts));
targetEl.dispatchEvent(new MouseEvent('\x6d\x6f\x75\x73\x65\x75\x70',opts));
}catch(e){}
try{targetEl.click();}catch(e){}
for(let w=0;w<17&&window.location.href===prevUrl;w++){
await _0x100c(150);
}
if(window.location.href===prevUrl&&!_0x1042()&&(window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77')||isDetailPage()||isEditPage())){
console.log("[\uac00\uaca9\uc218\uc815] \ub4a4\ub85c\uac00\uae30(\u2190) \ud074\ub9ad \ud6c4 \x55\x52\x4c \uc720\uc9c0 \uac10\uc9c0 -> \x77\x69\x6e\x64\x6f\x77\x2e\x68\x69\x73\x74\x6f\x72\x79\x2e\x62\x61\x63\x6b() \ubcf4\uc870 \ud638\ucd9c");
window.history.back();
await _0x100c(450);
}
}else{
console.log("[\uac00\uaca9\uc218\uc815] \uc88c\uc0c1\ub2e8 \ub4a4\ub85c\uac00\uae30 \ubc84\ud2bc \ubbf8\ubc1c\uacac -> \x77\x69\x6e\x64\x6f\x77\x2e\x68\x69\x73\x74\x6f\x72\x79\x2e\x62\x61\x63\x6b() \x31\ud68c \ud638\ucd9c");
window.history.back();
await _0x100c(550);
}
return true;
}
async function _0x106f(filterType=''){
console.log("[\uac00\uaca9\uc218\uc815] '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \ud654\uba74\uc73c\ub85c \uc548\uc804 \ubcf5\uadc0 \ud655\uc778\x2e\x2e\x2e");
resetEditSubmitLock();
if(_0x1042()){
console.log("[\uac00\uaca9\uc218\uc815] \uc774\ubbf8 '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \ud654\uba74\uc785\ub2c8\ub2e4\x2e (\uc989\uc2dc \uc9c4\ud589)");
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
const myPostsBtn=_0x103f();
if(myPostsBtn){
console.log("[\uac00\uaca9\uc218\uc815] \ub9c8\uc774\ud398\uc774\uc9c0 \uac10\uc9c0 -> '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \uc989\uc2dc \ud074\ub9ad");
myPostsBtn.scrollIntoView({block:'\x6e\x65\x61\x72\x65\x73\x74',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
myPostsBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(80);
await _0x1013(myPostsBtn);
try{myPostsBtn.click();}catch(e){}
for(let w=0;w<35;w++){
await _0x100c(150);
if(_0x1042()){
console.log("[\uac00\uaca9\uc218\uc815] '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d \uc9c4\uc785 \uc131\uacf5 (\ub9c8\uc774\ud398\uc774\uc9c0 \uacbd\uc720)!");
await _0x100c(350);
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
}
for(let backStep=0;backStep<3&&(isEditPage()||isDetailPage()||window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77'));backStep++){
console.log(`[\uac00\uaca9\uc218\uc815] \uc218\uc815/\uc0c1\uc138 \ud654\uba74 \uac10\uc9c0 -> \ub4a4\ub85c\uac00\uae30 \uc2e4\ud589 (${backStep+1}/3)`);
await _0x106e();
await _0x100c(350);
if(_0x1042()){
if(filterType&&(filterType==='\uc591\ub3c4'||filterType==='\uc870\uc778'||filterType==='\uc804\uccb4')){
await _0x105f(filterType);
}
return true;
}
}
return await _0x1045(filterType);
}
async function _0x1070(items,delayPreset='\x73\x61\x66\x65',stepPreset='\x68\x75\x6d\x61\x6e',filterType='',confirmMismatch=true,customMemo=''){
if(!items||items.length===0)return;
return await _0x1076(items,delayPreset,stepPreset,filterType,customMemo,confirmMismatch,true);
}
var isPostReplacementRunning=false;
async function _0x1071(targetTime){
if(!targetTime)return false;
const digits=targetTime.replace(/[^\d]/g,'');
const cleanTime=(digits.length===4)?digits:targetTime.trim();
console.log(`[\uad50\uccb4\uc218\uc815] \uc2dc\uac04 \ubcc0\uacbd \uc785\ub825 \uc2dc\uc791: \ubaa9\ud45c [${cleanTime}]...`);
const allInputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74')).filter(el=>el.offsetHeight>0);
let timeInput=allInputs.find(el=>{
const ph=el.placeholder||'';
return ph.includes('\x31\x36\x30\x30')||ph.includes('\x30\x37\x31\x30')||ph.includes('\uc2dc\uac04');
});
if(!timeInput){
timeInput=allInputs.find(el=>{
const v=(el.value||'').trim();
if(v.includes('-')&&v.length>=8)return false;
return/^\d{1,2}:\d{2}$/.test(v)||/^\d{3,4}$/.test(v);
});
}
if(!timeInput){
const feeSection=Array.from(document.querySelectorAll('\x64\x69\x76, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, \x70'))
.find(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt==='\uadf8\ub9b0\ud53c\ub97c\uc785\ub825\ud558\uc138\uc694'||txt.includes('\uadf8\ub9b0\ud53c'))&&el.offsetHeight>0;
});
const feeInp=feeSection?.parentElement?.querySelector('\x69\x6e\x70\x75\x74')||feeSection?.nextElementSibling?.querySelector('\x69\x6e\x70\x75\x74');
if(feeInp){
const idx=allInputs.indexOf(feeInp);
if(idx>0)timeInput=allInputs[idx-1];
}
}
if(!timeInput){
const nonDateInputs=allInputs.filter(inp=>{
const val=inp.value||'';
return!(val.includes('-')&&val.length>=8);
});
if(nonDateInputs.length>=2){
timeInput=nonDateInputs[0];
}
}
if(timeInput){
timeInput.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});
timeInput.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x30\x30\x65\x36\x37\x36','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x1013(timeInput);
const formattedTime=(timeInput.placeholder&&timeInput.placeholder.includes('\x3a'))
?(digits.length===4?`${digits.slice(0,2)}:${digits.slice(2)}`:cleanTime)
:cleanTime;
await _0x1014(timeInput,formattedTime);
console.log(`[\uad50\uccb4\uc218\uc815] \uc0c8 \uc2dc\uac04(${formattedTime}) \ud55c \uae00\uc790\uc529 \ud0c0\uc774\ud551 \uc785\ub825 \uc644\ub8cc!`);
await _0x100c(200);
return true;
}
console.warn("[\uad50\uccb4\uc218\uc815] \uc2dc\uac04 \uc785\ub825\uce78\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
async function _0x1072(item,maxAttempts=15){
console.log(`[\uad50\uccb4\uc218\uc815] \uc218\uc815 \ud3fc \ucc98\ub9ac \uc2dc\uc791: \uc0c8 \uc2dc\uac04 [${item.time}], \uc0c8 \uadf8\ub9b0\ud53c [${item.fee}\ub9cc], \uc0c8 \uc778\uc6d0 [${item.sizenum||'\ubbf8\uc9c0\uc815'}]...`);
const currentUrlKey=window.location.href;
const hasUniquePostIdInUrl=/\/(?:detail|edit|view|item)\/\d+|[?&]id=\d+/.test(currentUrlKey);
if(hasUniquePostIdInUrl&&_submittedUrls&&_submittedUrls.has(currentUrlKey)){
console.warn(`[\uad50\uccb4\uc218\uc815] \ud604\uc7ac \ud398\uc774\uc9c0(${currentUrlKey})\ub294 \uc774\ubbf8 \uc81c\ucd9c \uc644\ub8cc\ub41c \uae00\uc785\ub2c8\ub2e4. (\ub3d9\uc77c \uae00 \uc911\ubcf5 \uc218\uc815 \ubc29\uc9c0) -> \ubcf5\uadc0`);
await _0x106e();
await _0x100c(400);
return false;
}
resetEditSubmitLock();
if(shouldStopRegistration||window.shouldStopRegistration)return false;
await _0x1071(item.time);
if(shouldStopRegistration||window.shouldStopRegistration)return false;
await _0x100c(200);
if(shouldStopRegistration||window.shouldStopRegistration)return false;
let feeInput=null;
for(let attempt=0;attempt<maxAttempts;attempt++){
if(shouldStopRegistration||window.shouldStopRegistration)return false;
const inputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x74\x65\x78\x74"], \x69\x6e\x70\x75\x74[\x74\x79\x70\x65="\x6e\x75\x6d\x62\x65\x72"], \x69\x6e\x70\x75\x74[\x69\x6e\x70\x75\x74\x6d\x6f\x64\x65="\x6e\x75\x6d\x65\x72\x69\x63"], \x69\x6e\x70\x75\x74'))
.filter(el=>el.offsetHeight>0);
const validInputs=inputs.filter(inp=>{
const val=inp.value||'';
return!(val.includes('-')&&val.length>=8);
});
const feeSection=Array.from(document.querySelectorAll('\x64\x69\x76, \x6c\x61\x62\x65\x6c, \x73\x70\x61\x6e, \x70'))
.find(el=>{
const txt=el.textContent.trim().replace(/\s+/g,'');
return(txt==='\uadf8\ub9b0\ud53c\ub97c\uc785\ub825\ud558\uc138\uc694'||txt.includes('\uadf8\ub9b0\ud53c'))&&el.offsetHeight>0;
});
if(feeSection){
const nextInp=feeSection.parentElement?.querySelector('\x69\x6e\x70\x75\x74')||feeSection.nextElementSibling?.querySelector('\x69\x6e\x70\x75\x74');
if(nextInp&&nextInp.offsetHeight>0)feeInput=nextInp;
}
if(!feeInput){
feeInput=validInputs.find(inp=>{
const parent=inp.closest('\x2e\x71-\x66\x69\x65\x6c\x64, \x2e\x71-\x69\x6e\x70\x75\x74, \x64\x69\x76\x2e\x72\x6f\x77, \x64\x69\x76\x2e\x63\x6f\x6c, \x64\x69\x76');
const txt=parent?.textContent||'';
const ph=inp.placeholder||'';
return txt.includes('\ub9cc\uc6d0')||txt.includes('\uadf8\ub9b0\ud53c')||ph.includes('\uadf8\ub9b0\ud53c')||ph.includes('\uc22b\uc790');
});
}
if(!feeInput&&validInputs.length>=2){
feeInput=validInputs[validInputs.length-1];
}else if(!feeInput&&validInputs.length===1){
feeInput=validInputs[0];
}
if(feeInput)break;
await _0x100c(200);
}
if(shouldStopRegistration||window.shouldStopRegistration)return false;
const cleanFeeNum=_0x102c((item.fee?.toString()||'').replace(/[^\d.]/g,''));
if(feeInput&&cleanFeeNum){
feeInput.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72'});
feeInput.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x66\x39\x38\x30\x30','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x1013(feeInput);
await _0x1014(feeInput,cleanFeeNum);
console.log(`[\uad50\uccb4\uc218\uc815] \uc0c8 \uadf8\ub9b0\ud53c(${cleanFeeNum}\ub9cc\uc6d0) \ud55c \uae00\uc790\uc529 \ud0c0\uc774\ud551 \uc785\ub825 \uc644\ub8cc!`);
await _0x100c(200);
}
if(shouldStopRegistration||window.shouldStopRegistration)return false;
console.log(`[\uad50\uccb4\uc218\uc815] \uce90\ub514 \uc635\uc158 \ud655\uc778 \ubc0f \ubcc0\uacbd: [${item.cady||'\uce90\ub514'}]`);
await _0x1034(item.cady||'\uce90\ub514',true);
await _0x100c(200);
if(shouldStopRegistration||window.shouldStopRegistration)return false;
if(item.isMeal!==undefined){
await _0x1030(Boolean(item.isMeal));
await _0x100c(150);
}
if(item.isPrepaid===true||item.isPrepaid==='\x74\x72\x75\x65'){
await _0x102f(true);
await _0x100c(150);
}
if(item.roomType!=='\uc591\ub3c4'){
if(shouldStopRegistration||window.shouldStopRegistration)return false;
const targetPeopleMatch=(item.sizenum||'').toString().match(/\d+/);
const targetPeopleNum=targetPeopleMatch?targetPeopleMatch[0]:(/부부|커플|남여만|남녀만/.test(String(item.condition||''))?'\x32':'');
const resolvedCondition=__t82TargetCondition(item);
if(resolvedCondition){
console.log(`[\uad50\uccb4\uc218\uc815] \uc870\uc778 \uc870\uac74 \uba3c\uc800 \ubcc0\uacbd: [${resolvedCondition}]`);
await updateJoinConditionInEditForm(resolvedCondition);
await _0x100c(250);
}
if(targetPeopleNum){
console.log(`[\uad50\uccb4\uc218\uc815] \ubaa9\ud45c \uc778\uc6d0 \ubcc0\uacbd: [${targetPeopleNum}\uba85]`);
await updatePeopleCountInEditForm(targetPeopleNum);
await _0x100c(250);
}
}
if(item.roomType!=='\uc591\ub3c4')await __t82EnsureCoupleConsistent('\uad50\uccb4\uc218\uc815');
if(shouldStopRegistration||window.shouldStopRegistration){
console.warn("[\uad50\uccb4\uc218\uc815] \uc989\uc2dc \uc911\ub2e8 \uac10\uc9c0 -> '\uc218\uc815\ud558\uae30' \ud074\ub9ad \ucde8\uc18c");
return false;
}
const liveSubmitBtn=findEditSubmitButton();
if(!liveSubmitBtn){
console.error("[\uad50\uccb4\uc218\uc815] '\uc218\uc815\ud558\uae30' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
if(shouldStopRegistration||window.shouldStopRegistration)return false;
window.__t82LastSubmitFail='';
const submitWatch=_0x106a();
await _0x106b(liveSubmitBtn,item);
await _0x100c(500);
if(shouldStopRegistration||window.shouldStopRegistration)return false;
await _0x103b(25);
await _0x100c(400);
const submitResult=await submitWatch.finish();
const stillOnEditForm=isEditPage()&&Boolean(findEditSubmitButton());
if(!submitResult.failed){
const stampRe=/(\d{4})\/(\d{1,2})\/(\d{1,2})\s*\([^)]*\)\s*(\d{1,2}):(\d{2})\s*수정/;
let stampTime=0;
for(let w=0;w<25&&!stampTime;w++){
if(window.location.href.includes('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x76\x69\x65\x77')){
const m=(document.body.innerText||'').match(stampRe);
if(m)stampTime=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5]).getTime();
}
if(!stampTime)await _0x100c(160);
}
if(stampTime){
const ageMin=(Date.now()-stampTime)/60000;
if(ageMin>3){
submitResult.failed=true;
const st=new Date(stampTime);
submitResult.reason=`\uace8\ud504\ubaac\uc774 \uc800\uc7a5\ud558\uc9c0 \uc54a\uc74c (\ub9c8\uc9c0\ub9c9 \uc218\uc815 ${st.getMonth()+1}/${st.getDate()} ${String(st.getHours()).padStart(2,'\x30')}:${String(st.getMinutes()).padStart(2,'\x30')} \uadf8\ub300\ub85c \u00b7 \uc2e0\uccad\uc790\uac00 \uc788\ub294 \uae00\uc77c \uc218 \uc788\uc74c)`;
console.warn(`[\uad50\uccb4\uc218\uc815] \u274c \uc0c1\uc138 \ud654\uba74\uc758 \ub9c8\uc9c0\ub9c9 \uc218\uc815 \uc2dc\uac01\uc774 \ubc14\ub00c\uc9c0 \uc54a\uc74c -> ${submitResult.reason}`);
}else{
submitResult.verified=true;
console.log(`[\uacb0\uacfc\ud655\uc778] \uc0c1\uc138 \ud654\uba74 \ub9c8\uc9c0\ub9c9 \uc218\uc815 \uc2dc\uac01\uc774 \ubc29\uae08(${Math.round(ageMin*60)}\ucd08 \uc804)\uc73c\ub85c \ubc14\ub01c -> \uc800\uc7a5 \ud655\uc778`);
}
}else{
console.log('[\uacb0\uacfc\ud655\uc778] \uc0c1\uc138 \ud654\uba74 \uc218\uc815 \uc2dc\uac01\uc744 \ucc3e\uc9c0 \ubabb\ud568 (\ub2e4\ub978 \ud654\uba74\uc73c\ub85c \uc774\ub3d9) -> \uc774 \ud655\uc778\uc740 \uc0dd\ub7b5');
}
}
if(submitResult.failed){
try{await _0x103b(4);}catch(e){}
}
await _0x106d();
if(isEditPage()||isDetailPage()){
await _0x106e();
await _0x100c(500);
}
if(submitResult.failed){
window.__t82LastSubmitFail=submitResult.reason;
console.warn(`[\uad50\uccb4\uc218\uc815] \u274c \uace8\ud504\ubaac\uc774 \uc218\uc815\uc744 \uac70\uc808\ud568: ${submitResult.reason}`);
return false;
}
if(!submitResult.verified&&stillOnEditForm){
window.__t82LastSubmitFail='\uc218\uc815 \ud654\uba74\uc774 \ub2eb\ud788\uc9c0 \uc54a\uc74c (\uc800\uc7a5 \uc548 \ub410\uc744 \uac00\ub2a5\uc131)';
console.warn(`[\uad50\uccb4\uc218\uc815] \u274c \uc218\uc815 \ud654\uba74\uc774 \uadf8\ub300\ub85c \ub0a8\uc544 \uc788\uc5b4 \uc800\uc7a5 \uc2e4\ud328\ub85c \ud310\ub2e8`);
return false;
}
console.log("[\uad50\uccb4\uc218\uc815] '\uc218\uc815\ud558\uae30' \ubc0f \ud31d\uc5c5 [\ud655\uc778] \uc644\ub8cc!");
return true;
}
function _0x1073(golfName,rawGolfName,targetRoomType='',targetDate=''){
const normG1=_0x1060(golfName);
const normG2=_0x1060(rawGolfName);
const cardCandidates=_0x1064();
if(normG1||normG2){
const textNodes=Array.from(document.querySelectorAll('\x64\x69\x76, \x73\x70\x61\x6e, \x70, \x61, \x73\x74\x72\x6f\x6e\x67, \x62'));
for(const tn of textNodes){
if(tn.children.length>6)continue;
const tTxt=(tn.innerText||tn.textContent||'').trim().toLowerCase();
const norm=_0x1060(tTxt);
if(!norm)continue;
if(normG1&&_0x1026(normG1,norm))continue;
if(normG2&&_0x1026(normG2,norm))continue;
const isMatch=(normG1&&(norm===normG1||norm.includes(normG1)||(normG1.includes(norm)&&norm.length>=2)))||
(normG2&&(norm===normG2||norm.includes(normG2)||(normG2.includes(norm)&&norm.length>=2)));
if(isMatch){
let curr=tn;
let foundBox=null;
for(let i=0;i<8;i++){
curr=curr.parentElement;
if(!curr||curr===document.body)break;
if(curr.offsetHeight>=55&&curr.offsetHeight<=550&&curr.offsetWidth>=110){
const cTxt=curr.innerText||curr.textContent||'';
const priceCount=(cTxt.match(/(?:\d{1,3}(?:,\d{3})+|\d+\s*만)\s*원/g)||[]).length;
const statusCount=(cTxt.match(/(?:^|[\s\n])(?:진행중|마감)(?=[\s\n]|$)/g)||[]).length;
if(priceCount>1||statusCount>1)break;
if(/\d{1,2}:\d{2}/.test(cTxt)&&priceCount===1){
foundBox=curr;
let outer=curr.parentElement;
for(let up=0;up<3&&outer&&outer!==document.body;up++){
const oTxt=outer.innerText||outer.textContent||'';
const oPriceCount=(oTxt.match(/(?:\d{1,3}(?:,\d{3})+|\d+\s*만)\s*원/g)||[]).length;
const oStatusCount=(oTxt.match(/(?:^|[\s\n])(?:진행중|마감)(?=[\s\n]|$)/g)||[]).length;
if(oPriceCount===1&&oStatusCount<=1&&outer.offsetHeight<=550&&Math.abs(outer.offsetWidth-curr.offsetWidth)<=50){
foundBox=outer;
outer=outer.parentElement;
}else{
break;
}
}
break;
}
}
}
if(foundBox&&!cardCandidates.some(c=>c===foundBox||c.contains(foundBox)||foundBox.contains(c))){
cardCandidates.push(foundBox);
}
}
}
}
const targetDay=targetDate?_0x1046(targetDate):'';
const targetMonth=targetDate?_0x1047(targetDate):'';
const curScreenDay=(typeof _0x1054==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')?_0x1054():'';
const matched=[];
for(const el of cardCandidates){
const rawTxt=(el.innerText||el.textContent||'').toLowerCase();
if((rawTxt.match(/(?:\d{1,3}(?:,\d{3})+|\d+\s*만)\s*원/g)||[]).length>1)continue;
if((rawTxt.match(/(?:^|[\s\n])(?:진행중|마감)(?=[\s\n]|$)/g)||[]).length>1)continue;
const normCard=_0x1060(rawTxt);
let golfScore=_0x1063(normCard,normG1,normG2);
if(golfScore===0){
const cardCourseName=_0x1066(el);
if(cardCourseName){
const normCardCourse=_0x1060(cardCourseName);
if(normCardCourse){
golfScore=_0x1063(normCardCourse,normG1,normG2);
}
}
}
if(golfScore===0)continue;
if(targetDay){
const cleanDateTxt=rawTxt.replace(/(?:등록|수정|작성)[.,\s]*\s*\d{1,2}[./\-]\d{1,2}(?:\([월화수목금토일]\))?(?:\s*\d{1,2}:\d{2})?/gi,'');
const cardDateM=cleanDateTxt.match(/(?:^|[^\d])(\d{1,2})[./\-](\d{1,2})(?:\([월화수목금토일]\))?\s*\d{1,2}:\d{2}/)||
cleanDateTxt.match(/(?:^|[^\d])(\d{1,2})[./\-](\d{1,2})\s*\([월화수목금토일]\)/)||
cleanDateTxt.match(/(?:^|[^\d])(\d{1,2})[./\-](\d{1,2})(?=[^\d]|$)/);
if(cardDateM){
const cardM=parseInt(cardDateM[1],10).toString();
const cardD=parseInt(cardDateM[2],10).toString();
if(cardD!==targetDay){
continue;
}
if(targetMonth&&cardM!==targetMonth){
continue;
}
}
}
const txtIsJoin=/(?:^|[\s|])조인\s*\d+\s*건/.test(rawTxt);
const txtIsTransfer=/(?:^|[\s|])양도\s*\d+\s*건/.test(rawTxt);
if(targetRoomType==='\uc591\ub3c4'){
const hasExplicitJoin=Array.from(el.querySelectorAll('\x2e\x71-\x62\x61\x64\x67\x65, [\x63\x6c\x61\x73\x73*="\x62\x61\x64\x67\x65"], \x2e\x71-\x63\x68\x69\x70'))
.some(b=>/^조인\s*\d*건?$/.test((b.innerText||'').trim()));
if(hasExplicitJoin)continue;
if(txtIsJoin&&!txtIsTransfer)continue;
}else if(targetRoomType==='\uc870\uc778'){
const hasExplicitTransfer=Array.from(el.querySelectorAll('\x2e\x71-\x62\x61\x64\x67\x65, [\x63\x6c\x61\x73\x73*="\x62\x61\x64\x67\x65"], \x2e\x71-\x63\x68\x69\x70'))
.some(b=>/^양도\s*\d*건?$/.test((b.innerText||'').trim()));
if(hasExplicitTransfer)continue;
if(txtIsTransfer&&!txtIsJoin)continue;
}
let cardPostId='';
const linkEl=el.querySelector('\x61[\x68\x72\x65\x66*="\x2f\x64\x65\x74\x61\x69\x6c\x2f"], [\x64\x61\x74\x61-\x69\x64], [\x69\x64*="\x70\x6f\x73\x74"]');
if(linkEl){
const href=linkEl.getAttribute('\x68\x72\x65\x66')||linkEl.dataset.id||linkEl.id||'';
const pIdM=href.match(/\/(?:detail|item)\/(\d+)/)||href.match(/(\d{4,})/);
if(pIdM)cardPostId=pIdM[1];
}
if(!cardPostId){
const anyLink=el.closest('\x61[\x68\x72\x65\x66*="\x2f\x64\x65\x74\x61\x69\x6c\x2f"]')||el.querySelector('\x61');
if(anyLink){
const href=anyLink.getAttribute('\x68\x72\x65\x66')||'';
const pIdM=href.match(/\/(?:detail|item)\/(\d+)/);
if(pIdM)cardPostId=pIdM[1];
}
}
const cleanForTime=rawTxt.replace(/(?:등록|수정|작성)[.,\s]*\s*\d{1,2}[./\-]\d{1,2}(?:\([월화수목금토일]\))?(?:\s*\d{1,2}:\d{2})?/gi,'');
const dateAttachedTime=cleanForTime.match(/(?:\d{1,2}[./\-]\d{1,2}|\([월화수목금토일]\))\s*(\d{1,2}:\d{2})/);
const allTimes=Array.from(cleanForTime.matchAll(/(\d{1,2}):(\d{2})/g));
const teeTimeCandidates=allTimes.filter(m=>{
const idx=m.index;
const surrounding=cleanForTime.substring(Math.max(0,idx-25),Math.min(cleanForTime.length,idx+25));
return!/수정|등록|작성|접수|202\d/.test(surrounding);
});
let timeM=null;
if(dateAttachedTime){
const parts=dateAttachedTime[1].split('\x3a');
timeM=[null,parts[0],parts[1]];
}else if(teeTimeCandidates.length>0){
timeM=[null,teeTimeCandidates[0][1],teeTimeCandidates[0][2]];
}else if(allTimes.length>0){
timeM=[null,allTimes[0][1],allTimes[0][2]];
}else{
timeM=cleanForTime.match(/(\d{1,2}):(\d{2})/);
}
let timeMinutes=9999;
let timeStr='';
if(timeM){
timeStr=`${timeM[1].padStart(2,'\x30')}:${timeM[2]}`;
timeMinutes=parseInt(timeM[1],10)*60+parseInt(timeM[2],10);
}
const timeDigits=timeStr.replace(/[^\d]/g,'');
let feeManVal=null;
let feeStr='';
const feeWonMatch=rawTxt.match(/([0-9]{1,3}(?:,[0-9]{3})+)\s*원/);
const feeManMatch=rawTxt.match(/(\d+(?:\.\d+)?|\.\d+)\s*만\s*원?/);
if(feeManMatch){
feeManVal=parseFloat(feeManMatch[1]);
feeStr=feeManMatch[0];
}else if(feeWonMatch){
const rawWon=parseInt(feeWonMatch[1].replace(/,/g,''),10);
if(!isNaN(rawWon)){
feeManVal=Math.round((rawWon/10000)*10)/10;
}
feeStr=feeWonMatch[0];
}
const regStampMatch=rawTxt.match(/(?:등록|수정)[.,\s]*\d{1,2}[./\-]\d{1,2}(?:\([월화수목금토일]\))?\s*\d{1,2}:\d{2}/);
const regStamp=regStampMatch?regStampMatch[0].replace(/\s+/g,''):'';
const peopleMatch=rawTxt.match(/(\d+)\s*명/);
const peopleStr=peopleMatch?`${peopleMatch[1]}\uba85`:'';
const parentCard=el.closest('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x71-\x63\x61\x72\x64"]');
const clickableEl=(parentCard&&((parentCard.innerText||'').match(/\d[\d,]*\s*원/g)||[]).length<=1)?parentCard:el;
const rect=clickableEl.getBoundingClientRect();
const topY=rect.top;
const leftX=rect.left;
const postType=(typeof _0x1062==='\x66\x75\x6e\x63\x74\x69\x6f\x6e')?_0x1062(clickableEl,rawTxt):'\x75\x6e\x6b\x6e\x6f\x77\x6e';
matched.push({el:clickableEl,golfScore,timeMinutes,timeStr,timeDigits,feeManVal,feeStr,regStamp,peopleStr,topY,leftX,rawTxt,postId:cardPostId,postType,options:__t82CardOptions(rawTxt)});
}
if(matched.length===0){
return[];
}
const maxScore=matched.reduce((max,item)=>Math.max(max,item.golfScore),0);
const scoreThreshold=maxScore>=90?90:(maxScore>=80?80:maxScore);
const topMatched=matched.filter(item=>item.golfScore>=scoreThreshold);
const uniqueCards=[];
for(const item of topMatched){
const rItem=item.el.getBoundingClientRect();
const existingIdx=uniqueCards.findIndex(u=>{
if(u.el===item.el||u.el.contains(item.el)||item.el.contains(u.el))return true;
const rU=u.el.getBoundingClientRect();
return Math.abs(rU.top-rItem.top)<25&&Math.abs(rU.left-rItem.left)<25;
});
if(existingIdx===-1){
uniqueCards.push(item);
}else{
if(item.golfScore>uniqueCards[existingIdx].golfScore){
uniqueCards[existingIdx]=item;
}
}
}
const compareScreenAsc=(a,b)=>{
if(Math.abs(a.topY-b.topY)>25)return a.topY-b.topY;
return(a.leftX||0)-(b.leftX||0);
};
const byScreenOrder=[...uniqueCards].sort(compareScreenAsc);
byScreenOrder.forEach((c,idx)=>{c.domOrderIdx=idx;});
uniqueCards.sort((a,b)=>(a.timeMinutes-b.timeMinutes)||compareScreenAsc(a,b));
return uniqueCards;
}
async function _0x1074(item,customMemo='',stepPreset='\x68\x75\x6d\x61\x6e',modeOverride=''){
const isTransfer=(modeOverride==='\x74\x72\x61\x6e\x73\x66\x65\x72'||modeOverride==='\uc591\ub3c4'||item.roomType==='\uc591\ub3c4');
const modeLabel=isTransfer?'\uc591\ub3c4':'\uc870\uc778';
console.log(`[\uc2e0\uaddc\ub4f1\ub85d] ${item.golf} (${item.date} ${item.time}) [${modeLabel}] '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed'\uc5d0\uc11c \ubc14\ub85c \uc2e0\uaddc \ub4f1\ub85d \uc2dc\uc791...`);
if((isEditPage()||isDetailPage()||!_0x1042())&&!_0x1016()){
console.log("[\uc2e0\uaddc\ub4f1\ub85d] '\ub4f1\ub85d \uc0c1\ud488 \ub0b4\uc5ed' \ud654\uba74 \ud655\uc778 \ubc0f \ubcf5\uadc0 \uc9c4\ud589\x2e\x2e\x2e");
await _0x1045(modeLabel);
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
}
if(shouldStopRegistration)return false;
const regMenuClicked=await _0x101c(10);
if(!regMenuClicked&&!document.querySelector('\x2e\x71-\x64\x69\x61\x6c\x6f\x67\x3a\x6e\x6f\x74(\x2e\x68\x69\x64\x64\x65\x6e), [\x72\x6f\x6c\x65="\x64\x69\x61\x6c\x6f\x67"]')){
console.warn("[\uc2e0\uaddc\ub4f1\ub85d] \ud558\ub2e8 [\ub4f1\ub85d] \ubc84\ud2bc \ud638\ucd9c \uc2e4\ud328");
return false;
}
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
if(shouldStopRegistration)return false;
let typeMenuClicked=isTransfer?await _0x101e(8):await _0x101d(8);
if(!typeMenuClicked&&!shouldStopRegistration){
console.warn(`[\uc2e0\uaddc\ub4f1\ub85d] '${modeLabel} \ub4f1\ub85d' \uba54\ub274 \ubbf8\ub178\ucd9c -> [\ub4f1\ub85d] \ubc84\ud2bc \uc7ac\ud638\ucd9c \ud6c4 \uc7ac\uc2dc\ub3c4...`);
await _0x101c(8);
await _0x100c(300);
typeMenuClicked=isTransfer?await _0x101e(10):await _0x101d(10);
}
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)return false;
if(item.region&&item.region!=='\uc804\uccb4'){
await _0x1021(item.region);
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)return false;
}
await _0x1022();
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x62\x72\x6f\x77\x73\x65\x5f\x64\x72\x6f\x70\x64\x6f\x77\x6e',stepPreset));
if(shouldStopRegistration)return false;
await _0x1029(item.golf);
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x62\x72\x6f\x77\x73\x65\x5f\x64\x72\x6f\x70\x64\x6f\x77\x6e',stepPreset));
if(shouldStopRegistration)return false;
await _0x102a(item.date);
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x63\x61\x6c\x65\x6e\x64\x61\x72',stepPreset));
if(shouldStopRegistration)return false;
await _0x102b(item.time);
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x74\x79\x70\x69\x6e\x67',stepPreset));
if(shouldStopRegistration)return false;
await _0x102e(item.fee,item.isPrepaid);
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x74\x79\x70\x69\x6e\x67',stepPreset));
if(shouldStopRegistration)return false;
if(item.isMeal){
const mealClicked=await _0x1030(true);
if(shouldStopRegistration)return false;
if(mealClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)return false;
}
}
const cadyClicked=await _0x1034(item.cady);
if(shouldStopRegistration)return false;
if(cadyClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)return false;
}
if(!isTransfer){
const conditionClicked=await _0x1035(item.condition||'\ubb34\uad00');
if(shouldStopRegistration)return false;
if(conditionClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)return false;
}
const peopleClicked=await _0x1036(/부부|커플|남여만|남녀만/.test(String(item.condition||''))?'\x32\uba85':(item.sizenum||'\x34\uc778'),2);
await __t82EnsureCoupleConsistent('\ub4f1\ub85d');
if(shouldStopRegistration)return false;
if(peopleClicked){
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
if(shouldStopRegistration)return false;
}
}
await _0x1037(item.memo||customMemo||'');
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x74\x79\x70\x69\x6e\x67',stepPreset));
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74',stepPreset));
if(shouldStopRegistration)return false;
window.__t82LastSubmitFail='';
const regWatch=_0x106a();
await _0x1038();
if(shouldStopRegistration)return false;
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
if(shouldStopRegistration)return false;
await _0x103b(15);
await _0x100c(500);
const regResult=await regWatch.finish();
const regBtnStillExists=Array.from(document.querySelectorAll('\x62\x75\x74\x74\x6f\x6e, \x2e\x71-\x62\x74\x6e, \x64\x69\x76, \x73\x70\x61\x6e'))
.some(el=>el.textContent.trim()==='\ub4f1\ub85d\ud558\uae30'&&el.offsetHeight>0);
if(regBtnStillExists||regResult.failed){
window.__t82LastSubmitFail=regResult.reason||'\ub4f1\ub85d \ud654\uba74\uc774 \ub2eb\ud788\uc9c0 \uc54a\uc74c (\uace8\ud504\ubaac\uc774 \uac70\uc808\ud588\uc744 \uac00\ub2a5\uc131)';
console.warn(`[\uc2e0\uaddc\ub4f1\ub85d] \u274c \ub4f1\ub85d \uc2e4\ud328: ${window.__t82LastSubmitFail}`);
await _0x103b(5);
await _0x100c(300);
await _0x106e();
await _0x100c(500);
return false;
}
if(!_0x1042()&&(isDetailPage()||isEditPage()||/\/(?:join|transfer)?write/i.test(window.location.href))){
console.log("[\uc2e0\uaddc\ub4f1\ub85d] \ub4f1\ub85d \uc644\ub8cc \ud6c4 \uc0c1\uc138\x2f\uc791\uc131 \ud654\uba74 \uac10\uc9c0 -> \ubaa9\ub85d \ubcf5\uadc0\ub97c \uc704\ud574 \ub4a4\ub85c\uac00\uae30 \uc2e4\ud589");
await _0x106e();
await _0x100c(450);
}
console.log(`\u2705 [\uc2e0\uaddc\ub4f1\ub85d \uc644\ub8cc] ${item.golf} (${item.date} ${item.time}) \ub4f1\ub85d \uc131\uacf5!`);
return true;
}
function _0x1075(){try{return sessionStorage.getItem('\x74\x38\x32\x41\x75\x74\x6f\x4d\x6f\x64\x65')==='\x31';}catch(e){return false;}}
async function _0x1076(items,delayPreset='\x73\x61\x66\x65',stepPreset='\x68\x75\x6d\x61\x6e',filterType='',customMemo='',confirmMismatch=true,isPriceUpdateMode=false,forceAllEdit=false){
if(!items||items.length===0)return;
if(isRegistrationRunning&&!isPriceUpdateMode)return;
isRegistrationRunning=true;
isPostReplacementRunning=true;
_priceUpdateRunning=isPriceUpdateMode;
shouldStopRegistration=false;
window.shouldStopRegistration=false;
_replacedCardsSet=new WeakSet();
window._replacedCardsSet=_replacedCardsSet;
_submittedButtonsSet=new WeakSet();
window._submittedButtonsSet=_submittedButtonsSet;
_submittedUrls=new Set();
window._submittedUrls=_submittedUrls;
_submittedItems=new Set();
window._submittedItems=_submittedItems;
_submitLocked=false;
resetEditSubmitLock();
try{
chrome.storage.local.set({isRegistrationRunning:true});
}catch(e){}
const logTag=isPriceUpdateMode?'\ubcc0\ub3d9\uc218\uc815':(forceAllEdit?'\uc804\uccb4\uc218\uc815':'\uc2a4\ub9c8\ud2b8\uc218\uc815');
const modeTitle=isPriceUpdateMode?'\uace8\ud504\ubaac \ub0b4\uae00 \ubcc0\ub3d9\uc218\uc815':(forceAllEdit?'\uace8\ud504\ubaac \uc804\uccb4\uc218\uc815':'\uace8\ud504\ubaac \uc2a4\ub9c8\ud2b8\uc218\uc815');
const progressMsgType=isPriceUpdateMode?'\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x50\x52\x4f\x47\x52\x45\x53\x53':'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x50\x52\x4f\x47\x52\x45\x53\x53';
const itemSuccessMsgType=isPriceUpdateMode?'\x49\x54\x45\x4d\x5f\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x55\x43\x43\x45\x53\x53':'\x49\x54\x45\x4d\x5f\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x55\x43\x43\x45\x53\x53';
const completedMsgType=isPriceUpdateMode?'\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44':'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44';
const stoppedMsgType=isPriceUpdateMode?'\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x54\x4f\x50\x50\x45\x44':'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x54\x4f\x50\x50\x45\x44';
const processedPostIds=new Set();
const processedDetailUrls=new Set();
const updatedNewTimesByCourse=new Map();
const processedOldTimesByCourse=new Map();
const modifiedRecordsByCourse=new Map();
console.log(`\ud83d\ude80 [${modeTitle} \uc2dc\uc791] \ucd1d ${items.length}\uac74 (\ub2e8\uacc4\ubcc4 \uc18d\ub3c4: ${stepPreset}, \ud0c0\uc784 \uac04 \ub300\uae30: ${delayPreset})`);
try{const oldPanel=document.getElementById('\x74\x38\x32\x5f\x72\x65\x73\x75\x6c\x74\x5f\x70\x61\x6e\x65\x6c');if(oldPanel)oldPanel.remove();}catch(e){}
await __t82Report.start(modeTitle,items);
chrome.runtime.sendMessage({
type:isPriceUpdateMode?'\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45\x5f\x53\x54\x41\x52\x54\x45\x44':'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x54\x41\x52\x54\x45\x44',
title:modeTitle,
isFullEdit:forceAllEdit,
total:items.length
});
_0x100e({
title:modeTitle,
desc:`\ucd1d ${items.length}\uac74 \uc2dc\uc791 \uc900\ube44 \uc911...`,
current:0,
total:items.length
});
const courseGroups={};
for(const it of items){
const itemCat=(it.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':'\uc870\uc778';
const key=`${it.date}_${_0x1060(it.golf)||it.golf}_${itemCat}`;
if(!courseGroups[key]){
courseGroups[key]={
date:it.date,
golf:it.golf,
rawGolf:it.rawGolf||it.golf,
region:it.region,
roomType:itemCat,
items:[]
};
}
courseGroups[key].items.push(it);
}
let successCount=0;
let globalIndex=0;
const sortedGroupKeys=Object.keys(courseGroups).sort((kA,kB)=>{
const gA=courseGroups[kA],gB=courseGroups[kB];
const sA=_0x103c(gA.date),sB=_0x103c(gB.date);
if(sA!==sB)return sA<sB?-1:1;
return(gA.golf||'').localeCompare(gB.golf||'');
});
for(const groupKey of sortedGroupKeys){
if(shouldStopRegistration)break;
const group=courseGroups[groupKey];
group.items.sort((a,b)=>{
const tA=(a.time||'').replace(/[^\d]/g,'');
const tB=(b.time||'').replace(/[^\d]/g,'');
return(parseInt(tA,10)||0)-(parseInt(tB,10)||0);
});
console.log(`\n================== [${logTag}] ${group.golf} (${group.date}) [${group.roomType}] \uadf8\ub8f9 \ucc98\ub9ac \uc2dc\uc791 (\uc0c8 \ud0c0\uc784 ${group.items.length}\uac74) ==================`);
const groupCategory=(group.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':'\uc870\uc778';
const courseTrackKey=`${group.date}_${group.golf}_${groupCategory}`;
if(!updatedNewTimesByCourse.has(courseTrackKey))updatedNewTimesByCourse.set(courseTrackKey,new Set());
if(!processedOldTimesByCourse.has(courseTrackKey))processedOldTimesByCourse.set(courseTrackKey,new Set());
if(!modifiedRecordsByCourse.has(courseTrackKey))modifiedRecordsByCourse.set(courseTrackKey,[]);
const groupUpdatedNewTimes=updatedNewTimesByCourse.get(courseTrackKey);
const groupProcessedOldTimes=processedOldTimesByCourse.get(courseTrackKey);
const groupModifiedRecords=modifiedRecordsByCourse.get(courseTrackKey);
await _0x1044(groupCategory,logTag);
if(shouldStopRegistration)break;
await _0x105f(groupCategory);
if(shouldStopRegistration)break;
if(group.region&&group.region!=='\uc804\uccb4'){
await _0x105a(group.region);
await _0x100c(250);
}else{
await _0x105a('\uc804\uccb4');
await _0x100c(250);
}
if(shouldStopRegistration)break;
if(group.date){
await _0x1059(group.date);
await _0x100c(300);
}
if(shouldStopRegistration)break;
const targetMonth=_0x1047(group.date);
const targetDayNum=_0x1046(group.date);
const curUrlDate=_0x1055();
const curUrlMonth=curUrlDate?_0x1047(curUrlDate):'';
const curUrlDay=curUrlDate?_0x1046(curUrlDate):'';
let curScreenDay=_0x1054();
let curScreenMonth=_0x1049();
const isUrlMatched=Boolean(curUrlDay&&targetDayNum&&curUrlDay===targetDayNum&&(!targetMonth||curUrlMonth===targetMonth));
const isMonthMismatch=Boolean(targetMonth&&((curUrlMonth&&curUrlMonth!==targetMonth)||(curScreenMonth&&curScreenMonth!==targetMonth)));
const isDayMismatch=Boolean(targetDayNum&&((curUrlDay&&curUrlDay!==targetDayNum)||(curScreenDay&&curScreenDay!==targetDayNum)));
if(!isUrlMatched&&(isMonthMismatch||isDayMismatch)){
console.warn(`[${logTag}] \u26a0\ufe0f \ud604\uc7ac \ud654\uba74/URL \ub0a0\uc9dc(\ud654\uba74:${curScreenMonth||'?'}\uc6d4 ${curScreenDay||'?'}\uc77c, URL:${curUrlMonth||'?'}\uc6d4 ${curUrlDay||'?'}\uc77c)\uac00 \ubaa9\ud45c \ub0a0\uc9dc(${targetMonth?targetMonth+'\uc6d4 ':''}${targetDayNum}\uc77c)\uc640 \ubd88\uc77c\uce58! \ub0a0\uc9dc \uc7ac\uc120\ud0dd \uae34\uae09 \uc2e4\ud589...`);
await _0x1059(group.date,3);
await _0x100c(350);
}
const finalUrlDate=_0x1055();
const finalUrlMonth=finalUrlDate?_0x1047(finalUrlDate):'';
const finalUrlDay=finalUrlDate?_0x1046(finalUrlDate):'';
const finalScreenDay=_0x1054();
const finalScreenMonth=_0x1049();
const isFinalScreenMatched=Boolean(finalScreenDay&&finalScreenDay===targetDayNum&&(!targetMonth||!finalScreenMonth||finalScreenMonth===targetMonth));
const isFinalUrlMatched=Boolean(finalUrlDay&&finalUrlDay===targetDayNum&&(!targetMonth||!finalUrlMonth||finalUrlMonth===targetMonth));
let isWrongDay=false;
if(targetDayNum){
if(finalScreenDay){
isWrongDay=!isFinalScreenMatched;
}else if(finalUrlDay){
isWrongDay=!isFinalUrlMatched;
}
if(_0x1056())isWrongDay=true;
}
if(isWrongDay&&targetDayNum){
const nowD=new Date();
const todayKey=nowD.getFullYear()*10000+(nowD.getMonth()+1)*100+nowD.getDate();
const targetKey=_0x103c(group.date);
{
if(targetKey<todayKey){
console.warn(`[${logTag}] \u23ed\ufe0f ${group.golf} (${group.date}): \uc9c0\ub09c \ub0a0\uc9dc\ub77c \uac74\ub108\ub701\ub2c8\ub2e4.`);
for(const it of group.items){
globalIndex++;
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:group.golf,
date:group.date,
time:it.time||'',
reason:'\uc9c0\ub09c \ub0a0\uc9dc - \uac74\ub108\ub700'
});
}
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${group.golf} (${group.date}) \uc9c0\ub09c \ub0a0\uc9dc -> \uac74\ub108\ub700`,
current:globalIndex,
total:items.length
});
continue;
}
}
}
if(isWrongDay&&targetDayNum){
const dateTabExists=()=>_0x104f()&&Boolean(_0x1052(targetDayNum,targetMonth));
const notOnList=!_0x104f();
if(notOnList||dateTabExists()){
console.warn(`[${logTag}] \u26a0\ufe0f \ub0a0\uc9dc \uc804\ud658 \uc2e4\ud328 \uac10\uc9c0 (\ubaa9\ub85d\ud654\uba74:${!notOnList}, \ub0a0\uc9dc\ud0ed \uc874\uc7ac:${!notOnList&&dateTabExists()}) -> \ubaa9\ub85d \ubcf5\uadc0 \ud6c4 \ub0a0\uc9dc \uc7ac\uc120\ud0dd`);
try{await _0x106f(groupCategory);}catch(e){}
await _0x100c(350);
await _0x105a(group.region||'\uc804\uccb4');await _0x100c(250);
await _0x1059(group.date,3);
await _0x100c(350);
const uD=_0x1055();
const sDay=_0x1054(),sMon=_0x1049();
const okNow=(!_0x1056()&&sDay&&sDay===targetDayNum&&(!targetMonth||!sMon||sMon===targetMonth))||
(uD&&_0x1046(uD)===targetDayNum&&(!targetMonth||_0x1047(uD)===targetMonth));
if(okNow){
console.log(`[${logTag}] \u2705 \uc7ac\uc2dc\ub3c4\ub85c \ubaa9\ud45c \ub0a0\uc9dc(${group.date}) \uc120\ud0dd \uc131\uacf5`);
isWrongDay=false;
}else if(!_0x104f()||dateTabExists()){
console.error(`[${logTag}] \u274c ${group.golf} (${group.date}) \ub0a0\uc9dc \uc804\ud658 \uc2e4\ud328 -> \uc798\ubabb\ub41c \uc2e0\uaddc \ub4f1\ub85d\uc744 \ub9c9\uae30 \uc704\ud574 \uc774 \uad6c\uc7a5/\ub0a0\uc9dc\ub294 \uac74\ub108\ub701\ub2c8\ub2e4.`);
for(const it of group.items){
globalIndex++;
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:group.golf,
date:group.date,
time:it.time||'',
reason:'\uace8\ud504\ubaac \ubaa9\ub85d\uc5d0\uc11c \ub0a0\uc9dc \uc804\ud658 \uc2e4\ud328 (\ub4f1\ub85d\ud558\uc9c0 \uc54a\uace0 \uac74\ub108\ub700)'
});
}
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${group.golf} (${group.date}) \ub0a0\uc9dc \uc804\ud658 \uc2e4\ud328 -> \uac74\ub108\ub700`,
current:globalIndex,
total:items.length
});
continue;
}
}
}
let isTabMissingForDate=false;
if(isWrongDay){
console.log(`[${logTag}] \u2139\ufe0f \ubaa9\ud45c \ub0a0\uc9dc(${targetMonth?targetMonth+'\uc6d4 ':''}${targetDayNum}\uc77c) \ud0ed \ubbf8\ud65c\uc131/\ubbf8\uc874\uc7ac(\ud654\uba74:${finalScreenMonth||'?'}\uc6d4 ${finalScreenDay||'\uc5c6\uc74c'}\uc77c) -> \ud0c0 \ub0a0\uc9dc \uae00 \ubcf4\ud638\ub97c \uc704\ud574 \uae30\uc874 \uce74\ub4dc \ud0d0\uc0c9\uc744 \uc0dd\ub7b5\ud558\uace0 \uc2e0\uaddc \ub4f1\ub85d \ubaa8\ub4dc\ub85c \uc9c4\ud589\ud569\ub2c8\ub2e4!`);
isTabMissingForDate=true;
isWrongDay=false;
}
if(shouldStopRegistration)break;
const normalizeTimeDigits=(t)=>{
if(!t)return'';
const tm=t.toString().match(/\b([01]?\d|2[0-3])\s*[:시]?\s*([0-5]\d)\b/);
if(tm){
return`${tm[1].padStart(2,'\x30')}${tm[2]}`;
}
const d=t.toString().replace(/[^\d]/g,'');
return d.length===3?'\x30'+d:(d.length>=4?d.slice(0,4):d);
};
const formatColonTime=(t)=>{
const d=normalizeTimeDigits(t);
return(d.length===4)?`${d.slice(0,2)}:${d.slice(2)}`:(d.length===3?`0${d[0]}:${d.slice(1)}`:t);
};
const parseFeeMan=(f)=>{
const num=parseFloat((f||'').toString().replace(/[^\d.]/g,''));
if(isNaN(num))return null;
return num>=1000?Math.round((num/10000)*10)/10:num;
};
const isPostIdentical=(it,cd)=>{
if(!it||!cd)return false;
const itemDigits=normalizeTimeDigits(it.time);
const cardDigits=normalizeTimeDigits(cd.timeStr||cd.timeDigits);
if(!itemDigits||!cardDigits||itemDigits!==cardDigits)return false;
const itemFeeMan=parseFeeMan(it.fee);
const cardFeeMan=cd.feeManVal;
if(itemFeeMan===null||cardFeeMan===null)return false;
if(Math.abs(itemFeeMan-cardFeeMan)>=0.05)return false;
const cardPeopleNum=(cd.peopleStr||'').replace(/[^\d]/g,'');
const itemPeopleNum=(it.sizenum||'').replace(/[^\d]/g,'');
if(cardPeopleNum&&itemPeopleNum&&cardPeopleNum!==itemPeopleNum)return false;
const optDiff=__t82OptionsDiff(it,cd.options);
if(optDiff.length>0){
console.log(`[${logTag}] ${it.golf} (${it.time}): \uc2dc\uac04\u00b7\uae08\uc561\u00b7\uc778\uc6d0\uc740 \uac19\uc9c0\ub9cc ${optDiff.join(', ')} \ub85c \ub2ec\ub77c \uc218\uc815\ud569\ub2c8\ub2e4.`);
return false;
}
return true;
};
let initialCards=[];
const seenCardKeys=new Set();
const seenCardElements=new Set();
const registerDiscoveredCards=(cards)=>{
const snapBaseCounts=new Map();
for(const c of cards){
if(c.el&&(seenCardElements.has(c.el)||initialCards.some(ic=>ic.el&&(ic.el===c.el||ic.el.contains(c.el)||c.el.contains(ic.el))))){
continue;
}
const baseKey=`${c.timeDigits||'\x6e\x6f\x74\x69\x6d\x65'}_${c.feeManVal??'\x6e\x6f\x66\x65\x65'}_${c.peopleStr||''}_${c.regStamp||''}`;
const occurIdx=snapBaseCounts.get(baseKey)||0;
snapBaseCounts.set(baseKey,occurIdx+1);
const k=c.postId||`${baseKey}#${occurIdx}`;
if(!seenCardKeys.has(k)){
seenCardKeys.add(k);
if(c.el)seenCardElements.add(c.el);
initialCards.push(c);
}
}
};
if(isTabMissingForDate&&!shouldStopRegistration){
let __curCat=_0x105e();
for(let __k=0;__k<3&&__curCat!==groupCategory&&__curCat!=='\uc804\uccb4';__k++){
console.warn(`[${logTag}] \u26a0\ufe0f \uad6c\ubd84 \ud544\ud130\uac00 [${__curCat||'\uc77d\uc9c0 \ubabb\ud568'}] -> [${groupCategory}] \uc7ac\uc801\uc6a9 (${__k+1}/3)`);
if(!__curCat){await _0x1045(groupCategory);await _0x100c(700);}
await _0x105f(groupCategory);
await _0x100c(500);
await _0x105a(group.region||'\uc804\uccb4');await _0x100c(250);
await _0x1059(group.date,3);
await _0x100c(400);
__curCat=_0x105e();
}
if(__curCat!==groupCategory&&__curCat!=='\uc804\uccb4'){
console.error(`[${logTag}] \u274c ${group.golf} (${group.date}) \uad6c\ubd84 \ud544\ud130\ub97c [${groupCategory}]\ub85c \ubc14\uafb8\uc9c0 \ubabb\ud568(\ud604\uc7ac ${__curCat||'\uc77d\uc9c0 \ubabb\ud568'}) -> \uc798\ubabb\ub41c \ucd94\uac00 \ub4f1\ub85d\uc744 \ub9c9\uae30 \uc704\ud574 \uac74\ub108\ub701\ub2c8\ub2e4.`);
for(const it of group.items){
globalIndex++;
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:group.golf,
date:group.date,
time:it.time||'',
reason:`\uace8\ud504\ubaac \uad6c\ubd84 \ud544\ud130\ub97c [${groupCategory}]\ub85c \ubc14\uafb8\uc9c0 \ubabb\ud568 (\ub4f1\ub85d\ud558\uc9c0 \uc54a\uace0 \uac74\ub108\ub700)`
});
}
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${group.golf} (${group.date}) \uad6c\ubd84 \ud544\ud130 \uc804\ud658 \uc2e4\ud328 -> \uac74\ub108\ub700`,
current:globalIndex,
total:items.length
});
continue;
}
const __sDay=_0x1054(),__sMon=_0x1049();
const __uD=_0x1055();
const __okNow=(!_0x1056()&&__sDay&&__sDay===targetDayNum&&(!targetMonth||!__sMon||__sMon===targetMonth))||
(__uD&&_0x1046(__uD)===targetDayNum&&(!targetMonth||_0x1047(__uD)===targetMonth));
if(__okNow){
console.log(`[${logTag}] \u2705 \uad6c\ubd84 \ud544\ud130 \uc7ac\uc801\uc6a9 \ud6c4 \ub0a0\uc9dc \ud0ed \ud65c\uc131 \ud655\uc778 -> \uae30\uc874 \uae00 \ud0d0\uc0c9\uc73c\ub85c \uc9c4\ud589`);
isTabMissingForDate=false;
}
}
if(isTabMissingForDate){
registerDiscoveredCards(_0x1073(group.golf,group.rawGolf,groupCategory,group.date));
if(initialCards.length>0){
console.log(`[${logTag}] \u2705 \uc0c1\ub2e8 \ud0ed \ud65c\uc131 \ubbf8\uac10\uc9c0 \uc0c1\ud0dc\uc600\uc73c\ub098 \ud654\uba74 \ubcf8\ubb38\uc5d0\uc11c [${group.golf} ${group.date}] \uc77c\uce58 \uce74\ub4dc ${initialCards.length}\uac74\uc744 \uc9c1\uc811 \ubc1c\uacac\ud558\uc5ec \uae30\uc874 \uae00 \uc218\uc815 \ubaa8\ub4dc\ub85c \uc804\ud658\ud569\ub2c8\ub2e4!`);
isTabMissingForDate=false;
}
}
if(isTabMissingForDate){
console.log(`[${logTag}] \u2139\ufe0f ${group.golf} (${group.date}): \uc0c1\ub2e8 \ub0a0\uc9dc \ud0ed \ubbf8\uc874\uc7ac(\ub4f1\ub85d\uae00 0\uac74 \uc0c1\ud0dc)\uc774\ubbc0\ub85c \uae30\uc874 \uae00 \uce74\ub4dc \ud0d0\uc0c9\uc744 \uc0dd\ub7b5\ud558\uace0 \uc989\uc2dc \uc2e0\uaddc \ub4f1\ub85d \ud50c\ub79c\uc73c\ub85c \uc9c4\ud589\ud569\ub2c8\ub2e4.`);
}else{
for(let r=0;r<12;r++){
if(shouldStopRegistration)break;
registerDiscoveredCards(_0x1073(group.golf,group.rawGolf,groupCategory,group.date));
if(initialCards.length>=2)break;
await _0x100c(200);
}
if(initialCards.length<2){
console.log(`[${logTag}] ${group.golf}: \uc0c1\ub2e8\uc5d0\uc11c ${initialCards.length}\uac74 \ubc1c\uacac -> \ud558\ub2e8 \uc2a4\ud06c\ub864 \uc804\uc218 \ud0d0\uc0c9 \uc9c4\ud589...`);
const maxScanScrolls=10;
for(let s=0;s<maxScanScrolls;s++){
if(shouldStopRegistration)break;
window.scrollBy(0,450);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
if(el.scrollHeight>el.clientHeight)el.scrollTop+=450;
});
await _0x100c(220);
registerDiscoveredCards(_0x1073(group.golf,group.rawGolf,groupCategory,group.date));
if(initialCards.length>=2){
console.log(`[${logTag}] ${group.golf}: \ud558\ub2e8 \uc2a4\ud06c\ub864 \uc911 \uae30\uc874 \uae00 2\uac74 \ubaa8\ub450 \ubc1c\uacac \uc644\ub8cc!`);
break;
}
}
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
await _0x100c(200);
}
if(initialCards.length<2&&!shouldStopRegistration){
registerDiscoveredCards(_0x1073(group.golf,group.rawGolf,groupCategory,group.date));
if(initialCards.length===0){
console.log(`[${logTag}] ${group.golf} (${group.date}): '${groupCategory}' \ud544\ud130\uc5d0\uc11c \uae30\uc874 \uae00 0\uac74 -> '\uc804\uccb4' \ud544\ud130\ub85c \uc804\ud658\ud558\uc5ec \uc7ac\ud655\uc778...`);
await _0x105f('\uc804\uccb4');
await _0x100c(350);
registerDiscoveredCards(_0x1073(group.golf,group.rawGolf,groupCategory,group.date));
}
}
}
const hasExactMatch=initialCards.length>0&&initialCards[0].golfScore>=95;
if(initialCards.length>0&&!hasExactMatch&&_0x1075()){
console.warn(`[${logTag}] ${group.golf} (${group.date}): \uc774\ub984\uc774 \ube44\uc2b7\ud558\uae30\ub9cc \ud55c \uae00(${initialCards[0].golfScore}\uc810) \u2192 \uc790\ub3d9 \ub4f1\ub85d\uc774\ub77c \ubb3b\uc9c0 \uc54a\uace0 \uac74\ub108\ub700`);
for(const it of group.items){
globalIndex++;
chrome.runtime.sendMessage({type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',golf:group.golf,date:group.date,time:it.time||'',reason:'\uace8\ud504\ubaac \uae00 \uad6c\uc7a5 \uc774\ub984\uc774 \ube44\uc2b7\ud558\uae30\ub9cc \ud574\uc11c \uac74\ub108\ub700 (\uc790\ub3d9 \ub4f1\ub85d\x3a \ubb3b\uc9c0 \uc54a\uc74c)'});
}
continue;
}
if(initialCards.length>0&&!hasExactMatch&&confirmMismatch){
const allCardsOnScreen=_0x1067(groupCategory);
if(allCardsOnScreen.length>0){
console.log(`[${logTag}] \u26a0\ufe0f ${group.golf} (\uc6d0\ubcf8: ${group.rawGolf}): \uc720\uc0ac \uad6c\uc7a5 \uce74\ub4dc \ubc1c\uacac (\uc810\uc218: ${initialCards[0].golfScore}) -> \uad6c\uc7a5\uba85 \ud655\uc778 \ubaa8\ub2ec \uc624\ud508`);
const verifyResult=await _0x1069({
mode:'\x72\x65\x70\x6c\x61\x63\x65',
rawGolf:group.rawGolf,
targetGolf:group.golf,
date:group.date,
time:group.items[0]?.time||'',
fee:group.items[0]?.fee||'',
sizenum:group.items[0]?.sizenum||'',
roomType:groupCategory,
cardsOnScreen:allCardsOnScreen
});
if(verifyResult.action==='\x70\x72\x6f\x63\x65\x65\x64'){
const confirmedName=verifyResult.confirmedGolfName;
console.log(`[${logTag}] \u2705 \uc0ac\uc6a9\uc790\uac00 \uad6c\uc7a5\uba85\uc744 [${confirmedName}]\uc73c\ub85c \ud655\uc778/\uc9c0\uc815\ud568`);
if(verifyResult.saveToDict){
await _0x1068(group.rawGolf,confirmedName);
chrome.runtime.sendMessage({
type:'\x43\x4f\x55\x52\x53\x45\x5f\x4d\x41\x50\x50\x49\x4e\x47\x5f\x55\x50\x44\x41\x54\x45\x44',
rawGolf:group.rawGolf,
golfmonName:confirmedName
});
}
group.golf=confirmedName;
group.items.forEach(it=>{it.golf=confirmedName;});
initialCards=_0x1073(group.golf,group.rawGolf,groupCategory,group.date);
}else if(verifyResult.action==='\x72\x65\x67\x69\x73\x74\x65\x72\x5f\x6e\x65\x77'){
console.log(`[${logTag}] \uc0ac\uc6a9\uc790\uac00 [\uae30\uc874 \uae00 \uc5c6\uc74c, \uc2e0\uaddc \ub4f1\ub85d] \uc120\ud0dd\ud568`);
initialCards=[];
}else if(verifyResult.action==='\x73\x74\x6f\x70'){
shouldStopRegistration=true;
break;
}else{
if(verifyResult.saveToDict&&verifyResult.confirmedGolfName){
await _0x1068(group.rawGolf,verifyResult.confirmedGolfName);
chrome.runtime.sendMessage({
type:'\x43\x4f\x55\x52\x53\x45\x5f\x4d\x41\x50\x50\x49\x4e\x47\x5f\x55\x50\x44\x41\x54\x45\x44',
rawGolf:group.rawGolf,
golfmonName:verifyResult.confirmedGolfName
});
}
console.warn(`[${logTag}] \uc0ac\uc6a9\uc790\uac00 [${group.golf}] \ud56d\ubaa9\uc744 \uac74\ub108\ub700`);
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:group.golf,
date:group.date,
time:group.items[0]?.time||'',
reason:'\uc0ac\uc6a9\uc790 \uc694\uccad\uc73c\ub85c \uad6c\uc7a5 \ubd88\uc77c\uce58 \ud56d\ubaa9 \uac74\ub108\ub700'
});
continue;
}
}
}
let __gmApiN=null;
if(initialCards.length<2&&!shouldStopRegistration){
try{__gmApiN=await _0x1085(group.golf,group.rawGolf,groupCategory,group.date);}catch(e){console.warn(`[${logTag}] \uace8\ud504\ubaac \ub0b4 \uae00 \uc218 \ud655\uc778 \uc2e4\ud328 (\ud654\uba74 \uae30\uc900\uc73c\ub85c \uc9c4\ud589)`,e);}
if(__gmApiN!=null&&__gmApiN>initialCards.length&&!shouldStopRegistration){
console.warn(`[${logTag}] \u26a0\ufe0f ${group.golf} (${group.date}) [${groupCategory}]: \uace8\ud504\ubaac\uc5d0\ub294 \uae00 ${__gmApiN}\uac1c, \ud654\uba74\uc5d0\uc11c\ub294 ${initialCards.length}\uac1c -> \uad6c\ubd84 \ud544\ud130\ub97c \ub2e4\uc2dc \ub9de\ucd94\uace0 \ub2e4\uc2dc \ucc3e\uc74c`);
if(!_0x1042()||isEditPage()||isDetailPage()){await _0x106f(groupCategory);await _0x100c(400);}
for(let __r=0;__r<2&&_0x105e()!==groupCategory;__r++){await _0x105f(groupCategory);await _0x100c(600);}
await _0x105a(group.region||'\uc804\uccb4');await _0x100c(250);
await _0x1059(group.date,3);
await _0x100c(500);
for(let __s=0;__s<8&&initialCards.length<__gmApiN&&!shouldStopRegistration;__s++){
registerDiscoveredCards(_0x1073(group.golf,group.rawGolf,groupCategory,group.date));
if(initialCards.length>=__gmApiN)break;
window.scrollBy(0,450);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{if(el.scrollHeight>el.clientHeight)el.scrollTop+=450;});
await _0x100c(250);
}
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{el.scrollTop=0;});
console.log(`[${logTag}] ${group.golf} (${group.date}) [${groupCategory}]: \ub2e4\uc2dc \ucc3e\uc740 \uacb0\uacfc \ud654\uba74 ${initialCards.length}\uac1c / \uace8\ud504\ubaac ${__gmApiN}\uac1c`);
}
}
const existingCount=initialCards.length;
console.log(`[${logTag}] \ud83d\udcca [${group.golf} ${group.date}] [${groupCategory}] \uae30\uc874 \ub4f1\ub85d\uae00 \uc218 \uc0ac\uc804 \ud30c\uc545: ${existingCount}\uac74 (${initialCards.map(c=>c.timeStr).join(', ')})`);
const plan=[];
const unusedCards=[...initialCards];
const targetItems=[...group.items];
if(existingCount>=2){
console.log(`[${logTag}] ${group.golf}: \uae30\uc874 \uae00\uc774 ${existingCount}\uac1c\uc774\ubbc0\ub85c \uc0c8\ub85c \ubd88\ub7ec\uc628 \ud0c0\uc784(${targetItems.length}\uac74)\uc73c\ub85c \ucc28\ub840\ub300\ub85c '\uc218\uc815'\ub9cc \uc9c4\ud589\ud569\ub2c8\ub2e4.`);
const maxModifiable=Math.min(unusedCards.length,targetItems.length);
const itemsToModify=targetItems.slice(0,maxModifiable);
const skippedItems=targetItems.slice(maxModifiable);
for(const skipped of skippedItems){
console.warn(`[${logTag}] ${group.golf} (${skipped.time}): \uc218\uc815 \uac00\ub2a5\ud55c \uae30\uc874 \uae00 \uc2ac\ub86f(${unusedCards.length}\uac74)\uc774 \uc18c\uc9c4\ub418\uc5b4 \uac74\ub108\ub701\ub2c8\ub2e4.`);
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:skipped.golf,
date:skipped.date,
time:skipped.time,
reason:`\uc774\ubbf8 \uace8\ud504\ubaac\uc5d0 ${existingCount}\uac74\uc758 \uae00\uc774 \uc874\uc7ac\ud558\uc5ec \ucd94\uac00 \ub4f1\ub85d(\ucd5c\ub300 2\uac74 \uc81c\ud55c) \uc81c\uc678`
});
}
const assignedPairs=new Array(itemsToModify.length).fill(null);
for(let idx=0;idx<itemsToModify.length;idx++){
const itemDigits=normalizeTimeDigits(itemsToModify[idx].time);
let exactCardIdx=unusedCards.findIndex(c=>isPostIdentical(itemsToModify[idx],c));
if(exactCardIdx===-1)exactCardIdx=unusedCards.findIndex(c=>normalizeTimeDigits(c.timeStr)===itemDigits);
if(exactCardIdx!==-1){
const matchedCard=unusedCards.splice(exactCardIdx,1)[0];
const isSame=!forceAllEdit&&isPostIdentical(itemsToModify[idx],matchedCard);
assignedPairs[idx]={
item:itemsToModify[idx],
action:isSame?'\x73\x6b\x69\x70':'\x6d\x6f\x64\x69\x66\x79',
targetCard:matchedCard
};
}
}
for(let idx=0;idx<itemsToModify.length;idx++){
if(assignedPairs[idx]){
plan.push(assignedPairs[idx]);
}else if(unusedCards.length>0){
const nextCard=unusedCards.shift();
const isSame=!forceAllEdit&&isPostIdentical(itemsToModify[idx],nextCard);
plan.push({
item:itemsToModify[idx],
action:isSame?'\x73\x6b\x69\x70':'\x6d\x6f\x64\x69\x66\x79',
targetCard:nextCard
});
}
}
}else if(existingCount===1){
const card=unusedCards[0];
const cardDigits=normalizeTimeDigits(card.timeStr);
const sameTimeIdx=targetItems.findIndex(it=>normalizeTimeDigits(it.time)===cardDigits);
if(sameTimeIdx!==-1){
const sameItem=targetItems[sameTimeIdx];
const isSame=!forceAllEdit&&isPostIdentical(sameItem,card);
plan.push({
item:sameItem,
action:isSame?'\x73\x6b\x69\x70':'\x6d\x6f\x64\x69\x66\x79',
targetCard:card
});
unusedCards.splice(0,1);
for(let i=0;i<targetItems.length;i++){
if(i===sameTimeIdx)continue;
plan.push({item:targetItems[i],action:'\x72\x65\x67\x69\x73\x74\x65\x72',targetCard:null});
break;
}
}else{
console.log(`[${logTag}] ${group.golf}: \uae30\uc874 \uae00 1\uac1c(${card.timeStr}) \u2794 \uc0c8 \ud0c0\uc784(${targetItems[0].time})\uc73c\ub85c \uc218\uc815 \uc2e4\ud589${targetItems.length>=2?` + 2\ubc88\uc9f8 \uc0c8 \ud0c0\uc784(${targetItems[1].time}) \ucd94\uac00 \ub4f1\ub85d`:''}!`);
const isSame=!forceAllEdit&&isPostIdentical(targetItems[0],card);
plan.push({
item:targetItems[0],
action:isSame?'\x73\x6b\x69\x70':'\x6d\x6f\x64\x69\x66\x79',
targetCard:card
});
unusedCards.splice(0,1);
if(targetItems.length>=2){
plan.push({item:targetItems[1],action:'\x72\x65\x67\x69\x73\x74\x65\x72',targetCard:null});
}
}
}else{
console.log(`[${logTag}] ${group.golf}: \ud574\ub2f9 \ub0a0\uc9dc\uc5d0 \uae30\uc874 \uae00\uc774 0\uac1c\uc774\ubbc0\ub85c \uc0c8\ub85c ${Math.min(2,targetItems.length)}\uac74 \ucd94\uac00 \ub4f1\ub85d\uc744 \uc9c4\ud589\ud569\ub2c8\ub2e4.`);
for(let i=0;i<Math.min(2,targetItems.length);i++){
plan.push({item:targetItems[i],action:'\x72\x65\x67\x69\x73\x74\x65\x72',targetCard:null});
}
}
if(__gmApiN!=null&&__gmApiN>existingCount){
let __room=Math.max(0,2-__gmApiN);
for(let __i=0;__i<plan.length;__i++){
if(plan[__i].action!=='\x72\x65\x67\x69\x73\x74\x65\x72')continue;
if(__room>0){__room--;continue;}
const __it=plan[__i].item;
plan.splice(__i,1);__i--;
globalIndex++;
chrome.runtime.sendMessage({type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',golf:__it.golf,date:__it.date,time:__it.time||'',reason:`\uace8\ud504\ubaac\uc5d0 ${groupCategory} \uae00\uc774 \uc774\ubbf8 ${__gmApiN}\uac1c \uc788\ub294\ub370 \ud654\uba74\uc5d0\uc11c ${existingCount}\uac1c\ub9cc \ucc3e\uc74c (\uad6c\ubd84 \ud544\ud130 \ubb38\uc81c\ub85c \ubcf4\uc5ec \uc0c8\ub85c \ub4f1\ub85d\ud558\uc9c0 \uc54a\uc74c)`});
}
}
for(let pIdx=0;pIdx<plan.length;pIdx++){
if(shouldStopRegistration)break;
const step=plan[pIdx];
const{item,action,targetCard}=step;
globalIndex++;
chrome.runtime.sendMessage({
type:progressMsgType,
title:modeTitle,
isFullEdit:forceAllEdit,
current:globalIndex,
total:items.length,
golf:item.golf,
date:item.date,
time:item.time,
fee:item.fee
});
if(action==='\x73\x6b\x69\x70'){
console.log(`[${logTag}] \u26a1 [${pIdx+1}/${plan.length}] ${item.golf} (${item.time}, ${item.fee}\ub9cc): \uace8\ud504\ubaac \uae30\uc874 \ub4f1\ub85d\uae00\uacfc \uc2dc\uac04\u00b7\uae08\uc561\u00b7\uc778\uc6d0\u00b7\uce90\ub514\u00b7\uc870\uac74\uc774 100% \ub3d9\uc77c\ud558\uc5ec \uc2a4\ub9c8\ud2b8 \uac74\ub108\ub6f0\uae30(0\ucd08 \ud1b5\uacfc)!`);
successCount++;
if(targetCard&&targetCard.el)_replacedCardsSet.add(targetCard.el);
if(targetCard&&targetCard.postId)processedPostIds.add(targetCard.postId);
const newDigits=normalizeTimeDigits(item.time);
const newColon=formatColonTime(item.time);
groupUpdatedNewTimes.add(newDigits);
groupUpdatedNewTimes.add(newColon);
groupUpdatedNewTimes.add(item.time);
if(targetCard&&targetCard.timeStr){
const oldDigits=normalizeTimeDigits(targetCard.timeStr);
const oldColon=formatColonTime(targetCard.timeStr);
groupProcessedOldTimes.add(oldDigits);
groupProcessedOldTimes.add(oldColon);
groupProcessedOldTimes.add(targetCard.timeStr);
}
chrome.runtime.sendMessage({
type:itemSuccessMsgType,
regId:item.regId,
item:item,
newTime:item.time,
newFee:item.fee,
isSkipped:true
});
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${item.time}) \ub3d9\uc77c \ub0b4\uc6a9 \uc720\uc9c0 (0\ucd08 \ud1b5\uacfc)`,
current:globalIndex,
total:items.length
});
await _0x100c(80);
}else if(action==='\x72\x65\x67\x69\x73\x74\x65\x72'){
const itemTargetDate=item.date||group.date;
const itemTargetCategory=(item.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':((item.roomType==='\uc870\uc778')?'\uc870\uc778':groupCategory);
const itemTargetRegion=item.region||group.region;
if(isEditPage()||isDetailPage()||!_0x1042()||_0x1041()||_0x1040()){
await _0x106f(itemTargetCategory);
await _0x100c(250);
}
if(shouldStopRegistration)break;
await _0x105f(itemTargetCategory);
if(shouldStopRegistration)break;
if(itemTargetRegion&&itemTargetRegion!=='\uc804\uccb4'){
await _0x105a(itemTargetRegion);
}else{
await _0x105a('\uc804\uccb4');
}
if(shouldStopRegistration)break;
if(itemTargetDate&&!isTabMissingForDate){
await _0x1059(itemTargetDate);
}
if(shouldStopRegistration)break;
console.log(`[${logTag}] [${pIdx+1}/${plan.length}] ${item.golf} (${item.time}): [${itemTargetCategory}] \ucd94\uac00 \ub4f1\ub85d \uc2e4\ud589...`);
const regSuccess=await _0x1074(item,item.memo||customMemo,stepPreset,itemTargetCategory);
if(regSuccess){
successCount++;
const newDigits=normalizeTimeDigits(item.time);
const newColon=formatColonTime(item.time);
groupUpdatedNewTimes.add(newDigits);
groupUpdatedNewTimes.add(newColon);
groupUpdatedNewTimes.add(item.time);
console.log(`[${globalIndex}/${items.length}] ${item.golf} (${item.time}) \ucd94\uac00 \ub4f1\ub85d \uc131\uacf5 (\ub204\uc801 \uc131\uacf5: ${successCount}\uac74)`);
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${item.time}) \ucd94\uac00 \ub4f1\ub85d \uc644\ub8cc`,
current:globalIndex,
total:items.length
});
chrome.runtime.sendMessage({
type:itemSuccessMsgType,
regId:item.regId,
item:item,
kind:'\x72\x65\x67\x69\x73\x74\x65\x72',
newTime:item.time,
newFee:item.fee
});
}else{
const regFailReason=window.__t82LastSubmitFail||'\ucd94\uac00 \ub4f1\ub85d \ubbf8\uc644\ub8cc \ub610\ub294 \uc81c\ud55c';
console.warn(`[${logTag}] ${item.golf} (${item.time}) \ucd94\uac00 \ub4f1\ub85d \uc2e4\ud328: ${regFailReason}`);
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${item.time}) \ub4f1\ub85d \uc2e4\ud328: ${regFailReason.slice(0,40)}`,
current:globalIndex,
total:items.length
});
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:item.golf,
date:item.date,
time:item.time,
failed:true,
reason:`\ub4f1\ub85d \uc2e4\ud328: ${regFailReason}`
});
}
if(globalIndex<items.length){
console.log(`[${logTag}] \ucd94\uac00 \ub4f1\ub85d \ud6c4 \ub2e4\uc74c \ucc98\ub9ac\ub97c \uc704\ud574 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ud654\uba74\uc73c\ub85c \ubcf5\uadc0...`);
await _0x1045(itemTargetCategory);
if(pIdx<plan.length-1){
await _0x105f(itemTargetCategory);
await _0x105a(itemTargetRegion&&itemTargetRegion!=='\uc804\uccb4'?itemTargetRegion:'\uc804\uccb4');
if(itemTargetDate)await _0x1059(itemTargetDate);
}
await _0x100c(300);
}
}else if(action==='\x6d\x6f\x64\x69\x66\x79'){
if(shouldStopRegistration||window.shouldStopRegistration)break;
const itemTargetDate=item.date||group.date;
const itemTargetCategory=(group.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':'\uc870\uc778';
const itemTargetRegion=item.region||group.region;
console.log(`[${logTag}] [${pIdx+1}/${plan.length}] ${item.golf}: \uae30\uc874 \uae00(${targetCard?.timeStr||''}) \u2794 \uc0c8 \ud0c0\uc784(${item.time}, ${item.fee}\ub9cc, ${item.sizenum||''}) \uc218\uc815 \uc900\ube44 (\ubaa9\ud45c \ub0a0\uc9dc: ${itemTargetDate}, \uce74\ud14c\uace0\ub9ac: [${itemTargetCategory}])...`);
if(isEditPage()||isDetailPage()||!_0x1042()||_0x1041()||_0x1040()){
await _0x106f(itemTargetCategory);
await _0x100c(250);
}
if(shouldStopRegistration||window.shouldStopRegistration)break;
await _0x105f(itemTargetCategory);
if(shouldStopRegistration||window.shouldStopRegistration)break;
if(itemTargetRegion&&itemTargetRegion!=='\uc804\uccb4'){
await _0x105a(itemTargetRegion);
}else{
await _0x105a('\uc804\uccb4');
}
if(shouldStopRegistration||window.shouldStopRegistration)break;
if(itemTargetDate){
await _0x1059(itemTargetDate);
}
if(shouldStopRegistration||window.shouldStopRegistration)break;
window.scrollTo(0,0);
let liveCardObj=null;
const targetDigits=normalizeTimeDigits(targetCard?.timeStr);
const targetFeeMan=targetCard?.feeManVal;
const targetRegStamp=targetCard?.regStamp||'';
const compareReverseScreenOrder=(a,b)=>{
if(typeof a.domOrderIdx==='\x6e\x75\x6d\x62\x65\x72'&&typeof b.domOrderIdx==='\x6e\x75\x6d\x62\x65\x72'&&a.domOrderIdx!==b.domOrderIdx){
return b.domOrderIdx-a.domOrderIdx;
}
if(Math.abs(b.topY-a.topY)>25)return b.topY-a.topY;
return(b.leftX||0)-(a.leftX||0);
};
for(let retry=0;retry<12;retry++){
let liveCards=_0x1073(group.golf,group.rawGolf,itemTargetCategory,itemTargetDate);
const eligibleCards=liveCards.filter(c=>{
if(c.postId&&processedPostIds.has(c.postId))return false;
if(c.el&&_replacedCardsSet.has(c.el))return false;
if(groupModifiedRecords.length>0){
if(liveCards.length>=2&&c.domOrderIdx<groupModifiedRecords.length){
return false;
}
const matchesModifiedRecord=groupModifiedRecords.some(rec=>{
const timeSame=(c.timeDigits&&rec.newTimeDigits&&c.timeDigits===rec.newTimeDigits);
const feeSame=(c.feeManVal!==null&&rec.newFeeManVal!==null&&Math.abs(c.feeManVal-rec.newFeeManVal)<0.05);
if(timeSame&&feeSame){
if(liveCards.length>=2&&c.domOrderIdx>=groupModifiedRecords.length){
return false;
}
return true;
}
if(timeSame&&targetDigits!==rec.newTimeDigits){
if(liveCards.length>=2&&c.domOrderIdx>=groupModifiedRecords.length){
return false;
}
return true;
}
return false;
});
if(matchesModifiedRecord)return false;
}
return true;
});
if(targetRegStamp){
const stampMatched=eligibleCards.filter(c=>c.regStamp&&c.regStamp===targetRegStamp);
if(stampMatched.length===1){
liveCardObj=stampMatched[0];
}else if(stampMatched.length>1){
stampMatched.sort(groupModifiedRecords.length>0?compareReverseScreenOrder:(a,b)=>a.domOrderIdx-b.domOrderIdx);
liveCardObj=stampMatched[0];
}
}
if(!liveCardObj&&targetDigits){
const timeMatchedCards=eligibleCards.filter(c=>c.timeDigits===targetDigits);
if(timeMatchedCards.length===1){
liveCardObj=timeMatchedCards[0];
}else if(timeMatchedCards.length>1){
timeMatchedCards.sort((a,b)=>{
if(groupModifiedRecords.length>0){
return compareReverseScreenOrder(a,b);
}
if(targetFeeMan!==null){
const diffA=a.feeManVal!==null?Math.abs(a.feeManVal-targetFeeMan):999;
const diffB=b.feeManVal!==null?Math.abs(b.feeManVal-targetFeeMan):999;
if(Math.abs(diffA-diffB)>0.05)return diffA-diffB;
}
return(a.domOrderIdx||0)-(b.domOrderIdx||0);
});
liveCardObj=timeMatchedCards[0];
}
}
if(!liveCardObj&&targetCard&&targetCard.postId){
liveCardObj=eligibleCards.find(c=>c.postId===targetCard.postId);
}
if(!liveCardObj&&eligibleCards.length>0){
if(groupModifiedRecords.length>0){
const sortedByBottom=[...eligibleCards].sort(compareReverseScreenOrder);
liveCardObj=sortedByBottom[0];
}else{
liveCardObj=eligibleCards[0];
}
}
if(!liveCardObj&&groupModifiedRecords.length>0&&liveCards.length>=2){
const sortedAllByBottom=[...liveCards].sort(compareReverseScreenOrder);
const bottomMost=sortedAllByBottom.find(c=>(!c.postId||!processedPostIds.has(c.postId))&&!_replacedCardsSet.has(c.el));
if(bottomMost){
liveCardObj=bottomMost;
}
}
if(liveCardObj){
liveCardObj.el.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
await _0x100c(150);
break;
}
window.scrollBy(0,450);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
if(el.scrollHeight>el.clientHeight)el.scrollTop+=450;
});
await _0x100c(220);
}
if(!liveCardObj){
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
await _0x100c(250);
const lastTryCards=_0x1073(group.golf,group.rawGolf,groupCategory,group.date);
const unhandled=lastTryCards.filter(c=>(!c.postId||!processedPostIds.has(c.postId))&&(!c.el||!_replacedCardsSet.has(c.el)));
if(unhandled.length>0){
liveCardObj=unhandled[0];
liveCardObj.el.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
await _0x100c(150);
}else if(targetDigits){
const timeMatch=lastTryCards.find(c=>c.timeDigits===targetDigits&&(!c.postId||!processedPostIds.has(c.postId)));
if(timeMatch){
liveCardObj=timeMatch;
liveCardObj.el.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',inline:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
await _0x100c(150);
}
}
}
if(!liveCardObj){
console.warn(`[${logTag}] \uc218\uc815 \ub300\uc0c1 \uce74\ub4dc(${targetCard?.timeStr||''})\ub97c \ud654\uba74\uc5d0\uc11c \ucc3e\uc9c0 \ubabb\ud568 -> \ud1b5\uacfc`);
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${item.time}) \uce74\ub4dc \ubbf8\ubc1c\uacac\uc73c\ub85c \uac74\ub108\ub700`,
current:globalIndex,
total:items.length
});
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:item.golf,
date:item.date,
time:item.time,
reason:`\uace8\ud504\ubaac \ud654\uba74\uc5d0\uc11c \uc218\uc815 \ub300\uc0c1 \uce74\ub4dc(${targetCard?.timeStr||''}) \ubbf8\ubc1c\uacac\uc73c\ub85c \uac74\ub108\ub700`
});
continue;
}
let targetCardEl=liveCardObj.el;
let originalPostTime=liveCardObj.timeStr;
if(shouldStopRegistration||window.shouldStopRegistration)break;
let inDetail=await clickPostCardReliably(targetCardEl);
if(shouldStopRegistration||window.shouldStopRegistration)break;
if(!inDetail){
console.warn(`[${logTag}] ${item.golf} (${originalPostTime}) \uce74\ub4dc \ud074\ub9ad \ud6c4 \uc0c1\uc138 \uc9c4\uc785 \uc2e4\ud328 -> \ubaa9\ub85d \ubcf5\uadc0`);
await _0x106f(groupCategory);
continue;
}
const detailBodyTxt=(document.body.innerText||'').toLowerCase();
const normDetail=_0x1060(detailBodyTxt);
const normTarget1=_0x1060(group.golf);
const normTarget2=_0x1060(group.rawGolf);
if(_0x1063(normDetail,normTarget1,normTarget2)===0){
console.error(`[${logTag}] \u274c \uc0c1\uc138 \ud398\uc774\uc9c0 \uad6c\uc7a5 \ubd88\uc77c\uce58 \uac10\uc9c0! \ubaa9\ud45c \uad6c\uc7a5(${group.golf})\uc774 \uc544\ub2cc \ud0c0 \uad6c\uc7a5 \uc0c1\uc138 \ud398\uc774\uc9c0\uc774\ubbc0\ub85c \uc218\uc815\uc744 \uc989\uc2dc \ucde8\uc18c\ud558\uace0 \ubcf5\uadc0\ud569\ub2c8\ub2e4.`);
_replacedCardsSet.add(targetCardEl);
await _0x106f(itemTargetCategory);
await _0x105f(itemTargetCategory);
await _0x105a(itemTargetRegion&&itemTargetRegion!=='\uc804\uccb4'?itemTargetRegion:'\uc804\uccb4');
if(itemTargetDate)await _0x1059(itemTargetDate);
await _0x100c(300);
continue;
}
let curUrl=window.location.href;
let curUrlMatch=curUrl.match(/\/(?:join|transfer)\/(?:detail|edit|view|item)\/(\d+)/)||curUrl.match(/\/(?:detail|item)\/(\d+)/)||curUrl.match(/[?&]id=(\d+)/);
let detectedPostId=curUrlMatch?curUrlMatch[1]:(liveCardObj.postId||'');
if((detectedPostId&&processedPostIds.has(detectedPostId))||
((/\/(?:detail|item)\/\d+|[?&]id=\d+/.test(curUrl))&&processedDetailUrls.has(curUrl))){
console.warn(`[${logTag}] \u26a0\ufe0f \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uacb0\uacfc \uc774\ubbf8 \uc218\uc815 \uc644\ub8cc\ud55c \uae00(ID: ${detectedPostId||curUrl})\uc774 \uac10\uc9c0\ub418\uc5c8\uc2b5\ub2c8\ub2e4! \ubc14\uafbc \uae00\uc744 \ub610 \ubc14\uafb8\uc9c0 \uc54a\ub3c4\ub85d \uc989\uc2dc \ubaa9\ub85d\uc73c\ub85c \ub3cc\uc544\uac00 \uc544\ub798\ucabd \ubbf8\uc218\uc815 \uae00\uc744 \uc120\ud0dd\ud569\ub2c8\ub2e4.`);
_replacedCardsSet.add(targetCardEl);
await _0x106f(itemTargetCategory);
await _0x105f(itemTargetCategory);
await _0x105a(itemTargetRegion&&itemTargetRegion!=='\uc804\uccb4'?itemTargetRegion:'\uc804\uccb4');
if(itemTargetDate)await _0x1059(itemTargetDate);
await _0x100c(350);
const retryCards=_0x1073(group.golf,group.rawGolf,itemTargetCategory,itemTargetDate);
const sortedBottomCards=[...retryCards]
.filter(c=>c.el!==targetCardEl&&!_replacedCardsSet.has(c.el)&&(!c.postId||!processedPostIds.has(c.postId)))
.sort(compareReverseScreenOrder);
if(sortedBottomCards.length===0){
console.warn(`[${logTag}] ${item.golf}: \ub300\uccb4\ud560 \ubbf8\uc218\uc815 \uce74\ub4dc\ub97c \ucc3e\uc9c0 \ubabb\ud574 \uc911\ubcf5 \uc218\uc815\uc744 \ubc29\uc9c0\ud558\uace0 \uac74\ub108\ub701\ub2c8\ub2e4.`);
continue;
}
liveCardObj=sortedBottomCards[0];
targetCardEl=liveCardObj.el;
originalPostTime=liveCardObj.timeStr;
console.log(`[${logTag}] \ud83d\udd04 \ud654\uba74 \ud558\ub2e8\uc758 \ubbf8\uc218\uc815 \uce74\ub4dc(${originalPostTime})\ub85c \uc7ac\uc120\ud0dd\ud558\uc5ec \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785...`);
inDetail=await clickPostCardReliably(targetCardEl);
if(!inDetail){
await _0x106f(groupCategory);
continue;
}
curUrl=window.location.href;
curUrlMatch=curUrl.match(/\/(?:join|transfer)\/(?:detail|edit|view|item)\/(\d+)/)||curUrl.match(/\/(?:detail|item)\/(\d+)/)||curUrl.match(/[?&]id=(\d+)/);
detectedPostId=curUrlMatch?curUrlMatch[1]:(liveCardObj.postId||'');
if((detectedPostId&&processedPostIds.has(detectedPostId))||
((/\/(?:detail|item)\/\d+|[?&]id=\d+/.test(curUrl))&&processedDetailUrls.has(curUrl))){
console.warn(`[${logTag}] \u26a0\ufe0f \uc7ac\uc120\ud0dd\ud55c \uce74\ub4dc \uc5ed\uc2dc \uc774\ubbf8 \uc218\uc815\ub41c \uae00(ID: ${detectedPostId})\uc774\ubbc0\ub85c \uc911\ubcf5 \uc218\uc815 \ubc29\uc9c0\ub97c \uc704\ud574 \uac74\ub108\ub701\ub2c8\ub2e4.`);
await _0x106f(groupCategory);
continue;
}
}
if(shouldStopRegistration||window.shouldStopRegistration)break;
let applicantCount=0;
try{
const cardTxt=String((liveCardObj&&liveCardObj.rawTxt)||(targetCardEl&&(targetCardEl.innerText||targetCardEl.textContent))||'');
const apM=cardTxt.match(/(?:조인|양도)\s*(\d+)\s*건/);
applicantCount=apM?parseInt(apM[1],10):0;
}catch(e){}
if(forceAllEdit&&applicantCount>0){
console.log(`[${logTag}] \ud83d\udd01 ${item.golf} (${originalPostTime}): \uc2e0\uccad ${applicantCount}\uac74 \uc788\ub294 \uae00 -> \uc218\uc815 \ub300\uc2e0 \uc0ad\uc81c \ud6c4 \uc0c8\ub85c \ub4f1\ub85d`);
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${originalPostTime}) \uc2e0\uccad ${applicantCount}\uac74 \uae00 \uc0ad\uc81c \ud6c4 \uc7ac\ub4f1\ub85d \uc911...`,
current:globalIndex,
total:items.length
});
window.__t82LastSubmitFail='';
const delOk=await _0x107c(logTag);
if(shouldStopRegistration||window.shouldStopRegistration)break;
if(!delOk){
const why=window.__t82LastSubmitFail||'\uc0ad\uc81c \uc2e4\ud328';
console.warn(`[${logTag}] \u274c \uae30\uc874 \uae00 \uc0ad\uc81c \uc2e4\ud328 (${why}) -> \uc0c8 \ub4f1\ub85d\ud558\uc9c0 \uc54a\uace0 \uac74\ub108\ub700`);
if(detectedPostId)processedPostIds.add(detectedPostId);
chrome.runtime.sendMessage({type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',golf:item.golf,date:item.date,time:item.time,failed:true,
reason:`\uc2e0\uccad ${applicantCount}\uac74 \uc788\ub294 \uae00 \uc0ad\uc81c \uc2e4\ud328: ${why} (\uc0c8\ub85c \ub4f1\ub85d\ud558\uc9c0 \uc54a\uc74c)`});
await _0x106f(itemTargetCategory);
await _0x100c(350);
continue;
}
if(detectedPostId)processedPostIds.add(detectedPostId);
_replacedCardsSet.add(targetCardEl);
if(originalPostTime){
groupProcessedOldTimes.add(normalizeTimeDigits(originalPostTime));
groupProcessedOldTimes.add(formatColonTime(originalPostTime));
groupProcessedOldTimes.add(originalPostTime);
}
await _0x106f(itemTargetCategory);
await _0x105f(itemTargetCategory);
await _0x105a(itemTargetRegion&&itemTargetRegion!=='\uc804\uccb4'?itemTargetRegion:'\uc804\uccb4');
if(itemTargetDate)await _0x1059(itemTargetDate);
if(shouldStopRegistration||window.shouldStopRegistration)break;
window.__t82LastSubmitFail='';
const regOk=await _0x1074(item,item.memo||customMemo,stepPreset,itemTargetCategory);
if(regOk){
successCount++;
groupUpdatedNewTimes.add(normalizeTimeDigits(item.time));
groupUpdatedNewTimes.add(formatColonTime(item.time));
groupUpdatedNewTimes.add(item.time);
_0x100e({title:modeTitle,desc:`[${globalIndex}/${items.length}] ${item.golf} (${originalPostTime} -> ${item.time}) \uc0ad\uc81c \ud6c4 \uc7ac\ub4f1\ub85d \uc644\ub8cc`,current:globalIndex,total:items.length});
chrome.runtime.sendMessage({type:itemSuccessMsgType,regId:item.regId,item:item,kind:'\x72\x65\x67\x69\x73\x74\x65\x72',
note:`\uc2e0\uccad ${applicantCount}\uac74 \uc788\ub358 \uae00(${originalPostTime||'\uae30\uc874'})\uc744 \uc0ad\uc81c\ud558\uace0 \uc0c8\ub85c \ub4f1\ub85d\ud568 (\uc2e0\uccad \ub0b4\uc5ed\uc740 \uc5c6\uc5b4\uc9d0)`,
newTime:item.time,newFee:item.fee});
}else{
const why=window.__t82LastSubmitFail||'\uc0c8 \ub4f1\ub85d \uc2e4\ud328';
console.warn(`[${logTag}] \u274c \uae30\uc874 \uae00\uc740 \uc0ad\uc81c\ub410\uc9c0\ub9cc \uc0c8 \ub4f1\ub85d \uc2e4\ud328: ${why}`);
chrome.runtime.sendMessage({type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',golf:item.golf,date:item.date,time:item.time,failed:true,
reason:`\uae30\uc874 \uae00(${originalPostTime||''}, \uc2e0\uccad ${applicantCount}\uac74)\uc740 \uc0ad\uc81c\ub410\uc9c0\ub9cc \uc0c8 \ub4f1\ub85d \uc2e4\ud328: ${why} \u2014 \uc9c1\uc811 \ub4f1\ub85d \ud544\uc694`});
}
if(globalIndex<items.length){
await _0x1045(itemTargetCategory);
await _0x100c(300);
}
continue;
}
const openedEdit=await openMenuAndClickEdit();
if(shouldStopRegistration||window.shouldStopRegistration)break;
if(!openedEdit){
console.warn(`[${logTag}] \uc218\uc815 \uba54\ub274 \uc9c4\uc785 \uc2e4\ud328 -> \ubaa9\ub85d \ubcf5\uadc0`);
await _0x106f(groupCategory);
continue;
}
await _0x100c(_0x1010('\x6e\x6f\x72\x6d\x61\x6c',stepPreset));
if(shouldStopRegistration||window.shouldStopRegistration)break;
const editSuccess=await _0x1072(item);
if(shouldStopRegistration||window.shouldStopRegistration)break;
if(editSuccess){
successCount++;
_replacedCardsSet.add(targetCardEl);
if(detectedPostId){
processedPostIds.add(detectedPostId);
}
if(/\/(?:detail|item)\/\d+|[?&]id=\d+/.test(curUrl)){
processedDetailUrls.add(curUrl);
}
const newDigits=normalizeTimeDigits(item.time);
const newColon=formatColonTime(item.time);
groupUpdatedNewTimes.add(newDigits);
groupUpdatedNewTimes.add(newColon);
groupUpdatedNewTimes.add(item.time);
groupModifiedRecords.push({
postId:detectedPostId,
detailUrl:curUrl,
oldTimeDigits:normalizeTimeDigits(originalPostTime),
newTimeDigits:newDigits,
newFeeManVal:parseFeeMan(item.fee)
});
if(originalPostTime){
const oldDigits=normalizeTimeDigits(originalPostTime);
const oldColon=formatColonTime(originalPostTime);
groupProcessedOldTimes.add(oldDigits);
groupProcessedOldTimes.add(oldColon);
groupProcessedOldTimes.add(originalPostTime);
}
console.log(`[${globalIndex}/${items.length}] ${item.golf} (${originalPostTime} -> ${item.time}, ${item.fee}\ub9cc) ${logTag} \uc644\ub8cc (\ub204\uc801 \uc131\uacf5: ${successCount}\uac74)`);
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${originalPostTime||item.time} -> ${item.time}) ${logTag} \uc644\ub8cc`,
current:globalIndex,
total:items.length
});
let applicantNote='';
try{
const cardTxt=String((liveCardObj&&liveCardObj.rawTxt)||(targetCardEl&&(targetCardEl.innerText||targetCardEl.textContent))||'');
const apM=cardTxt.match(/(?:조인|양도)\s*(\d+)\s*건/);
const apN=apM?parseInt(apM[1],10):0;
if(apN>0)applicantNote=`\uc2e0\uccad ${apN}\uac74 \uc788\ub294 \uae00 \u00b7 \uc800\uc7a5\uc740 \ub410\uc9c0\ub9cc \ubaa9\ub85d \uc704\ub85c \ub04c\uc5b4\uc62c\ub824\uc9c0\uc9c0 \uc54a\uc74c`;
}catch(e){}
if(applicantNote)console.log(`[${logTag}] \u2139\ufe0f ${item.golf} (${item.time}): ${applicantNote}`);
chrome.runtime.sendMessage({
type:itemSuccessMsgType,
regId:item.regId,
item:item,
note:applicantNote,
newTime:item.time,
newFee:item.fee
});
}else{
const failReason=window.__t82LastSubmitFail||'\uc218\uc815 \ud3fc \uc81c\ucd9c \uc2e4\ud328';
console.warn(`[${logTag}] \uc218\uc815 \uc2e4\ud328 (${failReason}) -> \ubaa9\ub85d \ubcf5\uadc0`);
if(detectedPostId)processedPostIds.add(detectedPostId);
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${item.time}) \uc218\uc815 \uc2e4\ud328: ${failReason.slice(0,40)}`,
current:globalIndex,
total:items.length
});
chrome.runtime.sendMessage({
type:'\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x5f\x53\x4b\x49\x50\x50\x45\x44',
golf:item.golf,
date:item.date,
time:item.time,
failed:true,
reason:`\uc218\uc815 \uc2e4\ud328: ${failReason}`
});
}
if(!_0x1042()||_0x1041()||_0x1040()){
await _0x106f(groupCategory);
await _0x100c(350);
}
}
if(shouldStopRegistration)break;
if(globalIndex<items.length){
const cooldownMs=(action==='\x73\x6b\x69\x70')?50:_0x1012(delayPreset||'\x73\x61\x66\x65');
await _0x100c(cooldownMs);
if(shouldStopRegistration)break;
}
}
}
isRegistrationRunning=false;
isPostReplacementRunning=false;
_priceUpdateRunning=false;
try{chrome.storage.local.set({isRegistrationRunning:false});}catch(e){}
if(shouldStopRegistration){
chrome.runtime.sendMessage({type:stoppedMsgType,total:items.length,successCount:successCount});
}else{
chrome.runtime.sendMessage({type:completedMsgType,total:items.length,successCount:successCount});
}
}
var isDateResetRunning=false;
var isSelectedResetRunning=false;
function _0x1077(rawTxt){
if(!rawTxt)return'';
const cleanTxt=rawTxt.replace(/(?:등록|수정|작성)[.,\s]*\s*\d{1,2}[./\-]\d{1,2}(?:\([월화수목금토일]\))?(?:\s*\d{1,2}:\d{2})?/gi,'');
const dateAttachedTime=cleanTxt.match(/(?:\d{1,2}[./\-]\d{1,2}|\([월화수목금토일]\))\s*(\d{1,2}:\d{2})/);
if(dateAttachedTime){
const parts=dateAttachedTime[1].split('\x3a');
return`${parts[0].padStart(2,'\x30')}:${parts[1]}`;
}
const allTimes=Array.from(cleanTxt.matchAll(/(\d{1,2}):(\d{2})/g));
const teeTimeCandidates=allTimes.filter(m=>{
const idx=m.index;
const surrounding=cleanTxt.substring(Math.max(0,idx-20),Math.min(cleanTxt.length,idx+25));
return!/수정|등록|작성|접수|202\d/.test(surrounding);
});
if(teeTimeCandidates.length>0){
return`${teeTimeCandidates[0][1].padStart(2,'\x30')}:${teeTimeCandidates[0][2]}`;
}
if(allTimes.length>0){
const last=allTimes[allTimes.length-1];
return`${last[1].padStart(2,'\x30')}:${last[2]}`;
}
return'';
}
function _0x1078(filterType='\uc804\uccb4'){
const leafCandidates=_0x1064();
const list=[];
for(const el of leafCandidates){
const rawTxt=(el.innerText||el.textContent||'').trim();
if(!/\d{1,2}:\d{2}/.test(rawTxt)||!/원/.test(rawTxt))continue;
const postType=_0x1062(el,rawTxt);
if(filterType==='\uc591\ub3c4'&&postType==='\uc870\uc778')continue;
if(filterType==='\uc870\uc778'&&postType==='\uc591\ub3c4')continue;
const courseName=_0x1066(el)||'\uad6c\uc7a5';
const normCourse=_0x1060(courseName)||courseName;
const teeTime=_0x1077(rawTxt);
const feeMatch=rawTxt.match(/([0-9.,]+)\s*(?:만|만원|원)/);
const feeStr=feeMatch?feeMatch[0].replace(/\s+/g,''):'';
let cardPostId='';
const linkEl=el.querySelector('\x61[\x68\x72\x65\x66*="\x2f\x64\x65\x74\x61\x69\x6c\x2f"], [\x64\x61\x74\x61-\x69\x64], [\x69\x64*="\x70\x6f\x73\x74"]')||el.closest('\x61[\x68\x72\x65\x66*="\x2f\x64\x65\x74\x61\x69\x6c\x2f"]');
if(linkEl){
const href=linkEl.getAttribute('\x68\x72\x65\x66')||linkEl.dataset.id||linkEl.id||'';
const pIdM=href.match(/\/(?:detail|item)\/(\d+)/)||href.match(/(\d{4,})/);
if(pIdM)cardPostId=pIdM[1];
}
const clickableEl=el.closest('\x2e\x71-\x63\x61\x72\x64, [\x63\x6c\x61\x73\x73*="\x71-\x63\x61\x72\x64"], \x2e\x71-\x69\x74\x65\x6d')||el;
const sig=`${postType||'\uc804\uccb4'}|${normCourse}|${teeTime}|${feeStr}`;
const peopleM=rawTxt.match(/(\d+)\s*명/);
const peopleNum=peopleM?peopleM[1]:'';
list.push({
el:clickableEl,
courseName:courseName,
teeTime:teeTime,
feeStr:feeStr,
peopleNum:peopleNum,
options:__t82CardOptions(rawTxt),
postType:postType,
postId:cardPostId,
sig:sig
});
}
return list;
}
async function _0x1079(stepPreset='\x68\x75\x6d\x61\x6e',cardInfo=null){
console.log(`[\uc804\uccb4\ub9ac\uc14b] \uc218\uc815 \ud3fc \uc9c4\uc785 \uc644\ub8cc -> \ub0b4\uc6a9 \ubcc0\uacbd \uc5c6\uc774 \uae30\uc874 \ub370\uc774\ud130 \ub85c\ub4dc \ud655\uc778 \ud6c4 '\uc218\uc815\ud558\uae30' \uc81c\ucd9c \uc9c4\ud589...`);
const currentUrlKey=window.location.href;
if(_submittedUrls&&_submittedUrls.has(currentUrlKey)){
console.warn(`[\uc804\uccb4\ub9ac\uc14b] \ud604\uc7ac \ud398\uc774\uc9c0(${currentUrlKey})\ub294 \uc774\ubbf8 \uc81c\ucd9c \uc644\ub8cc\ub41c \uae00\uc785\ub2c8\ub2e4. (\uc911\ubcf5 \uc218\uc815 \ubc29\uc9c0) -> \ubcf5\uadc0`);
await _0x106e();
await _0x100c(400);
return false;
}
resetEditSubmitLock();
for(let attempt=0;attempt<15;attempt++){
if(shouldStopRegistration)return false;
const populatedInputs=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74'))
.filter(el=>el.offsetHeight>0&&(el.value||'').trim().length>0);
if(populatedInputs.length>=2)break;
await _0x100c(150);
}
const subFeeInput=Array.from(document.querySelectorAll('\x69\x6e\x70\x75\x74'))
.find(el=>el.offsetHeight>0&&/^0+\.\d+$/.test((el.value||'').trim()));
if(subFeeInput)await _0x1014(subFeeInput,_0x102c(subFeeInput.value));
await _0x100c(_0x1010('\x62\x65\x66\x6f\x72\x65\x5f\x73\x75\x62\x6d\x69\x74',stepPreset));
if(shouldStopRegistration)return false;
const liveSubmitBtn=findEditSubmitButton();
if(!liveSubmitBtn){
console.error("[\uc804\uccb4\ub9ac\uc14b] \ud558\ub2e8 '\uc218\uc815\ud558\uae30' \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud568");
return false;
}
await _0x106b(liveSubmitBtn,{
golf:cardInfo?.courseName||'',
date:cardInfo?.date||'',
time:cardInfo?.teeTime||'',
fee:cardInfo?.feeStr||'\x72\x65\x73\x65\x74'
});
await _0x100c(500);
await _0x103b(25);
await _0x100c(400);
if(isEditPage()||isDetailPage()){
await _0x106e();
await _0x100c(500);
}
console.log(`[\uc804\uccb4\ub9ac\uc14b] '${cardInfo?.courseName||''} (${cardInfo?.teeTime||''})' \ub0b4\uc6a9 \ubcc0\uacbd \uc5c6\uc774 \uc218\uc815(\ub9ac\uc14b) \uc644\ub8cc!`);
return true;
}
async function _0x107a(targetDateInput,filterType='\uc804\uccb4',delayPreset='\x73\x61\x66\x65',stepPreset='\x68\x75\x6d\x61\x6e',targetDatesArray=null,limitOpts=null){
const __lim={maxTotal:+(limitOpts&&limitOpts.maxTotal)||0,maxPerDate:+(limitOpts&&limitOpts.maxPerDate)||0};
const __perList=(limitOpts&&Array.isArray(limitOpts.perDateList))?limitOpts.perDateList.map(n=>Math.max(0,+n||0)):null;
let __carry=0;
if(isRegistrationRunning)return;
isRegistrationRunning=true;
isDateResetRunning=true;
shouldStopRegistration=false;
_submitLocked=false;
_submittedUrls=new Set();
_submittedItems=new Set();
resetEditSubmitLock();
const effectiveFilter=(filterType==='\uc870\uc778'||filterType==='\uc591\ub3c4')?filterType:'\uc804\uccb4';
const datesList=(Array.isArray(targetDatesArray)&&targetDatesArray.length>0)
?targetDatesArray.filter(Boolean)
:[targetDateInput].filter(Boolean);
const rangeLabel=datesList.length>1
?`${datesList[0]} ~ ${datesList[datesList.length-1]}`
:(datesList[0]||targetDateInput||'');
try{
chrome.storage.local.set({isRegistrationRunning:true});
}catch(e){}
console.log(`\ud83d\ude80 [\uace8\ud504\ubaac \ub0a0\uc9dc\ubcc4(\uae30\uac04\ubcc4) \uc804\uccb4\ub9ac\uc14b \uc2dc\uc791] \ub300\uc0c1 \ub0a0\uc9dc \ubaa9\ub85d: [${datesList.join(', ')}] (\ucd1d ${datesList.length}\uc77c), \uad6c\ubd84: [${effectiveFilter}]`);
const processedPostIds=new Set();
let totalSuccessCount=0;
let totalDiscoveredAllDates=0;
const __rsDiag={noTab:[],empty:0,fail:0};
const scrollToBottomAndCollectAllCards=async()=>{
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
await _0x100c(200);
const allCardsOrdered=[];
const seenEls=new Set();
for(let scroll=0;scroll<20;scroll++){
if(shouldStopRegistration)break;
const visibleCards=_0x1078(effectiveFilter);
visibleCards.sort((a,b)=>{
const rA=a.el.getBoundingClientRect();
const rB=b.el.getBoundingClientRect();
if(Math.abs(rA.top-rB.top)>15)return rA.top-rB.top;
return rA.left-rB.left;
});
for(const c of visibleCards){
if(!seenEls.has(c.el)){
seenEls.add(c.el);
allCardsOrdered.push(c);
}
}
const prevScrollY=window.scrollY;
window.scrollBy(0,500);
let scrolledContainer=false;
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
if(el.scrollHeight>el.clientHeight){
const before=el.scrollTop;
el.scrollTop+=500;
if(el.scrollTop!==before)scrolledContainer=true;
}
});
await _0x100c(220);
if(window.scrollY===prevScrollY&&!scrolledContainer&&scroll>=1){
break;
}
}
return allCardsOrdered;
};
await _0x1044(effectiveFilter,'\ub9ac\uc14b');
if(shouldStopRegistration){
isRegistrationRunning=false;
isDateResetRunning=false;
chrome.runtime.sendMessage({type:'\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44',targetDate:rangeLabel,successCount:totalSuccessCount});
return;
}
await _0x105f(effectiveFilter);
if(shouldStopRegistration){
isRegistrationRunning=false;
isDateResetRunning=false;
chrome.runtime.sendMessage({type:'\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44',targetDate:rangeLabel,successCount:totalSuccessCount});
return;
}
for(let dIdx=0;dIdx<datesList.length;dIdx++){
if(shouldStopRegistration)break;
if(__lim.maxTotal>0&&totalSuccessCount>=__lim.maxTotal){console.log(`[\uc804\uccb4\ub9ac\uc14b] \uc774\ubc88 \ub9ac\uc14b \uac1c\uc218(${__lim.maxTotal}\uac1c)\ub97c \ub2e4 \ucc44\uc6cc \uba48\ucda4`);break;}
const targetDate=datesList[dIdx];
const __cap=__perList?(__perList[dIdx]||0)+__carry:__lim.maxPerDate;
if(__perList&&__cap<=0){console.log(`[\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \uc774\ubc88 \ud68c\ucc28 \ubaab 0\uac1c \u2192 \uac74\ub108\ub700`);continue;}
const targetMonth=_0x1047(targetDate);
const targetDay=_0x1046(targetDate);
console.log(`\n\ud83d\udcc5 [\uc804\uccb4\ub9ac\uc14b \ub0a0\uc9dc ${dIdx+1}/${datesList.length}] [${targetDate}] (${targetMonth?targetMonth+'\uc6d4 ':''}${targetDay}\uc77c) \ub9ac\uc14b \uc2dc\uc791...`);
if(!_0x1042()||_0x1041()||_0x1040()||isEditPage()||isDetailPage()){
await _0x106f(effectiveFilter);
await _0x100c(350);
}
if(shouldStopRegistration)break;
await _0x105f(effectiveFilter);
await _0x105a('\uc804\uccb4');
await _0x100c(250);
const dateClicked=await _0x1058(targetDate);
await _0x100c(350);
const activeDayNow=_0x1054();
const activeMonthNow=_0x1049();
const urlDateNow=_0x1055();
const urlMonthNow=urlDateNow?_0x1047(urlDateNow):'';
const urlDayNow=urlDateNow?_0x1046(urlDateNow):'';
const isMonthMatch=Boolean(!targetMonth||(activeMonthNow&&activeMonthNow===targetMonth)||(urlMonthNow&&urlMonthNow===targetMonth));
const isDayMatch=Boolean(!targetDay||(activeDayNow&&activeDayNow===targetDay)||(urlDayNow&&urlDayNow===targetDay));
if(!dateClicked||!isMonthMatch||!isDayMatch){
__rsDiag.noTab.push(`${targetDate}(${activeMonthNow||'?'}.${activeDayNow||'?'})`);
console.log(`[\uc804\uccb4\ub9ac\uc14b] \u23e9 [${targetDate}] \ud574\ub2f9 \ub0a0\uc9dc\uc5d0 \ub4f1\ub85d\ub41c \uae00/\ud0ed\uc774 \uc5c6\uc2b5\ub2c8\ub2e4 (\uc120\ud0dd\uacb0\uacfc: ${dateClicked}, \ud654\uba74: ${activeMonthNow||'?'}\uc6d4 ${activeDayNow||'?'}\uc77c, URL: ${urlMonthNow||'?'}\uc6d4 ${urlDayNow||'?'}\uc77c). \uc790\ub3d9\uc73c\ub85c \ub2e4\uc74c \ub0a0\uc9dc\ub85c \ub118\uc5b4\uac11\ub2c8\ub2e4.`);
continue;
}
await _0x105a('\uc804\uccb4');
await _0x100c(350);
let firstResetSig=null;
let firstResetSigTotalCount=1;
let firstResetSigDoneCount=0;
let firstResetPostId=null;
let initialTotalCards=0;
let dateSuccessCount=0;
let dateDiscovered=0;
for(let stepIdx=0;stepIdx<200;stepIdx++){
if(shouldStopRegistration)break;
if(__cap>0&&dateSuccessCount>=__cap)break;
if(__lim.maxTotal>0&&totalSuccessCount>=__lim.maxTotal)break;
if(!_0x1042()||_0x1041()||_0x1040()||isEditPage()||isDetailPage()){
await _0x106f(effectiveFilter);
await _0x100c(350);
}
if(shouldStopRegistration)break;
await _0x105f(effectiveFilter);
const curDay=_0x1054();
const curMonth=_0x1049();
if((targetDay&&curDay!==targetDay)||(targetMonth&&curMonth&&curMonth!==targetMonth)){
await _0x105a('\uc804\uccb4');
await _0x100c(200);
await _0x1058(targetDate);
await _0x100c(250);
}
await _0x105a('\uc804\uccb4');
await _0x100c(200);
const allCards=await scrollToBottomAndCollectAllCards();
if(shouldStopRegistration)break;
if(allCards.length===0){
if(!dateSuccessCount)__rsDiag.empty++;
console.log(`\u2705 [\uc804\uccb4\ub9ac\uc14b] \uc9c0\uc815 \ub0a0\uc9dc(${targetDate})\uc5d0 \ub4f1\ub85d\ub41c \uae00\uc774 \uc5c6\uc2b5\ub2c8\ub2e4. (\ud574\ub2f9 \ub0a0\uc9dc ${dateSuccessCount}\uac74 \ub9ac\uc14b \uc644\ub8cc)`);
break;
}
if(initialTotalCards===0){
initialTotalCards=allCards.length;
dateDiscovered=allCards.length;
totalDiscoveredAllDates+=allCards.length;
console.log(`\ud83d\udccb [\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \ucd08\uae30 \uc2a4\uce94 \uc644\ub8cc: \ucd1d ${initialTotalCards}\uac74\uc758 \ub4f1\ub85d\uae00 \uac10\uc9c0\ub428.`);
}else{
dateDiscovered=Math.max(dateDiscovered,allCards.length);
}
const bottomCard=allCards[allCards.length-1];
if(firstResetSig&&bottomCard.sig===firstResetSig&&firstResetSigDoneCount>=firstResetSigTotalCount){
console.log(`\ud83c\udf89 [\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \ucc98\uc74c\uc5d0 \ub9ac\uc14b\ud588\ub358 \uae00 [${bottomCard.courseName} (${bottomCard.teeTime})]\uc774 \ucd5c\ud558\ub2e8 \ucc28\ub840\ub85c \ub3cc\uc544\uc654\uc2b5\ub2c8\ub2e4! [${targetDate}] \ub9ac\uc14b \uc644\ub8cc! (${dateSuccessCount}\uac74)`);
break;
}
if(initialTotalCards>0&&dateSuccessCount>=initialTotalCards&&firstResetSig&&bottomCard.sig===firstResetSig){
console.log(`\ud83c\udf89 [\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \uc804\uccb4 ${initialTotalCards}\uac74 \ud55c \ubc14\ud034 \ub9ac\uc14b \uc644\ub8cc! (${dateSuccessCount}\uac74)`);
break;
}
if(!firstResetSig){
firstResetSig=bottomCard.sig;
firstResetSigTotalCount=allCards.filter(c=>c.sig===firstResetSig).length||1;
console.log(`\ud83d\udccc [\uc804\uccb4\ub9ac\uc14b \uae30\uc900\uc810 \uae30\uc5b5 (${targetDate})] \uccab \ub9ac\uc14b \ub300\uc0c1(\ucd5c\ud558\ub2e8): [${bottomCard.courseName} / ${bottomCard.teeTime} / ${bottomCard.feeStr}] (\ub3d9\uc77c \uc2dc\uadf8\ub2c8\ucc98 ${firstResetSigTotalCount}\uac74)`);
}
const nextCard=bottomCard;
const displayDateTotal=Math.max(initialTotalCards,dateDiscovered,dateSuccessCount+1);
const dateProgressPrefix=datesList.length>1?`[${targetDate} (${dIdx+1}/${datesList.length}\uc77c\ucc28)] `:'';
console.log(`\n================== [\uc804\uccb4\ub9ac\uc14b ${dateProgressPrefix}${dateSuccessCount+1}/${displayDateTotal}] (\ucd5c\ud558\ub2e8 \uc120\ud0dd) ${nextCard.courseName} (${targetDate} ${nextCard.teeTime}) \uc218\uc815 \uc2dc\uc791 ==================`);
chrome.runtime.sendMessage({
type:'\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x50\x52\x4f\x47\x52\x45\x53\x53',
current:dateSuccessCount+1,
total:displayDateTotal,
golf:datesList.length>1?`[${targetDate}] ${nextCard.courseName}`:nextCard.courseName,
date:targetDate,
time:nextCard.teeTime
});
const inDetail=await clickPostCardReliably(nextCard.el);
if(!inDetail){
console.warn(`[\uc804\uccb4\ub9ac\uc14b] ${nextCard.courseName} (${nextCard.teeTime}) \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc2e4\ud328 -> \ubaa9\ub85d \ubcf5\uadc0 \ud6c4 \uc7ac\uc2dc\ub3c4`);
await _0x106f(effectiveFilter);
continue;
}
const curUrlMatch=window.location.href.match(/\/(?:join|transfer)\/(?:detail|edit)\/(\d+)/);
const detectedPostId=curUrlMatch?curUrlMatch[1]:nextCard.postId;
if(detectedPostId&&(detectedPostId===firstResetPostId||processedPostIds.has(detectedPostId))){
console.log(`\ud83c\udf89 [\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \uc774\ubbf8 \ub9ac\uc14b \uc644\ub8cc\ub41c \uae00(ID: ${detectedPostId})\uc758 \ucc28\ub840\uac00 \ub3cc\uc544\uc654\uc2b5\ub2c8\ub2e4 -> [${targetDate}] \ub9ac\uc14b \uc644\ub8cc \ucc98\ub9ac \ud6c4 \ubcf5\uadc0!`);
await _0x106f(effectiveFilter);
break;
}
if(!firstResetPostId&&detectedPostId){
firstResetPostId=detectedPostId;
console.log(`\ud83d\udccc [\uc804\uccb4\ub9ac\uc14b \uae30\uc900\uc810 ID \uae30\uc5b5 (${targetDate})] \uccab \ub9ac\uc14b \uae00 \uace0\uc720 ID: ${firstResetPostId}`);
}
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
const openedEdit=await openMenuAndClickEdit();
if(!openedEdit){
console.warn(`[\uc804\uccb4\ub9ac\uc14b] ${nextCard.courseName} (${nextCard.teeTime}) \uc218\uc815 \ud3fc \uc9c4\uc785 \uc2e4\ud328 -> \ubaa9\ub85d \ubcf5\uadc0`);
if(detectedPostId)processedPostIds.add(detectedPostId);
await _0x106f(effectiveFilter);
continue;
}
if(shouldStopRegistration)break;
const editSuccess=await _0x1079(stepPreset,{
courseName:nextCard.courseName,
date:targetDate,
teeTime:nextCard.teeTime,
feeStr:nextCard.feeStr
});
if(detectedPostId){
processedPostIds.add(detectedPostId);
}
if(nextCard.sig===firstResetSig){
firstResetSigDoneCount++;
}
if(editSuccess){
dateSuccessCount++;
totalSuccessCount++;
console.log(`\u2705 [\uc804\uccb4\ub9ac\uc14b \uc644\ub8cc -> \ub9e8 \uc704\ub85c \uc774\ub3d9\ub428] ${nextCard.courseName} (${targetDate} ${nextCard.teeTime}) (${targetDate}: ${dateSuccessCount}/${displayDateTotal}\uac74, \ub204\uc801: ${totalSuccessCount}\uac74)`);
}else{
__rsDiag.fail++;
console.warn(`[\uc804\uccb4\ub9ac\uc14b] ${nextCard.courseName} (${nextCard.teeTime}) \uc81c\ucd9c \ubbf8\ud655\uc778 -> \ubaa9\ub85d \ubcf5\uadc0`);
}
if(!_0x1042()||_0x1041()||_0x1040()){
await _0x106f(effectiveFilter);
await _0x100c(350);
}
if(shouldStopRegistration)break;
if(initialTotalCards>0&&dateSuccessCount>=initialTotalCards){
console.log(`\ud83c\udf89 [\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \uc804\uccb4 ${initialTotalCards}\uac74 \ub9ac\uc14b\uc744 \ubaa8\ub450 \uc644\ub8cc\ud588\uc2b5\ub2c8\ub2e4!`);
break;
}
const cooldownMs=_0x1012(delayPreset||'\x73\x61\x66\x65');
await _0x100c(cooldownMs);
}
if(__perList)__carry=Math.max(0,__cap-dateSuccessCount);
if(!shouldStopRegistration&&dIdx<datesList.length-1){
console.log(`\u27a1\ufe0f [\uc804\uccb4\ub9ac\uc14b] [${targetDate}] \uc644\ub8cc (${dateSuccessCount}\uac74) -> \ub2e4\uc74c \ub0a0\uc9dc [${datesList[dIdx+1]}]\ub85c \uc774\ub3d9\ud569\ub2c8\ub2e4...`);
await _0x100c(500);
}
}
isRegistrationRunning=false;
isDateResetRunning=false;
try{chrome.storage.local.set({isRegistrationRunning:false});}catch(e){}
if(shouldStopRegistration){
chrome.runtime.sendMessage({
type:'\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44',
targetDate:rangeLabel,
total:totalDiscoveredAllDates,
successCount:totalSuccessCount
});
}else{
chrome.runtime.sendMessage({
type:'\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',
targetDate:rangeLabel,
total:totalDiscoveredAllDates,
successCount:totalSuccessCount,
reason:totalSuccessCount===0?`\uc9c0\uc815\ud55c \uae30\uac04(${rangeLabel})\uc5d0 \ub4f1\ub85d\ub41c \uae00\uc744 \ucc3e\uc9c0 \ubabb\ud588\uac70\ub098 \ub9ac\uc14b\ud560 \ud56d\ubaa9\uc774 \uc5c6\uc2b5\ub2c8\ub2e4.`:undefined,
diag:`\ub0a0\uc9dc ${datesList.length}\uc77c \uc911 \ub0a0\uc9dc \uce78 \ubabb \ucc3e\uc74c ${__rsDiag.noTab.length}\uc77c${__rsDiag.noTab.length?` (${__rsDiag.noTab.slice(0,3).join(', ')}${__rsDiag.noTab.length>3?' \ub4f1':''}, \uad04\ud638\ub294 \ud654\uba74\uc5d0 \ubcf4\uc778 \ub0a0\uc9dc)`:''} \u00b7 \uae00 0\uac1c ${__rsDiag.empty}\uc77c \u00b7 \uc218\uc815 \ud655\uc778 \uc548 \ub428 ${__rsDiag.fail}\uac1c \u00b7 \ud654\uba74 ${location.pathname}`
});
}
}
async function _0x107b(items,delayPreset='\x73\x61\x66\x65',stepPreset='\x68\x75\x6d\x61\x6e'){
if(!items||items.length===0)return;
if(isRegistrationRunning)return;
isRegistrationRunning=true;
isSelectedResetRunning=true;
shouldStopRegistration=false;
_submitLocked=false;
_submittedUrls=new Set();
_submittedItems=new Set();
resetEditSubmitLock();
try{
chrome.storage.local.set({isRegistrationRunning:true});
}catch(e){}
const modeTitle='\uace8\ud504\ubaac \uc120\ud0dd\ub9ac\uc14b';
console.log(`[${modeTitle} \uc2dc\uc791] \ucd1d ${items.length}\uac74 (\ub2e8\uacc4\ubcc4 \uc18d\ub3c4: ${stepPreset}, \ud0c0\uc784 \uac04 \ub300\uae30: ${delayPreset})`);
_0x100e({
title:modeTitle,
desc:`\ucd1d ${items.length}\uac74 \uc2dc\uc791 \uc900\ube44 \uc911...`,
current:0,
total:items.length
});
const courseGroups={};
for(const it of items){
const itemCat=(it.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':'\uc870\uc778';
const key=`${it.date}_${_0x1060(it.golf)||it.golf}_${itemCat}`;
if(!courseGroups[key]){
courseGroups[key]={
date:it.date,
golf:it.golf,
rawGolf:it.rawGolf||it.golf,
region:it.region,
roomType:itemCat,
items:[]
};
}
courseGroups[key].items.push(it);
}
const sortedGroupKeys=Object.keys(courseGroups).sort((kA,kB)=>{
const gA=courseGroups[kA],gB=courseGroups[kB];
const sA=_0x103c(gA.date),sB=_0x103c(gB.date);
if(sA!==sB)return sA<sB?-1:1;
return(gA.golf||'').localeCompare(gB.golf||'');
});
let successCount=0;
let globalIndex=0;
const processedPostIds=new Set();
const scrollToBottomAndCollectAllCards=async(catFilter)=>{
window.scrollTo(0,0);
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
el.scrollTop=0;
});
await _0x100c(200);
const allCardsOrdered=[];
const seenEls=new Set();
for(let scroll=0;scroll<20;scroll++){
if(shouldStopRegistration)break;
const visibleCards=_0x1078(catFilter);
visibleCards.sort((a,b)=>{
const rA=a.el.getBoundingClientRect();
const rB=b.el.getBoundingClientRect();
if(Math.abs(rA.top-rB.top)>15)return rA.top-rB.top;
return rA.left-rB.left;
});
for(const c of visibleCards){
if(!seenEls.has(c.el)){
seenEls.add(c.el);
allCardsOrdered.push(c);
}
}
const prevScrollY=window.scrollY;
window.scrollBy(0,500);
let scrolledContainer=false;
document.querySelectorAll('\x2e\x71-\x73\x63\x72\x6f\x6c\x6c\x61\x72\x65\x61\x5f\x5f\x63\x6f\x6e\x74\x61\x69\x6e\x65\x72, \x2e\x73\x63\x72\x6f\x6c\x6c, \x2e\x71-\x70\x61\x67\x65, \x62\x6f\x64\x79').forEach(el=>{
if(el.scrollHeight>el.clientHeight){
const before=el.scrollTop;
el.scrollTop+=500;
if(el.scrollTop!==before)scrolledContainer=true;
}
});
await _0x100c(220);
if(window.scrollY===prevScrollY&&!scrolledContainer&&scroll>=1){
break;
}
}
return allCardsOrdered;
};
if(sortedGroupKeys.length>0&&!shouldStopRegistration){
try{
const firstGroup=courseGroups[sortedGroupKeys[0]];
const firstCat=(firstGroup.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':'\uc870\uc778';
if(isEditPage()||isDetailPage()){
await _0x106f(firstCat);
await _0x100c(350);
}
if(_0x1042()){
console.log("[\uc120\ud0dd\ub9ac\uc14b] \uc0c8\ub85c \uc2dc\uc791\x3a \ubaa9\ub85d \ud654\uba74\uc5d0\uc11c \ub4a4\ub85c \x31\ud68c \uc774\ub3d9 \ud6c4 '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ub2e4\uc2dc \uc9c4\uc785");
await _0x106e();
for(let w=0;w<20&&_0x1042();w++)await _0x100c(150);
await _0x100c(300);
}
if(!shouldStopRegistration)await _0x1045(firstCat);
}catch(e){
console.warn('[\uc120\ud0dd\ub9ac\uc14b] \ubaa9\ub85d \uc0c8\ub85c \uc9c4\uc785 \uc911 \uc624\ub958 (\uae30\uc874 \ubc29\uc2dd\uc73c\ub85c \uacc4\uc18d)',e);
}
}
for(const groupKey of sortedGroupKeys){
if(shouldStopRegistration)break;
const group=courseGroups[groupKey];
const groupCategory=(group.roomType==='\uc591\ub3c4')?'\uc591\ub3c4':'\uc870\uc778';
console.log(`\n================== [\uc120\ud0dd\ub9ac\uc14b] ${group.golf} (${group.date}) [${groupCategory}] \ub300\uc0c1 ${group.items.length}\uac74 \ucc98\ub9ac \uc2dc\uc791 ==================`);
if(groupKey!==sortedGroupKeys[0]){
await _0x1044(groupCategory,'\uc120\ud0dd\ub9ac\uc14b');
}else{
if(isEditPage()||isDetailPage()){
await _0x106f(groupCategory);
await _0x100c(350);
}
await _0x1045(groupCategory);
}
if(shouldStopRegistration)break;
await _0x105f(groupCategory);
for(let __k=0;__k<2&&!shouldStopRegistration;__k++){
const __cc=_0x105e();
if(!__cc||__cc===groupCategory||__cc==='\uc804\uccb4')break;
console.warn(`[${modeTitle}] \u26a0\ufe0f \uad6c\ubd84 \ud544\ud130\uac00 [${__cc}]\ub85c \ub0a8\uc544 \uc788\uc74c -> [${groupCategory}] \uc7ac\uc801\uc6a9`);
await _0x100c(400);
await _0x105f(groupCategory);
await _0x100c(400);
}
if(shouldStopRegistration)break;
if(group.region&&group.region!=='\uc804\uccb4'){
await _0x105a(group.region);
await _0x100c(250);
}else{
await _0x105a('\uc804\uccb4');
await _0x100c(250);
}
if(shouldStopRegistration)break;
if(group.date){
await _0x1059(group.date);
await _0x100c(300);
}
if(shouldStopRegistration)break;
const targetDayNum=_0x1046(group.date);
const curDayNum=_0x1054();
if(targetDayNum&&curDayNum&&targetDayNum!==curDayNum){
await _0x1058(group.date);
await _0x100c(300);
}
if(shouldStopRegistration)break;
const allCards=await scrollToBottomAndCollectAllCards(groupCategory);
if(shouldStopRegistration)break;
const normGroupGolf=_0x1060(group.golf)||_0x1060(group.rawGolf)||group.golf;
const matchingCourseCards=allCards.filter(c=>{
const normC=_0x1060(c.courseName)||c.courseName;
return(normC===normGroupGolf||c.courseName.includes(normGroupGolf)||normGroupGolf.includes(c.courseName));
});
const availableCards=matchingCourseCards.filter(c=>!c.postId||!processedPostIds.has(c.postId));
const plan=[];
const unassignedItems=[];
const usedCardSet=new Set();
const parseFeeManVal=(f)=>{
const num=parseFloat((f||'').toString().replace(/[^\d.]/g,''));
if(isNaN(num))return null;
return num>=1000?Math.round((num/10000)*10)/10:num;
};
const isPriceIdentical=(itFee,cardFeeStr)=>{
const f1=parseFeeManVal(itFee);
const f2=parseFeeManVal(cardFeeStr);
if(f1===null||f2===null)return true;
return Math.abs(f1-f2)<0.05;
};
for(const item of group.items){
const targetTimeClean=(item.time||'').replace(/[^\d]/g,'');
const exactCard=availableCards.find(c=>{
if(usedCardSet.has(c))return false;
const cardTimeClean=(c.teeTime||'').replace(/[^\d]/g,'');
return cardTimeClean&&targetTimeClean&&cardTimeClean===targetTimeClean;
});
if(exactCard){
usedCardSet.add(exactCard);
const isPriceSame=isPriceIdentical(item.fee,exactCard.feeStr);
const itemPeople=(item.sizenum||'').toString().replace(/[^\d]/g,'');
const isPeopleSame=!itemPeople||!exactCard.peopleNum||itemPeople===exactCard.peopleNum;
const optDiff=__t82OptionsDiff(item,exactCard.options);
if(isPriceSame&&isPeopleSame&&optDiff.length===0){
plan.push({item,card:exactCard,action:'\x6b\x65\x65\x70'});
}else{
plan.push({item,card:exactCard,action:'\x63\x68\x61\x6e\x67\x65\x5f\x66\x65\x65',peopleChanged:!isPeopleSame,optDiff});
}
}else{
unassignedItems.push(item);
}
}
for(const item of unassignedItems){
const remainingCard=availableCards.find(c=>!usedCardSet.has(c));
if(remainingCard){
usedCardSet.add(remainingCard);
plan.push({item,card:remainingCard,action:'\x63\x68\x61\x6e\x67\x65'});
}else{
console.warn(`[\uc120\ud0dd\ub9ac\uc14b] ${item.golf} (${item.date} ${item.time}) \ub9e4\uce6d \uac00\ub2a5\ud55c \uae30\uc874 \uae00 \uc2ac\ub86f\uc774 \uc5c6\uc5b4 \uac74\ub108\ub701\ub2c8\ub2e4.`);
}
}
console.log(`[\uc120\ud0dd\ub9ac\uc14b] ${group.golf}: \ucd1d ${plan.length}\uac74 \uc2e4\ud589 \uacc4\ud68d \uc218\ub9bd \uc644\ub8cc (\ub0b4\uc6a9\uc720\uc9c0: ${plan.filter(p=>p.action==='\x6b\x65\x65\x70').length}\uac74, \uac00\uaca9\uc218\uc815: ${plan.filter(p=>p.action==='\x63\x68\x61\x6e\x67\x65\x5f\x66\x65\x65').length}\uac74, \ud0c0\uc784\uad50\uccb4: ${plan.filter(p=>p.action==='\x63\x68\x61\x6e\x67\x65').length}\uac74)`);
for(const{item,card,action,peopleChanged,optDiff}of plan){
if(shouldStopRegistration)break;
globalIndex++;
let actionDesc='';
if(action==='\x6b\x65\x65\x70'){
actionDesc='\ub9ac\uc14b (\ub0b4\uc6a9\uc720\uc9c0 \ub04c\uc62c)';
}else if(action==='\x63\x68\x61\x6e\x67\x65\x5f\x66\x65\x65'){
const peopleTxt=peopleChanged?` / \uc778\uc6d0 ${card.peopleNum}\uba85 \u2794 ${(item.sizenum||'').toString().replace(/[^\d]/g,'')}\uba85`:'';
const optTxt=optDiff&&optDiff.length?` / ${optDiff.join(', ')}`:'';
actionDesc=`\ub0b4\uc6a9 \uc218\uc815 \ub9ac\uc14b (${card.feeStr} \u2794 ${item.fee}\ub9cc${peopleTxt}${optTxt})`;
}else{
actionDesc=`\uad50\uccb4 \ub9ac\uc14b (${card.teeTime} \u2794 ${item.time}, ${item.fee}\ub9cc)`;
}
_0x100e({
title:modeTitle,
desc:`[${globalIndex}/${items.length}] ${item.golf} (${item.date} ${item.time}) ${actionDesc}...`,
current:globalIndex,
total:items.length
});
chrome.runtime.sendMessage({
type:'\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54\x5f\x50\x52\x4f\x47\x52\x45\x53\x53',
current:globalIndex,
total:items.length,
golf:item.golf,
date:item.date,
time:item.time
});
const inDetail=await clickPostCardReliably(card.el);
if(!inDetail){
console.warn(`[\uc120\ud0dd\ub9ac\uc14b] ${card.courseName} \uc0c1\uc138 \ud398\uc774\uc9c0 \uc9c4\uc785 \uc2e4\ud328 -> \ubaa9\ub85d \ubcf5\uadc0`);
await _0x106f(groupCategory);
continue;
}
const curUrlMatch=window.location.href.match(/\/(?:join|transfer)\/(?:detail|edit)\/(\d+)/);
const detectedPostId=curUrlMatch?curUrlMatch[1]:card.postId;
if(detectedPostId&&processedPostIds.has(detectedPostId)){
console.warn(`[\uc120\ud0dd\ub9ac\uc14b] \uc774\ubbf8 \ub9ac\uc14b \ucc98\ub9ac\ub41c \uae00(ID: ${detectedPostId}) -> \uac74\ub108\ub700`);
await _0x106f(groupCategory);
continue;
}
if(shouldStopRegistration)break;
await _0x100c(_0x1010('\x71\x75\x69\x63\x6b\x5f\x63\x6c\x69\x63\x6b',stepPreset));
const openedEdit=await openMenuAndClickEdit();
if(!openedEdit){
console.warn(`[\uc120\ud0dd\ub9ac\uc14b] ${card.courseName} \uc218\uc815 \ud3fc \uc9c4\uc785 \uc2e4\ud328 -> \ubaa9\ub85d \ubcf5\uadc0`);
if(detectedPostId)processedPostIds.add(detectedPostId);
await _0x106f(groupCategory);
continue;
}
if(shouldStopRegistration)break;
let editSuccess=false;
if(action==='\x6b\x65\x65\x70'){
editSuccess=await _0x1079(stepPreset,{
courseName:card.courseName,
date:item.date,
teeTime:card.teeTime,
feeStr:card.feeStr
});
}else if(action==='\x63\x68\x61\x6e\x67\x65\x5f\x66\x65\x65'){
console.log(`[\uc120\ud0dd\ub9ac\uc14b] ${item.golf} (${item.time}): \ubc14\ub010 \uac00\uaca9(${card.feeStr} \u2794 ${item.fee}\ub9cc)\uc73c\ub85c \uc218\uc815\ud558\uc5ec \ub9ac\uc14b \uc9c4\ud589!`);
editSuccess=await _0x1072(item);
}else{
console.log(`[\uc120\ud0dd\ub9ac\uc14b] ${item.golf}: \uae30\uc874 \uae00(${card.teeTime})\uc744 \uc0c8 \ud0c0\uc784(${item.time} / ${item.fee}\ub9cc)\uc73c\ub85c \ubcc0\uacbd \uc218\uc815 \uc9c4\ud589!`);
editSuccess=await _0x1072(item);
}
if(detectedPostId){
processedPostIds.add(detectedPostId);
}
if(editSuccess){
successCount++;
console.log(`[\uc120\ud0dd\ub9ac\uc14b \uc644\ub8cc] ${item.golf} (${item.date} ${item.time}) [${actionDesc}] (${successCount}/${items.length}\uac74)`);
chrome.runtime.sendMessage({
type:'\x49\x54\x45\x4d\x5f\x52\x45\x53\x45\x54\x5f\x53\x55\x43\x43\x45\x53\x53',
item:item,
rawGolf:item.rawGolf,
golf:item.golf,
date:item.date,
time:item.time,
regId:item.regId
});
}else{
console.warn(`[\uc120\ud0dd\ub9ac\uc14b] ${item.golf} (${item.date} ${item.time}) \uc81c\ucd9c \ubbf8\ud655\uc778 -> \ubaa9\ub85d \ubcf5\uadc0`);
}
if(!_0x1042()||_0x1041()||_0x1040()){
await _0x106f(groupCategory);
await _0x100c(350);
}
if(shouldStopRegistration)break;
const cooldownMs=_0x1012(delayPreset||'\x73\x61\x66\x65');
await _0x100c(cooldownMs);
}
}
isRegistrationRunning=false;
isSelectedResetRunning=false;
try{chrome.storage.local.set({isRegistrationRunning:false});}catch(e){}
_0x100e({
title:modeTitle,
desc:`\uc120\ud0dd\ub9ac\uc14b \uc644\ub8cc! \ucd1d ${successCount}/${items.length}\uac74`,
current:items.length,
total:items.length
});
if(shouldStopRegistration){
chrome.runtime.sendMessage({
type:'\x53\x45\x4c\x45\x43\x54\x45\x44\x5f\x52\x45\x53\x45\x54\x5f\x53\x54\x4f\x50\x50\x45\x44',
total:items.length,
successCount:successCount
});
}else{
chrome.runtime.sendMessage({
type:'\x53\x45\x4c\x45\x43\x54\x45\x44\x5f\x52\x45\x53\x45\x54\x5f\x43\x4f\x4d\x50\x4c\x45\x54\x45\x44',
total:items.length,
successCount:successCount,
reason:successCount===0?'\uc120\ud0dd\ud55c \ud2f0\ud0c0\uc784\uc758 \uae00\uc744 \uace8\ud504\ubaac\uc5d0\uc11c \ucc3e\uc9c0 \ubabb\ud588\uac70\ub098 \ub9ac\uc14b\ud560 \ud56d\ubaa9\uc774 \uc5c6\uc2b5\ub2c8\ub2e4\x2e':undefined
});
}
}
async function _0x107c(logTag='\uc804\uccb4\uc218\uc815'){
try{
const menuBtn=findDetailMoreButton();
if(!menuBtn){window.__t82LastSubmitFail='\uc0c1\uc138 \ud654\uba74\uc5d0\uc11c \ub354\ubcf4\uae30(\u22ee) \uba54\ub274\ub97c \ucc3e\uc9c0 \ubabb\ud568';return false;}
menuBtn.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
const r=menuBtn.getBoundingClientRect();
await _0x1061(menuBtn,r.left+r.width/2,r.top+r.height/2);
try{menuBtn.click();}catch(e){}
let item=null;
for(let m=0;m<20&&!item;m++){await _0x100c(100);item=findMenuDeleteItem();}
if(!item){window.__t82LastSubmitFail="\ub354\ubcf4\uae30 \uba54\ub274\uc5d0\uc11c '\uc0ad\uc81c'\ub97c \ucc3e\uc9c0 \ubabb\ud568";return false;}
await _0x1061(item);
try{item.click();}catch(e){}
let confirmed=false;
for(let d=0;d<25;d++){
await _0x100c(120);
const btn=findConfirmDialogButton();
if(btn){await _0x103a(btn);confirmed=true;break;}
}
if(!confirmed){window.__t82LastSubmitFail='\uc0ad\uc81c \ud655\uc778 \ucc3d\uc774 \ub728\uc9c0 \uc54a\uc74c';return false;}
await _0x100c(400);
const detailUrl=window.location.href;
for(let w=0;w<25;w++){
await _0x100c(150);
if(!isDetailPage()||window.location.href!==detailUrl)break;
}
if(isDetailPage()&&window.location.href===detailUrl){
try{await _0x103b(4);}catch(e){}
window.__t82LastSubmitFail='\uc0ad\uc81c \ud6c4\uc5d0\ub3c4 \uae00 \uc0c1\uc138 \ud654\uba74\uc774 \uadf8\ub300\ub85c\uc784 (\uace8\ud504\ubaac\uc774 \uc0ad\uc81c\ub97c \ub9c9\uc558\uc744 \uc218 \uc788\uc74c)';
return false;
}
console.log(`[${logTag}] \ud83d\uddd1\ufe0f \uae30\uc874 \uae00 \uc0ad\uc81c \uc644\ub8cc`);
return true;
}catch(e){
window.__t82LastSubmitFail='\uc0ad\uc81c \uc911 \uc624\ub958\x3a '+(e&&e.message||e);
return false;
}
}
async function _0x107d(targetPost){
if(!targetPost){
return{success:false,message:'\uc0ad\uc81c\ud560 \ud2f0\ud0c0\uc784 \uc815\ubcf4\uac00 \uc5c6\uc2b5\ub2c8\ub2e4\x2e'};
}
const golfName=targetPost.golf||'';
const rawGolfName=targetPost.rawGolf||golfName;
const targetDate=targetPost.date||'';
const targetTime=targetPost.time||'';
const targetRoomType=targetPost.roomType||'';
const actionMode=targetPost.mode||'\x64\x65\x6c\x65\x74\x65';
const isSoldOut=(actionMode==='\x73\x6f\x6c\x64\x6f\x75\x74');
console.log(`[\uc6d0\ud074\ub9ad\ub9c8\uac10/\uc0ad\uc81c] \uc2dc\uc791: \uad6c\uc7a5=${golfName}(${rawGolfName}), \ub0a0\uc9dc=${targetDate}, \uc2dc\uac04=${targetTime}, \uad6c\ubd84=${targetRoomType}, \ubaa8\ub4dc=${actionMode}`);
isRegistrationRunning=true;
shouldStopRegistration=false;
window.shouldStopRegistration=false;
_0x100e({
title:`\uace8\ud504\ubaac \uae00 ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}`,
desc:`[${golfName} ${targetDate} ${targetTime}] \uae00 \ucc3e\ub294 \uc911...`,
current:1,
total:1
});
try{
const navFilter=(targetRoomType==='\uc804\uccb4'||!targetRoomType)?'\uc804\uccb4':targetRoomType;
const navOk=await _0x1045(navFilter);
if(!navOk){
throw new Error("\uace8\ud504\ubaac '\ub0b4\uac00 \ub4f1\ub85d\ud55c \uc0c1\ud488 \ub0b4\uc5ed' \ubaa9\ub85d\uc73c\ub85c \uc9c4\uc785\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4\x2e");
}
await _0x100c(400);
if(targetDate){
console.log(`[\uc6d0\ud074\ub9ad\ub9c8\uac10/\uc0ad\uc81c] \ub0a0\uc9dc(${targetDate}) \ud0ed \uc120\ud0dd \uc2e4\ud589...`);
await _0x105a('\uc804\uccb4');await _0x100c(250);
await _0x1058(targetDate);
await _0x100c(500);
}
let cards=_0x1073(golfName,rawGolfName,targetRoomType,targetDate);
if(!cards||cards.length===0){
console.log("[\uc6d0\ud074\ub9ad\ub9c8\uac10\x2f\uc0ad\uc81c] \x31\ucc28 \uce74\ub4dc \ubbf8\ubc1c\uacac -> \uc2a4\ud06c\ub864 \ud6c4 \uc7ac\ud0d0\uc0c9\x2e\x2e\x2e");
window.scrollBy(0,300);
await _0x100c(400);
cards=_0x1073(golfName,rawGolfName,targetRoomType,targetDate);
}
if((!cards||cards.length===0)&&targetRoomType&&targetRoomType!=='\uc804\uccb4'){
console.log(`[\uc6d0\ud074\ub9ad\ub9c8\uac10/\uc0ad\uc81c] '${targetRoomType}' \ud544\ud130\uc5d0\uc11c \uce74\ub4dc\ub97c \ucc3e\uc9c0 \ubabb\ud568 -> '\uc804\uccb4' \ud544\ud130\ub85c \uc804\ud658\ud558\uc5ec \uc7ac\ud0d0\uc0c9...`);
await _0x105f('\uc804\uccb4');
await _0x100c(500);
cards=_0x1073(golfName,rawGolfName,'\uc804\uccb4',targetDate);
if(!cards||cards.length===0){
window.scrollBy(0,300);
await _0x100c(400);
cards=_0x1073(golfName,rawGolfName,'\uc804\uccb4',targetDate);
}
}
if(!cards||cards.length===0){
throw new Error(`\uace8\ud504\ubaac \ub0b4\uae00 \ubaa9\ub85d\uc5d0\uc11c [${golfName} / ${targetDate||'\uc9c0\uc815\uc77c'}] \ub4f1\ub85d\uae00\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
}
const targetDigits=(targetTime||'').replace(/[^\d]/g,'');
let matchedCard=null;
if(targetDigits){
matchedCard=cards.find(c=>c.timeDigits===targetDigits);
if(!matchedCard){
matchedCard=cards.find(c=>c.rawTxt&&c.rawTxt.includes(targetTime));
}
if(!matchedCard){
matchedCard=cards.find(c=>c.rawTxt&&c.rawTxt.replace(/[^\d]/g,'').includes(targetDigits));
}
}
if(!matchedCard&&cards.length===1&&!targetDigits){
matchedCard=cards[0];
}
if(!matchedCard){
const availTimes=cards.map(c=>c.timeStr||c.timeDigits).filter(Boolean).join(', ');
throw new Error(`[${golfName}] ${targetDate||''} ${targetTime} \ud0c0\uc784\uc758 \uae00\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. (\ubaa9\ub85d\uc758 \uac10\uc9c0\ub41c \ud0c0\uc784: ${availTimes||'\uc5c6\uc74c'})`);
}
console.log(`[\uc6d0\ud074\ub9ad\ub9c8\uac10/\uc0ad\uc81c] \ud0c0\uac9f \uce74\ub4dc \ubc1c\uacac! \uc2dc\uac04=${matchedCard.timeStr||targetTime}`);
_0x100e({
title:`\uace8\ud504\ubaac \uae00 ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}`,
desc:`[${golfName} ${targetDate} ${matchedCard.timeStr||targetTime}] \uc0c1\uc138 \ud654\uba74 \uc9c4\uc785 \uc911...`,
current:1,
total:1
});
matchedCard.el.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',behavior:'\x73\x6d\x6f\x6f\x74\x68'});
matchedCard.el.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x65\x66\x34\x34\x34\x34','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(250);
let enteredDetail=await clickPostCardReliably(matchedCard.el);
if(!enteredDetail&&matchedCard.postId){
console.log(`[\uc6d0\ud074\ub9ad\ub9c8\uac10/\uc0ad\uc81c] clickPostCardReliably \ubbf8\uc9c4\uc785 -> \ud574\uc2dc \ub77c\uc6b0\ud305 \uc2dc\ub3c4 (postId: ${matchedCard.postId}, postType: ${matchedCard.postType})`);
const isTransfer=(matchedCard.postType==='\uc591\ub3c4')||/양도/.test(matchedCard.rawTxt);
const firstHash=isTransfer?`#/transfer/detail/${matchedCard.postId}`:`#/join/detail/${matchedCard.postId}`;
const secondHash=isTransfer?`#/join/detail/${matchedCard.postId}`:`#/transfer/detail/${matchedCard.postId}`;
window.location.hash=firstHash;
for(let w=0;w<20;w++){
await _0x100c(150);
if(isDetailPage()){
enteredDetail=true;
break;
}
}
if(!enteredDetail){
console.log(`[\uc6d0\ud074\ub9ad\ub9c8\uac10/\uc0ad\uc81c] 1\ucc28 \ud574\uc2dc(${firstHash}) \uc2e4\ud328 -> 2\ucc28 \ud574\uc2dc(${secondHash}) \uc2dc\ub3c4...`);
window.location.hash=secondHash;
for(let w=0;w<20;w++){
await _0x100c(150);
if(isDetailPage()){
enteredDetail=true;
break;
}
}
}
}
if(!enteredDetail){
throw new Error("\uac8c\uc2dc\uae00 \uc0c1\uc138 \ud654\uba74\uc73c\ub85c \uc9c4\uc785\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4\x2e");
}
await _0x100c(350);
_0x100e({
title:`\uace8\ud504\ubaac \uae00 ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}`,
desc:`\ub354\ubcf4\uae30(\u22ee) \uba54\ub274\uc5d0\uc11c '${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}' \ubc84\ud2bc \ud074\ub9ad \uc911...`,
current:1,
total:1
});
const menuBtn=findDetailMoreButton();
if(!menuBtn){
throw new Error("\uc0c1\uc138 \ud654\uba74\uc5d0\uc11c \uc6b0\uc0c1\ub2e8 \ub354\ubcf4\uae30(\u22ee) \uba54\ub274 \ubc84\ud2bc\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4\x2e");
}
menuBtn.scrollIntoView({block:'\x63\x65\x6e\x74\x65\x72',behavior:'\x69\x6e\x73\x74\x61\x6e\x74'});
menuBtn.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x33\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x66\x35\x39\x65\x30\x62','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(120);
const mRect=menuBtn.getBoundingClientRect();
const cx=mRect.left+mRect.width/2;
const cy=mRect.top+mRect.height/2;
await _0x1061(menuBtn,cx,cy);
try{menuBtn.click();}catch(e){}
let menuItem=null;
for(let m=0;m<20;m++){
await _0x100c(100);
if(isSoldOut){
menuItem=findMenuSoldOutItem()||findMenuDeleteItem();
}else{
menuItem=findMenuDeleteItem();
}
if(menuItem)break;
}
if(!menuItem){
throw new Error(`\ub354\ubcf4\uae30 \uba54\ub274\uc5d0\uc11c '${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}' \uba54\ub274 \ud56d\ubaa9\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4.`);
}
menuItem.style.setProperty('\x6f\x75\x74\x6c\x69\x6e\x65','\x34\x70\x78 \x73\x6f\x6c\x69\x64 \x23\x65\x66\x34\x34\x34\x34','\x69\x6d\x70\x6f\x72\x74\x61\x6e\x74');
await _0x100c(150);
await _0x1061(menuItem);
try{menuItem.click();}catch(e){}
let confirmed=false;
for(let d=0;d<25;d++){
await _0x100c(120);
const confirmBtn=findConfirmDialogButton();
if(confirmBtn){
await _0x103a(confirmBtn);
confirmed=true;
break;
}
}
await _0x100c(400);
for(let w=0;w<25;w++){
await _0x100c(150);
if(_0x1042())break;
}
_0x100e({
title:`\uace8\ud504\ubaac \uae00 ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'} \uc644\ub8cc!`,
desc:`[${golfName} ${targetDate} ${targetTime}] \uc131\uacf5\uc801\uc73c\ub85c ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}\ub418\uc5c8\uc2b5\ub2c8\ub2e4.`,
current:1,
total:1
});
setTimeout(()=>{
try{_0x100f(true);}catch(e){}
},3000);
return{
success:true,
platform:'\x67\x6f\x6c\x66\x6d\x6f\x6e',
golf:golfName,
date:targetDate,
time:targetTime,
action:isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c',
message:`[${golfName} ${targetDate} ${targetTime}] \uace8\ud504\ubaac \uae00\uc774 \uc131\uacf5\uc801\uc73c\ub85c ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'}\ub418\uc5c8\uc2b5\ub2c8\ub2e4.`
};
}catch(err){
console.error("[\uc6d0\ud074\ub9ad\ub9c8\uac10\x2f\uc0ad\uc81c] \uc624\ub958 \ubc1c\uc0dd\x3a",err);
_0x100e({
title:`\uace8\ud504\ubaac \uae00 ${isSoldOut?'\ub9c8\uac10':'\uc0ad\uc81c'} \uc2e4\ud328`,
desc:err.message||'\uc624\ub958\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4\x2e',
current:1,
total:1
});
setTimeout(()=>{
try{_0x100f(true);}catch(e){}
},4000);
return{
success:false,
platform:'\x67\x6f\x6c\x66\x6d\x6f\x6e',
golf:golfName,
date:targetDate,
time:targetTime,
message:err.message||'\uc0ad\uc81c \ucc98\ub9ac \uc911 \uc624\ub958\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4\x2e'
};
}finally{
isRegistrationRunning=false;
}
}
async function _0x107e(path,body,method){
const token=(()=>{try{return localStorage.getItem('\x61\x63\x63\x65\x73\x73\x54\x6f\x6b\x65\x6e')||sessionStorage.getItem('\x61\x63\x63\x65\x73\x73\x54\x6f\x6b\x65\x6e');}catch(e){return null;}})();
if(!token)throw new Error('\uace8\ud504\ubaac\uc5d0 \ub85c\uadf8\uc778\ub418\uc5b4 \uc788\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4\x2e');
let res=null;
for(let tryNo=0;;tryNo++){
res=await fetch('\x2f\x61\x70\x69'+path,{
method:method||'\x50\x4f\x53\x54',
headers:{'\x41\x63\x63\x65\x70\x74':'\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e, \x74\x65\x78\x74\x2f\x70\x6c\x61\x69\x6e, *\x2f*','\x43\x6f\x6e\x74\x65\x6e\x74-\x54\x79\x70\x65':'\x61\x70\x70\x6c\x69\x63\x61\x74\x69\x6f\x6e\x2f\x6a\x73\x6f\x6e','\x41\x75\x74\x68\x6f\x72\x69\x7a\x61\x74\x69\x6f\x6e':'\x42\x65\x61\x72\x65\x72 '+token,'\x61\x70\x70\x54\x79\x70\x65':'\x57'},
body:(method||'\x50\x4f\x53\x54')==='\x47\x45\x54'?undefined:JSON.stringify(body)
});
if(res.status!==429||tryNo>=3)break;
const ra=parseInt(res.headers.get('\x52\x65\x74\x72\x79-\x41\x66\x74\x65\x72')||'',10);
const waitMs=Math.min(20000,ra>0?ra*1000:3000*Math.pow(2,tryNo));
await new Promise(r=>setTimeout(r,waitMs));
}
if(res.status===429)throw new Error('\uace8\ud504\ubaac\uc774 \uc694\uccad\uc774 \ub108\ubb34 \uc7a6\ub2e4\uace0 \uc7a0\uc2dc \ub9c9\uc558\uc2b5\ub2c8\ub2e4 (\x48\x54\x54\x50 \x34\x32\x39)\x2e \uba87 \ubd84 \ub4a4 \ub2e4\uc2dc \ud655\uc778\ud569\ub2c8\ub2e4\x2e');
let data=null;
try{data=await res.json();}catch(e){}
if(!res.ok)throw new Error((data&&(data.message||data.reason))||('\x48\x54\x54\x50 '+res.status));
if(data&&typeof data.code==='\x73\x74\x72\x69\x6e\x67'&&/^E/.test(data.code))throw new Error(data.message||data.reason||data.code);
return data;
}
async function _0x107f(opt){
const maxPages=Math.min(60,(opt&&opt.maxPages)||50);
const out=[],seen=new Set();
let partial=false,note='',reqs=0;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const tell=text=>{try{chrome.runtime.sendMessage({action:'\x54\x38\x32\x5f\x43\x57\x5f\x50\x52\x4f\x47\x52\x45\x53\x53',src:'\x67\x6d',text},()=>void chrome.runtime.lastError);}catch(e){}};
for(const type of[1,2]){
for(let page=1;page<=maxPages;page++){
let d=null;
for(let tryNo=0;tryNo<3&&!d;tryNo++){
if(tryNo)tell(`${type===1?'\uc870\uc778':'\uc591\ub3c4'} ${page}\ucabd \u00b7 \uace8\ud504\ubaac\uc774 \uc7a0\uc2dc \ub9c9\uc544 ${15*tryNo}\ucd08 \uc26c\ub294 \uc911 \u00b7 \uae00 ${out.length}\uac1c`);
if(reqs++)await pause(tryNo?15000*tryNo:1200);
try{
d=await _0x107e('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x6d\x79\x5f\x77\x72\x69\x74\x65',{type,teeOff:0,sort:0,area:0,latitude:'\x33\x37\x2e\x35\x36\x36\x35',longitude:'\x31\x32\x36\x2e\x39\x37\x38\x30',page});
}catch(e){
if(/로그인/.test(e.message||'')||(type===1&&page===1&&tryNo===2))throw e;
if(tryNo===2){partial=true;note=`${type===1?'\uc870\uc778':'\uc591\ub3c4'} ${page}\ucabd\uc5d0\uc11c \uba48\ucda4: ${e.message||e}`;}
}
}
if(!d)break;
const box=(d&&d.data)||d||{};
const list=Array.isArray(box.content)?box.content:[];
list.forEach(p=>{
if(!p||p.id==null||seen.has(String(p.id)))return;
seen.add(String(p.id));
out.push({id:p.id,ccName:p.ccName||'',dates:p.dates||'',date:p.date||'',done:p.done===true||p.done==='\x74\x72\x75\x65',type:p.type,greenFee:p.greenFee,target:p.target||''});
});
const pg=box.pagination||{};
tell(`${type===1?'\uc870\uc778':'\uc591\ub3c4'} ${page}${pg.totalPages?'\x2f'+pg.totalPages:''}\ucabd \u00b7 \uae00 ${out.length}\uac1c`);
if(!list.length||pg.last===true||pg.last==='\x74\x72\x75\x65')break;
if(page===maxPages){partial=true;note=`${maxPages}\ucabd\uae4c\uc9c0\ub9cc \uc77d\uc74c`;}
}
}
try{
const t0=new Date();const today=`${t0.getFullYear()}-${String(t0.getMonth()+1).padStart(2,'\x30')}-${String(t0.getDate()).padStart(2,'\x30')}`;
const days=Array.from(new Set(out.map(p=>(String(p.dates||'').match(/^(\d{4}-\d{2}-\d{2})/)||[])[1]).filter(d=>d&&d>=today))).sort().slice(0,45);
if(days.length){
tell(`\ub9c8\uac10\ub41c \uae00 \ucc3e\ub294 \uc911 (${days.length}\uc77c)`);
const bd=await _0x1081(days);
let added=0;
(bd.posts||[]).forEach(p=>{if(p.done&&!seen.has(String(p.id))){seen.add(String(p.id));out.push(p);added++;}});
if(bd.partial){partial=true;note=note||bd.note||'';}
tell(`\uae00 ${out.length}\uac1c (\ub9c8\uac10\ub41c \uae00 ${added}\uac1c \ud3ec\ud568)`);
}
}catch(e){if(/로그인/.test(e.message||''))throw e;}
return{success:true,posts:out,partial,note};
}
const __t82GmDayCache=new Map();
const __T82_GM_DAY_TTL=60000;
function _0x1080(){__t82GmDayCache.clear();}
setInterval(()=>{try{if(isRegistrationRunning&&__t82GmDayCache.size)_0x1080();}catch(e){}},1000);
try{chrome.runtime.onMessage.addListener(m=>{try{if(m&&/^START_/.test(String(m.action||m.type||'')))_0x1080();}catch(e){}});}catch(e){}
async function _0x1081(dates){
const out=[],seen=new Set();
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const tell=text=>{try{chrome.runtime.sendMessage({action:'\x54\x38\x32\x5f\x43\x57\x5f\x50\x52\x4f\x47\x52\x45\x53\x53',src:'\x67\x6d',text},()=>void chrome.runtime.lastError);}catch(e){}};
let reqs=0,partial=false,note='';
for(let di=0;di<dates.length;di++){
const ymd=dates[di];
const cached=__t82GmDayCache.get(ymd);
if(cached&&!isRegistrationRunning&&Date.now()-cached.at<__T82_GM_DAY_TTL){
cached.posts.forEach(p=>{if(!seen.has(String(p.id))){seen.add(String(p.id));out.push(Object.assign({},p));}});
continue;
}
const startLen=out.length;
let dayOk=true;
for(let page=1;page<=20;page++){
let d=null;
for(let tryNo=0;tryNo<3&&!d;tryNo++){
if(tryNo)tell(`${ymd.slice(5).replace('-','\x2f')} \u00b7 \uace8\ud504\ubaac\uc774 \uc7a0\uc2dc \ub9c9\uc544 ${15*tryNo}\ucd08 \uc26c\ub294 \uc911`);
if(reqs++)await pause(tryNo?15000*tryNo:700);
try{
d=await _0x107e('\x2f\x70\x72\x6f\x64\x75\x63\x74\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x6c\x69\x73\x74',{filter:0,golfFk:[],teeOff:0,isRequest:false,area:0,date:ymd,page});
}catch(e){
if(/로그인/.test(e.message||'')||(di===0&&page===1&&tryNo===2))throw e;
if(tryNo===2){partial=true;dayOk=false;note=`${ymd.slice(5).replace('-','\x2f')} \uc77d\uae30 \uba48\ucda4: ${e.message||e}`;}
}
}
if(!d)break;
const box=(d&&d.data)||d||{};
const list=Array.isArray(box.content)?box.content:[];
list.forEach((p,idx)=>{
if(!p||p.id==null||seen.has(String(p.id)))return;
const m=String(p.date||'').match(/(\d{1,2}):(\d{2})/);
if(!m)return;
const dm=String(p.date||'').match(/(?:(\d{4})\s*[-./년]\s*)?(\d{1,2})\s*[-./월]\s*(\d{1,2})/);
if(dm&&(+dm[2]!==+ymd.slice(5,7)||+dm[3]!==+ymd.slice(8,10)))return;
seen.add(String(p.id));
const st=String(p.status||'');
out.push({id:p.id,ccName:p.ccName||'',dates:`${ymd} ${m[1].padStart(2,'\x30')}:${m[2]}:00`,date:p.date||'',status:st,
past:/지난/.test(st),done:!!st&&!/진행/.test(st)&&!/지난/.test(st),type:p.transferJoinTypeID,greenFee:p.greenFee,target:p.target||'',
ord:(page-1)*1000+idx,ts:String(p.updDate||p.updateDate||p.modDate||p.updatedAt||p.updatedDate||p.regDate||p.registerDate||p.createdAt||p.createDate||p.writeDate||'')});
});
const pg=box.pagination||{};
if(!list.length||pg.last===true||pg.last==='\x74\x72\x75\x65'||!pg.totalPages||page>=pg.totalPages)break;
}
if(dayOk&&!isRegistrationRunning)__t82GmDayCache.set(ymd,{at:Date.now(),posts:out.slice(startLen).map(p=>Object.assign({},p))});
tell(`${di+1}/${dates.length}\uc77c \u00b7 \uae00 ${out.length}\uac1c`);
}
return{success:true,posts:out,partial,note,byDate:true};
}
async function _0x1082(){
const d=await _0x107e('\x2f\x6d\x65\x6d\x62\x65\x72\x2f\x61\x6c\x61\x72\x6d\x5f\x73\x65\x74\x74\x69\x6e\x67',null,'\x47\x45\x54');
const v=(d&&d.data)||{};
if(!('\x75\x73\x65\x4d\x79\x50\x6f\x73\x74'in v))throw new Error('\uace8\ud504\ubaac \uc124\uc815\uc744 \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4\x2e');
return{success:true,on:v.useMyPost==='\x4f\x4e',raw:v};
}
async function _0x1083(on){
const cur=(await _0x1082()).raw;
const b=x=>(x==='\x4f\x4e'?'\x31':'\x30');
const body={useMyPost:on?'\x31':'\x30',useGood:b(cur.useGood),useManagerProfile:cur.useManagerProfile,isPush:b(cur.isPush),promotion:b(cur.promotion),promotionAgreeDate:cur.promotionAgreeDate==null?null:cur.promotionAgreeDate};
await _0x107e('\x2f\x6d\x65\x6d\x62\x65\x72\x2f\x61\x6c\x61\x72\x6d\x5f\x73\x65\x74\x74\x69\x6e\x67',body,'\x50\x55\x54');
const after=await _0x1082();
return{success:after.on===!!on,on:after.on,message:after.on===!!on?'':'\uace8\ud504\ubaac\uc774 \uc124\uc815\uc744 \ubc14\uafb8\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4\x2e'};
}
(function _0x1084(){
try{
if(window!==window.top||window.__t82GxLinkDone)return;
window.__t82GxLinkDone=true;
const urls=[location.href];
try{const nav=performance.getEntriesByType('\x6e\x61\x76\x69\x67\x61\x74\x69\x6f\x6e')[0];if(nav&&nav.name)urls.push(nav.name);}catch(e){}
let mode='',key='';
for(const u of urls){
try{const q=new URL(u).searchParams;const md=(q.get('\x74\x38\x32\x65\x78\x70\x6f\x73\x65')||'').toLowerCase();if(['\x6f\x6e','\x6f\x66\x66','\x74\x6f\x67\x67\x6c\x65'].includes(md)){mode=md;key=q.get('\x6b')||'';break;}}catch(e){}
}
if(!mode)return;
try{const cu=new URL(location.href);if(cu.searchParams.has('\x74\x38\x32\x65\x78\x70\x6f\x73\x65')){cu.searchParams.delete('\x74\x38\x32\x65\x78\x70\x6f\x73\x65');cu.searchParams.delete('\x6b');history.replaceState(history.state,'',cu.pathname+(cu.search||'')+cu.hash);}}catch(e){}
const banner=(text,color)=>{
try{
const old=document.getElementById('\x74\x38\x32\x47\x78\x42\x61\x6e\x6e\x65\x72');if(old)old.remove();
const d=document.createElement('\x64\x69\x76');
d.id='\x74\x38\x32\x47\x78\x42\x61\x6e\x6e\x65\x72';
d.style.cssText='\x70\x6f\x73\x69\x74\x69\x6f\x6e\x3a\x66\x69\x78\x65\x64;\x6c\x65\x66\x74\x3a\x35\x30%;\x74\x6f\x70\x3a\x31\x38\x70\x78;\x74\x72\x61\x6e\x73\x66\x6f\x72\x6d\x3a\x74\x72\x61\x6e\x73\x6c\x61\x74\x65\x58(-\x35\x30%);\x7a-\x69\x6e\x64\x65\x78\x3a\x32\x31\x34\x37\x34\x38\x33\x36\x34\x37;\x6d\x61\x78-\x77\x69\x64\x74\x68\x3a\x39\x32\x76\x77;\x70\x61\x64\x64\x69\x6e\x67\x3a\x31\x34\x70\x78 \x32\x30\x70\x78;\x62\x6f\x72\x64\x65\x72-\x72\x61\x64\x69\x75\x73\x3a\x31\x34\x70\x78;\x62\x61\x63\x6b\x67\x72\x6f\x75\x6e\x64\x3a'+color+';\x63\x6f\x6c\x6f\x72\x3a\x23\x66\x66\x66;\x66\x6f\x6e\x74\x3a\x37\x30\x30 \x31\x37\x70\x78\x2f\x31\x2e\x34 \x73\x61\x6e\x73-\x73\x65\x72\x69\x66;\x74\x65\x78\x74-\x61\x6c\x69\x67\x6e\x3a\x63\x65\x6e\x74\x65\x72;\x62\x6f\x78-\x73\x68\x61\x64\x6f\x77\x3a\x30 \x38\x70\x78 \x32\x34\x70\x78 \x72\x67\x62\x61(\x30,\x30,\x30,\x2e\x32\x35);\x77\x68\x69\x74\x65-\x73\x70\x61\x63\x65\x3a\x70\x72\x65-\x6c\x69\x6e\x65;';
d.textContent=text;
(document.body||document.documentElement).appendChild(d);
setTimeout(()=>{try{d.remove();}catch(e){}},7000);
}catch(e){}
};
chrome.storage.local.get(['\x74\x38\x32\x5f\x67\x78\x5f\x6b\x65\x79'],async(o)=>{
const mine=(o&&o.t82_gx_key)||'';
if(!mine||key!==mine){banner('\uc624\ud1a0\ub9e4\ud2f0\x3a \ub9c1\ud06c \ud655\uc778 \ucf54\ub4dc\uac00 \uc774 \uae30\uae30\uc640 \ub9de\uc9c0 \uc54a\uc544\n\uae00 \ub178\ucd9c\uc744 \ubc14\uafb8\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4\x2e\n(\uc624\ud1a0\ub9e4\ud2f0\uc5d0\uc11c \uc774 \uae30\uae30\uc6a9 \ub9c1\ud06c\ub97c \ub2e4\uc2dc \ubcf5\uc0ac\ud574 \uc8fc\uc138\uc694)','\x23\x42\x34\x35\x33\x30\x39');return;}
banner('\uc624\ud1a0\ub9e4\ud2f0\x3a \uace8\ud504\ubaac \uae00 \ub178\ucd9c \ubc14\uafb8\ub294 \uc911\u2026','\x23\x33\x33\x34\x31\x35\x35');
for(let i=0;i<30;i++){let t=null;try{t=localStorage.getItem('\x61\x63\x63\x65\x73\x73\x54\x6f\x6b\x65\x6e')||sessionStorage.getItem('\x61\x63\x63\x65\x73\x73\x54\x6f\x6b\x65\x6e');}catch(e){}if(t)break;await new Promise(r=>setTimeout(r,500));}
try{
let want=mode==='\x6f\x6e';
if(mode==='\x74\x6f\x67\x67\x6c\x65')want=!(await _0x1082()).on;
const r=await _0x1083(want);
if(r&&r.success)banner(r.on?'\u2705 \uace8\ud504\ubaac \uae00 \ub178\ucd9c \ucf2c\n\uc190\ub2d8\uc5d0\uac8c \ub0b4 \uae00\uc774 \ubcf4\uc785\ub2c8\ub2e4':'\ud83d\ude48 \uace8\ud504\ubaac \uae00 \uc228\uae40\n\ub0b4 \uae00\uc774 \ubaa8\ub450 \uc228\uaca8\uc84c\uc2b5\ub2c8\ub2e4',r.on?'\x23\x30\x35\x39\x36\x36\x39':'\x23\x44\x43\x32\x36\x32\x36');
else banner('\u26a0\ufe0f \uace8\ud504\ubaac \uae00 \ub178\ucd9c\uc744 \ubc14\uafb8\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4\x2e\n'+((r&&r.message)||''),'\x23\x42\x34\x35\x33\x30\x39');
}catch(e){banner('\u26a0\ufe0f \uace8\ud504\ubaac \uae00 \ub178\ucd9c\uc744 \ubc14\uafb8\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4\x2e\n'+(e.message||e),'\x23\x42\x34\x35\x33\x30\x39');}
});
}catch(e){}
})();
const __t82GmCountCache=new Map();
async function _0x1085(golf,rawGolf,category,dateStr){
const mm=parseInt(_0x1047(dateStr),10),dd=parseInt(_0x1046(dateStr),10);
if(!mm||!dd)return null;
const now=new Date();
let yy=now.getFullYear();
if(mm<now.getMonth()+1-6)yy++;else if(mm>now.getMonth()+1+6)yy--;
const ymd=`${yy}-${String(mm).padStart(2,'\x30')}-${String(dd).padStart(2,'\x30')}`;
let c=__t82GmCountCache.get(ymd);
if(!c||Date.now()-c.at>60000){
const r=await _0x1081([ymd]);
if(!r||!r.success||r.partial)return null;
c={at:Date.now(),posts:r.posts||[]};
__t82GmCountCache.set(ymd,c);
}
const n1=_0x1060(golf),n2=_0x1060(rawGolf);
const n=c.posts.filter(p=>{
if(p.past||p.done)return false;
if((String(p.type)==='\x31'?'\uc591\ub3c4':'\uc870\uc778')!==category)return false;
if(_0x1024(p.ccName,golf)||(rawGolf&&_0x1024(p.ccName,rawGolf)))return false;
return _0x1063(_0x1060(p.ccName),n1,n2)>=95;
}).length;
return n>2?null:n;
}
async function _0x1086(ids){
if(!Array.isArray(ids)||!ids.length)return{success:false,message:'\uc0ad\uc81c\ud560 \uae00\uc774 \uc5c6\uc2b5\ub2c8\ub2e4\x2e'};
_0x1080();
const d=await _0x107e('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x6d\x79\x5f\x77\x72\x69\x74\x65\x5f\x64\x65\x6c\x65\x74\x65',{ids});
_0x1080();
return{success:true,data:d};
}
async function _0x1087(ids){
if(!Array.isArray(ids)||!ids.length)return{success:false,message:'\ub9c8\uac10\ud560 \uae00\uc774 \uc5c6\uc2b5\ub2c8\ub2e4\x2e'};
_0x1080();
const d=await _0x107e('\x2f\x62\x6f\x6f\x6b\x69\x6e\x67\x2f\x6d\x79\x5f\x77\x72\x69\x74\x65\x5f\x65\x6e\x64',{ids});
_0x1080();
return{success:true,data:d};
}
if(!window.__t82GmWatchBound){
window.__t82GmWatchBound=true;
chrome.runtime.onMessage.addListener((request,sender,sendResponse)=>{
if(!request||!['\x54\x38\x32\x5f\x47\x4d\x5f\x4d\x59\x5f\x50\x4f\x53\x54\x53','\x54\x38\x32\x5f\x47\x4d\x5f\x45\x4e\x44\x5f\x50\x4f\x53\x54\x53','\x54\x38\x32\x5f\x47\x4d\x5f\x44\x45\x4c\x45\x54\x45\x5f\x50\x4f\x53\x54\x53','\x54\x38\x32\x5f\x47\x4d\x5f\x45\x58\x50\x4f\x53\x45'].includes(request.action))return;
if(window!==window.top)return;
const job=request.action==='\x54\x38\x32\x5f\x47\x4d\x5f\x45\x58\x50\x4f\x53\x45'?(typeof request.on==='\x62\x6f\x6f\x6c\x65\x61\x6e'?_0x1083(request.on):_0x1082().then(r=>({success:true,on:r.on}))):request.action==='\x54\x38\x32\x5f\x47\x4d\x5f\x4d\x59\x5f\x50\x4f\x53\x54\x53'?(Array.isArray(request.dates)&&request.dates.length?_0x1081(request.dates.slice(0,62)):_0x107f(request)):request.action==='\x54\x38\x32\x5f\x47\x4d\x5f\x44\x45\x4c\x45\x54\x45\x5f\x50\x4f\x53\x54\x53'?_0x1086(request.ids):_0x1087(request.ids);
job.then(sendResponse).catch(err=>sendResponse({success:false,message:err.message||String(err)}));
return true;
});
}
if(!window._qRuntimeHandlerBound){
window._qRuntimeHandlerBound=true;
chrome.runtime.onMessage.addListener((request,sender,sendResponse)=>{
if(request.action==='\x50\x49\x4e\x47'){
sendResponse({pong:true,status:'\x61\x6c\x69\x76\x65'});
return true;
}
if(typeof request.isAdmin==='\x62\x6f\x6f\x6c\x65\x61\x6e'){
isDebugAdmin=request.isAdmin;
window.__golftee82_isDebugAdmin=isDebugAdmin;
}
if(isDebugAdmin){
_rawLog.call(console,"%\x63[\x41\x75\x74\x6f\x6d\x61\x54\x65\x65] \ud83d\udee1\ufe0f \uad00\ub9ac\uc790 \ub9e4\ud06c\ub85c \uba85\ub839 \uc218\uc2e0\x3a "+(request.action||''),"\x63\x6f\x6c\x6f\x72\x3a \x23\x30\x30\x65\x36\x37\x36; \x66\x6f\x6e\x74-\x73\x69\x7a\x65\x3a \x31\x33\x70\x78; \x66\x6f\x6e\x74-\x77\x65\x69\x67\x68\x74\x3a \x62\x6f\x6c\x64;");
}
if(request.action==='\x53\x54\x41\x52\x54\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'){
_0x100e({
title:`\uace8\ud504\ubaac ${request.mode==='\x74\x72\x61\x6e\x73\x66\x65\x72'?'\uc591\ub3c4\ub4f1\ub85d':'\uc870\uc778\ub4f1\ub85d'}`,
desc:`\ucd1d ${request.items?request.items.length:0}\uac74 \uc790\ub3d9\ub4f1\ub85d \uc2dc\uc791...`,
current:0,
total:request.items?request.items.length:0
});
_0x103d(request.items,request.memo,request.mode||'\x6a\x6f\x69\x6e',request.delayPreset||'\x73\x61\x66\x65',request.stepPreset||'\x68\x75\x6d\x61\x6e');
sendResponse({status:'\x73\x74\x61\x72\x74\x65\x64'});
}else if(request.action==='\x46\x4f\x52\x43\x45\x5f\x42\x41\x43\x4b\x5f\x41\x4e\x44\x5f\x52\x45\x53\x55\x4d\x45'){
const rs=request.resumeState;
if(!rs||!Array.isArray(rs.remainingItems)||rs.remainingItems.length===0){
sendResponse({status:'\x65\x6d\x70\x74\x79'});
return true;
}
if(isRegistrationRunning||isPostReplacementRunning||_priceUpdateRunning){
console.log("[\uc790\ub3d9\ubcf5\uad6c] \uc774\ubbf8 \ub9e4\ud06c\ub85c\uac00 \uc815\uc0c1 \uc2e4\ud589 \uc911\uc774\ubbc0\ub85c \uc911\ubcf5 \uc7ac\uac1c \uc0dd\ub7b5");
sendResponse({status:'\x61\x6c\x72\x65\x61\x64\x79\x5f\x72\x75\x6e\x6e\x69\x6e\x67'});
return true;
}
console.log(`\ud83d\udd04 [\uc790\ub3d9\ubcf5\uad6c] \ud398\uc774\uc9c0 \ub9ac\ub85c\ub4dc/\uc774\ub3d9 \ud6c4 \uc911\ub2e8\ub41c \uc9c0\uc810(${rs.interruptedItemLabel||''})\ubd80\ud130 \ub9e4\ud06c\ub85c \uc790\ub3d9 \uc7ac\uac1c!`);
setTimeout(async()=>{
try{
if(rs.needsHistoryBack&&(isDetailPage()||isEditPage()||/\/(?:join|transfer)?write/i.test(window.location.href))){
await _0x106e();
await _0x100c(500);
}
}catch(e){}
window.__t82ResumeFlag=(rs.macroType!=='\x52\x45\x47\x49\x53\x54\x45\x52');
if(rs.macroType==='\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45'){
_0x1070(rs.remainingItems,rs.delayPreset||'\x73\x61\x66\x65',rs.stepPreset||'\x68\x75\x6d\x61\x6e',rs.filterType||'',rs.confirmMismatch!==false,rs.customMemo||'');
}else if(rs.macroType==='\x52\x45\x47\x49\x53\x54\x45\x52'){
_0x103d(rs.remainingItems,rs.customMemo||'',rs.mode||'\x6a\x6f\x69\x6e',rs.delayPreset||'\x73\x61\x66\x65',rs.stepPreset||'\x68\x75\x6d\x61\x6e');
}else{
_0x1076(rs.remainingItems,rs.delayPreset||'\x73\x61\x66\x65',rs.stepPreset||'\x68\x75\x6d\x61\x6e',rs.filterType||'',rs.customMemo||'',rs.confirmMismatch!==false,false,Boolean(rs.forceAllEdit));
}
},250);
sendResponse({status:'\x72\x65\x73\x75\x6d\x65\x64'});
return true;
}else if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x50\x52\x49\x43\x45\x5f\x55\x50\x44\x41\x54\x45'){
if(_priceUpdateRunning||isPostReplacementRunning||isRegistrationRunning){
console.log("[\ubcc0\ub3d9\uc218\uc815] \uc774\ubbf8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc774\ubbc0\ub85c \uc774\uc804 \uc2e4\ud589 \uc815\ub9ac \ubc0f \uc7ac\uc2dc\uc791 \uc900\ube44");
shouldStopRegistration=true;
isRegistrationRunning=false;
_priceUpdateRunning=false;
isPostReplacementRunning=false;
}
_priceUpdateRunning=true;
setTimeout(()=>{
_0x1070(request.items,request.delayPreset||'\x73\x61\x66\x65',request.stepPreset||'\x68\x75\x6d\x61\x6e',request.filterType||'',request.confirmMismatch!==false,request.memo||'');
},100);
sendResponse({status:'\x73\x74\x61\x72\x74\x65\x64'});
}else if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x50\x4f\x53\x54\x5f\x52\x45\x50\x4c\x41\x43\x45\x4d\x45\x4e\x54'){
shouldStopRegistration=false;
window.shouldStopRegistration=false;
if(isPostReplacementRunning||isRegistrationRunning){
console.log("[\uad50\uccb4\uc218\uc815] \uc774\uc804 \uc2e4\ud589 \uc815\ub9ac \ubc0f \uc0c8 \uc791\uc5c5 \ucd08\uae30\ud654");
isRegistrationRunning=false;
isPostReplacementRunning=false;
}
const isFull=Boolean(request.forceAllEdit);
const initialTitle=isFull?'\uace8\ud504\ubaac \uc804\uccb4\uc218\uc815':'\uace8\ud504\ubaac \uc2a4\ub9c8\ud2b8\uc218\uc815';
_0x100e({
title:initialTitle,
desc:`\ucd1d ${request.items?request.items.length:0}\uac74 \uc2dc\uc791 \uc900\ube44 \uc911...`,
current:0,
total:request.items?request.items.length:0
});
try{sessionStorage.setItem('\x74\x38\x32\x41\x75\x74\x6f\x4d\x6f\x64\x65',request.autoMode===true?'\x31':'\x30');}catch(e){}
setTimeout(()=>{
_0x1076(request.items,request.delayPreset||'\x73\x61\x66\x65',request.stepPreset||'\x68\x75\x6d\x61\x6e',request.filterType||'',request.memo||'',request.confirmMismatch!==false,false,isFull);
},100);
sendResponse({status:'\x73\x74\x61\x72\x74\x65\x64'});
}else if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x44\x41\x54\x45\x5f\x52\x45\x53\x45\x54'){
if(isDateResetRunning||isSelectedResetRunning||isRegistrationRunning){
console.log("[\uc804\uccb4\ub9ac\uc14b] \uc774\ubbf8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc774\ubbc0\ub85c \uc774\uc804 \uc2e4\ud589 \uc815\ub9ac \ubc0f \uc7ac\uc2dc\uc791 \uc900\ube44");
shouldStopRegistration=true;
isRegistrationRunning=false;
isDateResetRunning=false;
isSelectedResetRunning=false;
}
setTimeout(()=>{
_0x107a(request.targetDate,request.filterType||'\uc804\uccb4',request.delayPreset||'\x73\x61\x66\x65',request.stepPreset||'\x68\x75\x6d\x61\x6e',request.targetDates||null,{maxTotal:+request.maxTotal||0,maxPerDate:+request.maxPerDate||0,perDateList:Array.isArray(request.perDateList)?request.perDateList:null});
},100);
sendResponse({status:'\x73\x74\x61\x72\x74\x65\x64'});
}else if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x53\x45\x4c\x45\x43\x54\x45\x44\x5f\x52\x45\x53\x45\x54'){
if(isDateResetRunning||isSelectedResetRunning||isRegistrationRunning){
console.log("[\uc120\ud0dd\ub9ac\uc14b] \uc774\ubbf8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc774\ubbc0\ub85c \uc774\uc804 \uc2e4\ud589 \uc815\ub9ac \ubc0f \uc7ac\uc2dc\uc791 \uc900\ube44");
shouldStopRegistration=true;
isRegistrationRunning=false;
isDateResetRunning=false;
isSelectedResetRunning=false;
}
setTimeout(()=>{
_0x107b(request.items,request.delayPreset||'\x73\x61\x66\x65',request.stepPreset||'\x68\x75\x6d\x61\x6e');
},100);
sendResponse({status:'\x73\x74\x61\x72\x74\x65\x64'});
}else if(request.action==='\x53\x54\x41\x52\x54\x5f\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x50\x4f\x53\x54\x5f\x44\x45\x4c\x45\x54\x45'){
_0x107d(request.targetPost).then(result=>{
sendResponse(result);
}).catch(err=>{
sendResponse({success:false,message:err.message||'\uc0ad\uc81c \ucc98\ub9ac \uc911 \uc624\ub958\uac00 \ubc1c\uc0dd\ud588\uc2b5\ub2c8\ub2e4\x2e'});
});
return true;
}else if(request.action==='\x53\x54\x4f\x50\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'||request.action==='\x53\x54\x4f\x50\x5f\x47\x4f\x4c\x46\x4d\x4f\x4e\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e'){
_0x1004();
try{_0x100f(true);}catch(e){}
try{console.log("[\uace8\ud504\ubaac] \ub4f1\ub85d\x2f\uc218\uc815\x2f\ub9ac\uc14b \uc989\uc2dc \uc911\ub2e8 \uba54\uc2dc\uc9c0 \uc218\uc2e0 (\x53\x54\x4f\x50\x5f\x52\x45\x47\x49\x53\x54\x52\x41\x54\x49\x4f\x4e)");}catch(e){}
sendResponse({status:'\x73\x74\x6f\x70\x70\x69\x6e\x67'});
return true;
}else if(request.action==='\x43\x48\x45\x43\x4b\x5f\x53\x54\x41\x54\x55\x53'){
sendResponse({isRunning:isRegistrationRunning});
}
return true;
});
}
var __t82LastProgressAt=0;
(function(){
try{const s0=_0x100c;_0x100c=function(){__t82LastProgressAt=Date.now();return s0.apply(this,arguments);};}catch(e){}
try{const h0=_0x100e;_0x100e=function(){__t82LastProgressAt=Date.now();return h0.apply(this,arguments);};}catch(e){}
})();
(function(){
const wrapJob=(fn)=>async function(){
__t82LastProgressAt=Date.now();
try{
return await fn.apply(this,arguments);
}catch(e){
try{isRegistrationRunning=false;}catch(e2){}
try{chrome.storage.local.set({isRegistrationRunning:false});}catch(e2){}
try{console.warn('[\uace8\ud504\ubaac] \uc791\uc5c5 \uc911 \uc624\ub958\ub85c \uba48\ucda4 \u2192 \uc791\uc5c5 \uc911 \ud45c\uc2dc \ud574\uc81c',e);}catch(e2){}
throw e;
}
};
try{_0x103d=wrapJob(_0x103d);}catch(e){}
try{_0x1076=wrapJob(_0x1076);}catch(e){}
try{_0x107a=wrapJob(_0x107a);}catch(e){}
try{_0x107b=wrapJob(_0x107b);}catch(e){}
})();
(function(){
try{
const SITE='\x67\x6f\x6c\x66\x6d\x6f\x6e';
let last=null,warned=false;
const STUCK_MS=5*60*1000;
const isRunning=()=>{
try{
if(typeof isRegistrationRunning==='\x75\x6e\x64\x65\x66\x69\x6e\x65\x64'||isRegistrationRunning!==true)return false;
if(!__t82LastProgressAt)__t82LastProgressAt=Date.now();
if(Date.now()-__t82LastProgressAt>STUCK_MS){
isRegistrationRunning=false;
try{chrome.storage.local.set({isRegistrationRunning:false});}catch(e){}
try{console.warn('[\uace8\ud504\ubaac] \x35\ubd84 \ub118\uac8c \uc9c4\ud589\uc774 \uc5c6\uc5b4 \uc791\uc5c5 \uc911 \ud45c\uc2dc\ub97c \ud574\uc81c\ud568');}catch(e){}
return false;
}
return true;
}catch(e){return false;}
};
const stopHere=(m)=>{
try{shouldStopRegistration=true;}catch(e){}
try{window.shouldStopRegistration=true;}catch(e){}
if(warned)return;
warned=true;
if(_0x1075()){try{console.warn('[\uc624\ud1a0\ub9e4\ud2f0] '+(m||'\ub2e4\ub978 \uacf3\uc5d0\uc11c \uc791\uc5c5 \uc911\uc774\ub77c \uba48\ucda4'));}catch(e){}return;}
try{alert('\u26d4 \uc624\ud1a0\ub9e4\ud2f0\x3a '+(m||'\uac19\uc740 \uc544\uc774\ub514\ub85c \ub2e4\ub978 \uacf3\uc5d0\uc11c \uc774\ubbf8 \uc774 \uc0ac\uc774\ud2b8 \uc791\uc5c5\uc774 \uc9c4\ud589 \uc911\uc774\ub77c \uc5ec\uae30 \uc791\uc5c5\uc744 \uba48\ucda5\ub2c8\ub2e4\x2e'));}catch(e){}
};
setInterval(()=>{
const r=isRunning();
try{if(r)chrome.storage.local.set({'\x74\x38\x32\x5f\x67\x6d\x5f\x62\x75\x73\x79\x5f\x61\x74':Date.now()});else if(last===true)chrome.storage.local.set({'\x74\x38\x32\x5f\x67\x6d\x5f\x62\x75\x73\x79\x5f\x61\x74':0});}catch(e){}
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
(function _0x1088(){
try{
if(window.top!==window)return;
if(!/(^|\.)golfmon\.net$/i.test(location.hostname))return;
if(window.__t82GmQuotaWatchOn)return;
window.__t82GmQuotaWatchOn=true;
const re=/등록\s*가능\s*횟수\s*\(\s*(\d+)\s*\)[\s\S]{0,40}?수정\s*가능\s*횟수\s*\(\s*(\d+)\s*\)/;
let lastSig='',lastAt=0;
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'\x30')}-${String(d.getDate()).padStart(2,'\x30')}`;
const check=(txt)=>{
const m=re.exec(txt||'');
if(!m)return;
const sig=m[1]+'\x2f'+m[2],now=Date.now();
if(sig===lastSig&&now-lastAt<5000)return;
lastSig=sig;lastAt=now;
const q={'\x72\x65\x67':+m[1],'\x65\x64\x69\x74':+m[2],'\x61\x74':now,'\x64':ymd(new Date())};
try{chrome.storage.local.set({'\x74\x38\x32\x47\x6d\x51\x75\x6f\x74\x61':q});}catch(e){}
try{chrome.runtime.sendMessage({'\x74\x79\x70\x65':'\x54\x38\x32\x5f\x47\x4d\x5f\x51\x55\x4f\x54\x41','\x72\x65\x67':q.reg,'\x65\x64\x69\x74':q.edit,'\x61\x74':q.at},()=>void chrome.runtime.lastError);}catch(e){}
};
new MutationObserver(muts=>{
for(const mu of muts){
if(mu.type==='\x63\x68\x61\x72\x61\x63\x74\x65\x72\x44\x61\x74\x61'){
const t=mu.target&&mu.target.nodeValue;
if(t&&t.indexOf('\uac00\ub2a5\ud69f\uc218')>=0)check((mu.target.parentNode&&mu.target.parentNode.textContent)||t);
continue;
}
for(const n of mu.addedNodes){
const t=n.nodeType===3?n.nodeValue:(n.textContent||'');
if(t&&t.indexOf('\uac00\ub2a5\ud69f\uc218')>=0)check(n.nodeType===3&&n.parentNode?n.parentNode.textContent:t);
}
}
}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
chrome.runtime.onMessage.addListener((req,sender,send)=>{
if(!req||req.action!=='\x54\x38\x32\x5f\x47\x4d\x5f\x51\x55\x4f\x54\x41\x5f\x52\x45\x41\x44')return;
let m=null;
try{m=re.exec((document.body&&document.body.innerText)||'');}catch(e){}
if(m)check(m[0]);
send({'\x73\x75\x63\x63\x65\x73\x73':true,'\x71\x76':1,'\x66\x6f\x75\x6e\x64':!!m,'\x72\x65\x67':m?+m[1]:null,'\x65\x64\x69\x74':m?+m[2]:null});
});
}catch(e){}
})();
