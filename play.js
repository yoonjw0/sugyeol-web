
(()=>{
'use strict';
const by=id=>document.getElementById(id), scene=by('gameScene'), cv=by('cv');
let autoJob=null,autoState='',drag=null, tap=null, cameraStream=null, camGeneration=0;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const button=(txt,fn,cls='')=>{const b=make('button',cls,txt);b.type='button';b.onclick=fn;return b};
const palm='M44 158Q28 139 25 112L11 95Q5 85 13 81Q19 78 26 87L41 105L34 44Q33 35 41 33Q49 32 51 42L61 85L62 20Q62 10 72 10Q81 10 81 20L84 84L95 29Q97 20 105 22Q114 24 111 35L103 91L124 61Q130 54 136 59Q143 64 138 73L123 113Q121 144 104 158Z';
const guideSvg='<svg class="cameraGuide" viewBox="0 0 200 250" aria-hidden="true"><g transform="translate(22 28) scale(1.08)" fill="#ffffff08" stroke="#f6d4b0" stroke-width="1.7" stroke-dasharray="4 4"><path d="'+palm+'"/></g><path d="M100 15V235M15 125H185" stroke="#f7e8d5" opacity=".32" stroke-dasharray="3 7"/><g fill="none" stroke="#f7e8d5" stroke-width="2"><path d="M12 33V12H33M167 12H188V33M12 217V238H33M167 238H188V217"/></g></svg>';
const camera=make('dialog');camera.id='cameraScene';camera.innerHTML='<div class="camtop"><b>손바닥을 보여주세요</b><button id="cameraExit" type="button">닫기</button></div><div class="cameraStage"><video id="cameraVideo" playsinline autoplay muted></video>'+guideSvg+'</div><div class="camcopy"><p id="cameraText">손을 편하게 펴고 화면 가운데에 맞춰요.</p></div><div class="camcontrols"><label>앨범<input id="camAlbum" type="file" accept="image/*,.heic,.heif"></label><button id="camSnap" class="shutter" disabled>촬영</button><label>기본 카메라<input id="camNative" type="file" capture="environment" accept="image/*"></label></div><div class="cam-hint">촬영한 사진은 개인 모드에서 기기 안에서 처리돼요.</div>';document.body.append(camera);
const original=by('capture');original.hidden=true;const openCam=button('사진 촬영',async()=>{const gen=++camGeneration;camera.showModal();by('cameraText').textContent='카메라를 준비하고 있어요.';try{if(!navigator.mediaDevices?.getUserMedia)throw Error();const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1600},height:{ideal:1200}},audio:false});if(gen!==camGeneration||!camera.open){stream.getTracks().forEach(t=>t.stop());return}cameraStream=stream;by('cameraVideo').srcObject=stream;await by('cameraVideo').play();if(gen!==camGeneration)return;by('camSnap').disabled=false;by('cameraText').textContent='손목부터 손끝까지, 가이드 안에 들어오면 촬영해요.'}catch(e){if(gen===camGeneration)by('cameraText').textContent='카메라 권한을 사용할 수 없어요. 아래 기본 카메라나 앨범으로 진행하세요.'}},'picker primary');openCam.id='openCamera';original.after(openCam);
function stopCam(){camGeneration++;cameraStream?.getTracks().forEach(t=>t.stop());cameraStream=null;by('cameraVideo').srcObject=null;by('camSnap').disabled=true}
camera.addEventListener('close',stopCam);by('cameraExit').onclick=()=>camera.close();
by('camSnap').onclick=()=>{let v=by('cameraVideo');if(!v.videoWidth)return;const c=document.createElement('canvas');const s=Math.min(1,1600/Math.max(v.videoWidth,v.videoHeight));c.width=Math.round(v.videoWidth*s);c.height=Math.round(v.videoHeight*s);c.getContext('2d').drawImage(v,0,0,c.width,c.height);camera.close();load(c.toDataURL('image/jpeg',.9),'촬영한 손바닥')};
for(const id of ['camAlbum','camNative'])by(id).onchange=e=>{let f=e.target.files?.[0];e.target.value='';if(!f)return;camera.close();const r=new FileReader();r.onload=()=>load(r.result,'선택한 손바닥');r.onerror=()=>{by('uploadStatus').textContent='사진을 읽지 못했어요. 다시 선택해주세요.'};r.readAsDataURL(f)};
const prevLoad=load;load=function(src,name,key){autoJob=null;autoState=key?'':'queued';prevLoad(src,name,key)};
const prevRefresh=refresh;refresh=function(){prevRefresh();enhanceScene()};
const prevMsg=msg;msg=function(s){prevMsg(s);if(autoState==='running'&&!confirmed)enhanceScene()};
function enhanceScene(){
 if(main.classList.contains('empty')||workspace!=='observe')return;
 if(!confirmed){
  if(autoState==='queued'&&raw.width){autoState='running';let original=img;autoJob=original;setTimeout(async()=>{try{if(autoJob!==original||img!==original||confirmed)return;const model=await detector();if(autoJob!==original||img!==original||confirmed)return;const detected=model.detect(raw);if(detected.landmarks.length!==1){autoState='failed';refresh();return}const p=detected.landmarks[0];axes=[0,9,2].map(i=>[p[i].x*raw.width,p[i].y*raw.height]);const openFinger=i=>{let a=p[i],b=p[i+1],c=p[i+3],u=[(a.x-b.x)*raw.width,(a.y-b.y)*raw.height],v=[(c.x-b.x)*raw.width,(c.y-b.y)*raw.height];return (u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)||1)<-.60};const valid=geom()&&p.every(q=>q.x>-.01&&q.x<1.01&&q.y>-.01&&q.y<1.01)&&[5,9,13,17].filter(openFinger).length>=3;if(valid){autoState='aligned';mode='';by('confirmAxes').click();refresh()}else{axes=[];mode='axes';autoState='failed';refresh()}}catch(e){if(autoJob===original){autoState='failed';refresh()}}},20)}
  if(autoState==='running'){scene.replaceChildren(make('div','auto-state','손의 위치를 찾는 중…'));const o=make('i','auto-orbit');scene.firstChild.prepend(o);scene.append(make('h2','scene-title','손바닥을 살펴보고 있어요'),make('p','scene-text','자동 정렬이 어려우면 직접 맞출 수 있어요.'),button('직접 맞추기',()=>{autoJob=null;autoState='failed';by('calibrate').click();refresh()}));return}
  if(autoState==='found'&&geom()){
   scene.replaceChildren(make('div','scene-top','손의 방향 찾기 완료'),make('h2','scene-title','이렇게 맞춰볼게요'),make('p','scene-text','사진 위의 점을 끌어서 위치를 바꿀 수 있어요.'));
   const g=make('div','scene-actions');g.append(button('다시 맞추기',()=>{autoState='failed';by('calibrate').click();refresh()}),button('이대로 시작 →',()=>{by('confirmAxes').click();autoState='';refresh()},'primary'));scene.append(g);return;
  }
  if(autoState==='failed'){if(!geom())mode='axes';const h=scene.querySelector('.scene-title');if(h)h.textContent=['손목 가운데를 톡','중지 아래를 톡','엄지 아래를 톡','이대로 시작할까요?'][Math.min(axes.length,3)];let p=scene.querySelector('.scene-text');if(p)p.textContent='자동 정렬이 어려워요. 손을 다시 촬영하거나 사진 위에서 세 점을 톡 눌러주세요.';if(geom()){autoState='found';enhanceScene()}return}
  return;
 }
 if(!isDemo&&axes.length===3&&!lines.slice(0,5).some(l=>l.p.length)&&autoJob!==('trace'+loadGeneration)){autoJob='trace'+loadGeneration;setTimeout(()=>{if(!confirmed||autoJob!==('trace'+loadGeneration))return;by('traceAll').click();refresh()},30)}
 const l=lines[selected],m=calc(l);
 if(autoState==='aligned'){const top=scene.querySelector('.scene-top');if(top)top.firstChild.textContent='자동 정렬 · 손금 '+String(selected+1).padStart(2,'0')+' / 05'}
 if(!l.verified&&m){const p=scene.querySelector('.scene-text');if(p)p.textContent='색깔 선이 실제 손금과 맞으면 사진 위의 선을 톡 눌러주세요.';const b=[...scene.querySelectorAll('button')].find(b=>b.textContent==='이 선 확인 완료 ✓');if(b){b.textContent='맞아요 →';b.classList.remove('full')}const g=scene.querySelector('.scene-actions');if(g&&!g.querySelector('.skipLine'))g.append(button('잘 안 보여요',()=>pick((selected+1)%5),'skipLine full'))}
 if(!l.verified&&!m){let p=scene.querySelector('.scene-text');if(p)p.textContent='선이 보이지 않으면 다음 장면으로 넘어가도 괜찮아요.'}
 if(reviewed().length){let g=scene.querySelector('.scene-actions');if(g&&!scene.querySelector('.finishEarly'))scene.append(button('여기까지 감정서 보기',()=>setWorkspace('report'),'finishEarly'));}
 if(l.verified){let p=scene.querySelector('.scene-text');if(p&&selected===1)p.textContent=m.angle>15&&m.angle<90?'손날 아래로 흐르는 선. 전통 풀이에서는 상상력의 상징이에요.':Math.abs(m.angle)<=15?'수평에 가까운 선. 전통 풀이에서는 현실적 사고의 상징이에요.':'전형적 분류와 달라, 한 가지 의미로 단정하지 않아요.';const d=make('details','compact-topic');const q=make('summary',null,'다른 이야기로 읽기');const s=make('select');themes.forEach((t,i)=>{const o=make('option',null,t[0]);o.value=i;o.selected=theme===i;s.append(o)});s.onchange=()=>{theme=Number(s.value);renderTopics();updateExperience()};d.append(q,s);scene.append(d)}
}
function canvasPoint(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*N/b.width,(e.clientY-b.top)*N/b.height]}
function nearSegment(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
cv.addEventListener('pointerdown',e=>{if(mode)return;const p=canvasPoint(e);if(!confirmed&&geom()){const i=axes.findIndex(a=>Math.hypot(...frame.to(a).map((x,j)=>x-p[j]))<42);if(i>=0){e.preventDefault();e.stopImmediatePropagation();const f=frame;drag={i,from:f.from};cv.setPointerCapture(e.pointerId);return}}if(confirmed&&performance.now()>pinchUntil&&!pinch)tap={p,id:e.pointerId}},true);
cv.addEventListener('pointermove',e=>{if(!drag)return;e.stopImmediatePropagation();const p=drag.from(canvasPoint(e));axes[drag.i]=[Math.max(0,Math.min(raw.width-1,p[0])),Math.max(0,Math.min(raw.height-1,p[1]))];render()},true);
cv.addEventListener('pointerup',e=>{if(drag){e.stopImmediatePropagation();drag=null;if(!geom()){autoState='failed';mode='axes';axes=[]}refresh();return}if(!tap||tap.id!==e.pointerId||mode||!confirmed||pinch||performance.now()<pinchUntil){tap=null;return}const p=canvasPoint(e),start=tap.p;tap=null;if(Math.hypot(p[0]-start[0],p[1]-start[1])>20)return;const l=lines[selected];if(!l.verified&&l.p.length>1&&l.p.slice(1).some((q,i)=>nearSegment(p,frame.to(l.p[i]),frame.to(q))<28)){by('verify').click();refresh()}},true);
cv.addEventListener('pointercancel',()=>{drag=null;tap=null});
let pinch=null,pinchUntil=0;
cv.addEventListener('touchstart',e=>{if(e.touches.length===2&&confirmed&&!mode){tap=null;drag=null;pinch={distance:Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),zoom};e.preventDefault()}},{passive:false});
cv.addEventListener('touchmove',e=>{if(!pinch||e.touches.length!==2)return;e.preventDefault();let d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);zoom=Math.max(.8,Math.min(1.8,pinch.zoom*d/Math.max(1,pinch.distance)));tap=null;render()},{passive:false});
cv.addEventListener('touchend',e=>{if(pinch){pinch=null;tap=null;pinchUntil=performance.now()+300;}},{passive:true});
cv.addEventListener('touchcancel',()=>{pinch=null;tap=null;pinchUntil=performance.now()+300});
const fixAxis=button('정렬 수정',()=>{if(confirmed&&!confirm('정렬을 바꾸면 기존에 확인한 손금 경로가 초기화돼요. 계속할까요?'))return;autoJob=null;autoState='found';confirmed=false;lines=fresh();mode='';workspace='observe';refresh()});by('viewerTools').append(fixAxis);
window.sugyeolGuidePalm=palm;
})();
