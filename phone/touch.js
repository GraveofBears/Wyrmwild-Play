// Touch controls for the phone version (build.py --phone puts them beside the page). By GPT.
(()=>{
const style=document.createElement('style')
style.textContent=`
#canvas,#pad,#back{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#keepB{bottom:32px!important}#hint,#view{display:none!important}#note>div,#keep>div{max-height:82dvh;overflow:auto;font-size:14px;padding:12px}
#pad{position:fixed;inset:0;pointer-events:none;z-index:3;--b:clamp(40px,12vh,58px);font:14px Georgia}
#pad button,#back,#meter{background:linear-gradient(#49331edb,#190f08db);border:1px solid #be934e;color:#ffe9b1;box-shadow:0 2px 5px #0008;text-shadow:0 1px #000;padding:0 6px;font:inherit;border-radius:10px;min-width:var(--b);height:var(--b);pointer-events:auto;touch-action:none}
#pad button.down,#back:active{background:#934222}
#pad section{position:absolute;display:flex;gap:5px;right:max(14px,env(safe-area-inset-right))}
#pad .top{left:max(10px,env(safe-area-inset-left));right:auto;top:8px}
#pad .keys{display:grid;grid-template-columns:repeat(3,1fr);bottom:max(15px,env(safe-area-inset-bottom))}
#pad .extra{right:26%;bottom:30px;grid-template-columns:repeat(4,1fr);display:grid;background:#160e08da;padding:6px;border-radius:10px}
#pad [hidden],#pad section[hidden]{display:none}
#joy{position:absolute;bottom:33%;left:max(6%,env(safe-area-inset-left));width:calc(var(--b)*2.3);aspect-ratio:1;border:1px solid #efc886ab;background:#24150755;box-shadow:inset 0 0 8px #241507aa;border-radius:50%;pointer-events:auto;display:grid;place-items:center}
#joy i{width:43%;height:43%;border-radius:50%;background:#4a2e1fbf;border:2px solid #dbb574}
#meter,#back{position:fixed;z-index:4;font:12px Georgia;left:max(8px,env(safe-area-inset-left));top:8px;height:34px}
#meter{top:auto;left:50%;transform:translateX(-50%);bottom:2px;height:auto;padding:3px 9px;pointer-events:none}
@media(orientation:portrait){body:after{content:"Turn your phone sideways to play";position:fixed;inset:0;display:grid;place-items:center;background:#170f09;color:#e8ca8f;z-index:10;font:20px Georgia}}
`
document.head.append(style)
const keys=a=>a.map(([name,key])=>'<button data-k="'+key+'">'+name+'</button>').join('')
document.body.insertAdjacentHTML('beforeend','<button id="back" hidden data-k="27">Back</button><div id="pad" hidden><section class="top">'+keys([['Ⅱ',27],['Map',77],['Book',74],['More',0]])+'</section><div id="joy"><i></i></div><section class="keys">'+keys([['Run',16],['Dive',67],['Fly',32],['Use',69],['Bite',1],['Fire',2]])+'</section><section class="extra" hidden>'+keys([['Grab',71],['Tail',88],['Lock',84],['Sense',81],['Call',70],['Roar',82],['Nest',78],['Rest',90],['Carry',89],['Crown',66],['Ring',86],['Skip',75],['Follow',49],['Attack',50],['Stay',51],['Auto',45]])+'</section></div><output id="meter">Mobile test</output>')
const pad=$('pad'),extra=pad.querySelector('.extra'),joy=$('joy'),held=new Map()
const key=(k,v)=>k<=2?send(v?3:4,k-1):send(v?1:2,k)
function update(p,next){for(let k of p.keys)if(!next.includes(k))key(k,false);for(let k of next)if(!p.keys.includes(k))key(k,true);p.keys=next}
function release(id){let p=held.get(id);if(!p)return;held.delete(id);update(p,[]);p.el.classList.remove('down');if(p.el===joy)joy.firstChild.style.transform=''}
function clear(){for(let id of held.keys())release(id);extra.hidden=true}
window.mobileState=v=>{if(pad.hidden===v)clear();pad.hidden=!v;$('back').hidden=v||!wyrmPage.info.state}
function move(e){let p=held.get(e.pointerId);if(!p)return;let x=e.clientX,y=e.clientY
if(p.el===joy){let r=joy.getBoundingClientRect(),dx=(x-r.left)/r.width*2-1,dy=(y-r.top)/r.height*2-1,s=Math.max(1,Math.hypot(dx,dy));dx/=s;dy/=s;joy.firstChild.style.transform='translate('+dx*64+'%,'+dy*64+'%)';update(p,[dx<-.33?65:dx>.33?68:0,dy<-.33?87:dy>.33?83:0].filter(Boolean))}
else if(p.el===canvas){if(playing)send(6,0,(x-p.x)*2,(y-p.y)*2);else at(e)}
p.x=x;p.y=y}
for(let el of [canvas,joy,...document.querySelectorAll('[data-k]')]){
el.onpointerdown=e=>{if(note.on||!wyrmPage.info.ready)return;e.preventDefault();wyrmSound.open();canvas.focus();el.setPointerCapture(e.pointerId)
let p={el,x:e.clientX,y:e.clientY,keys:[]};held.set(e.pointerId,p)
if(el===canvas){if(!playing){at(e);update(p,[1])}else extra.hidden=true}
else if(el===joy)move(e)
else if(+el.dataset.k===0)extra.hidden=!extra.hidden
else{el.classList.add('down');update(p,[+el.dataset.k])}}
el.onpointermove=move;el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>release(e.pointerId)}
addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();if(playing)send(8)}})
setInterval(()=>{mobileState(playing);let i=wyrmPage.info;$('meter').textContent=i.ready?(i.fps||0)+' fps  ·  '+Math.round(Module.HEAP16.byteLength/1048576)+' MiB heap':'Mobile test'},500)
})()

