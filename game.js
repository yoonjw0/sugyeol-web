
(() => {
'use strict';
const $id=id=>document.getElementById(id);
const viewer=document.querySelector('.viewer'), right=document.querySelector('.right'), layout=document.querySelector('.layout');
const scene=document.createElement('section');scene.id='gameScene';scene.setAttribute('aria-label','현재 손금 장면');right.prepend(scene);
main.insertBefore($id('workspace'),layout);
const journey=document.querySelector('.journey');document.querySelector('header').append(journey);journey.hidden=true;
const rail=document.createElement('div');rail.id='gameChapterRail';rail.hidden=true;viewer.prepend(rail);
const toolsBtn=document.createElement('button');toolsBtn.id='gameTools';toolsBtn.type='button';toolsBtn.textContent='도구';toolsBtn.setAttribute('aria-expanded','false');document.querySelector('.canvaswrap').append(toolsBtn);toolsBtn.onclick=()=>{const open=$id('viewerTools').classList.toggle('tools-open');toolsBtn.setAttribute('aria-expanded',String(open));toolsBtn.textContent=open?'도구 닫기':'도구'};
const dialog=document.createElement('dialog');dialog.id='detailDialog';dialog.setAttribute('aria-labelledby','detailTitle');document.body.append(dialog);
const heading=document.querySelector('.heroCopy h2');heading.innerHTML='손끝에서<br>나를 발견하다.';
document.querySelector('.heroCopy p').textContent='손금을 하나씩 읽어보는 작은 여정.';
document.querySelector('.heroCopy .eyebrow').textContent='나만의 손금 이야기';
document.querySelector('.heroArt').innerHTML='<div class="artCaption"><strong>손의 지도</strong><span>01 / 05</span></div><svg aria-hidden="true" viewBox="0 0 360 250" fill="none"><defs><radialGradient id="halo"><stop stop-color="#79778f" stop-opacity=".42"/><stop offset="1" stop-color="#79778f" stop-opacity="0"/></radialGradient><linearGradient id="handtone" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a9a4b9" stop-opacity=".23"/><stop offset="1" stop-color="#757a95" stop-opacity=".06"/></linearGradient></defs><circle cx="180" cy="125" r="115" fill="url(#halo)"/><g stroke="#a9b0c6" opacity=".42"><circle cx="180" cy="125" r="108" stroke-dasharray="1 7"/><circle cx="180" cy="125" r="89" stroke-width=".6"/><path d="M180 9V241M63 125H297" stroke-dasharray="2 5" stroke-width=".6"/></g><path d="M142 231Q116 209 108 178L76 145Q63 132 72 122Q81 114 91 125L119 150L106 65Q104 52 116 49Q128 47 132 60L149 120L151 30Q151 17 164 17Q177 17 177 31L180 117L198 42Q202 30 213 34Q225 38 220 52L207 129L237 89Q244 80 254 86Q264 92 257 105L236 154Q235 204 209 231Z" fill="url(#handtone)" stroke="#d5d3de" stroke-width="1.5" stroke-linejoin="round"/><g stroke="#b9b7cd" opacity=".38" stroke-width=".7"><path d="M115 86L134 82M153 70H176M194 78L213 82M232 118L248 127M107 167Q129 175 127 199M153 213Q170 183 158 162M188 194Q212 180 220 158M146 133Q179 124 208 143"/></g><g stroke-linecap="round" stroke-width="2.4"><path d="M126 151Q179 161 153 216" stroke="#edb69b"/><path d="M126 151Q172 155 221 183" stroke="#a8d4ef"/><path d="M146 132Q184 140 225 150" stroke="#dbc5e6"/><path d="M180 218Q177 183 182 147" stroke="#e8d49d" stroke-dasharray="4 5"/></g><g fill="#edb69b"><circle cx="126" cy="151" r="3"/><circle cx="153" cy="216" r="3"/></g><g stroke="#edb69b" stroke-width=".8"><path d="M126 151L61 177H28M153 216L132 237H94"/><circle cx="61" cy="177" r="2" fill="#edb69b"/></g><text x="27" y="170" font-size="10" fill="#e6b99f">01</text><text x="278" y="239" font-size="10" fill="#a9b0c6">관찰 도해</text></svg>';
$id('helpBtn').textContent='안내';
document.querySelector('.topics .sectionRow b').textContent='어떤 이야기가 궁금한가요?';
$id('demoBtn').textContent='사진 없이 체험하기 →';
$id('guide').insertAdjacentHTML('beforeend','<button id="gameClear" style="width:100%">현재 사진과 분석 삭제</button>');
$id('gameClear').onclick=()=>{$id('guide').close();if(!main.classList.contains('empty'))$id('clearSession').click();sync()};
function btn(txt, fn, opts={}){const b=document.createElement('button');b.type='button';b.textContent=txt;b.onclick=fn;if(opts.primary)b.classList.add('primary');if(opts.full)b.classList.add('full');b.disabled=!!opts.disabled;return b}
function el(tag,cl,txt){const e=document.createElement(tag);if(cl)e.className=cl;if(txt!==undefined)e.textContent=txt;return e}
function group(parent,...nodes){const e=el('div','scene-actions');e.append(...nodes);parent.append(e);return e}
function lineSummary(m,i){if(!m)return '';if(i===0)return '엄지 아래의 곡선은 전통 손금에서 생활력의 상징으로 읽어요.';if(i===1)return m.angle>15&&m.angle<90?'손날 아래로 향하는 선은 전통적으로 상상력과 직관을 상징해요.':Math.abs(m.angle)<=15?'수평에 가까운 선은 전통적으로 현실적 사고를 상징해요.':'방향이 전형적 분류와 달라 유형을 단정하지 않아요.';if(i===2)return '손가락 아래의 이 선은 전통적으로 관계와 감정 표현을 상징해요.';if(i===3)return '손바닥 중앙의 이 선은 전통적으로 진로와 사회적 역할을 상징해요.';return '약지 아래의 이 선은 전통적으로 명예와 성취를 상징해요.'}
function openDetail(){const l=lines[selected],m=calc(l);dialog.replaceChildren();const head=el('div','dialog-head');let h=el('h2',null,defs[selected][0]+' · 관찰 기록');h.id='detailTitle';head.append(h,btn('닫기',()=>dialog.close()));dialog.append(head);dialog.append(el('p','muted',l.verified?'검수된 경로':'후보 경로 · 검수 전'));let metrics=$id('metrics').cloneNode(true);metrics.removeAttribute('id');dialog.append(metrics);let p=el('div');p.innerHTML=$id('profile').innerHTML;dialog.append(p,el('p',null,l.verified&&m?interpret(m,selected):'검수 후 풀이가 제공됩니다.'),el('p','scene-note','길이: 손목–중지 시작점 기준. 방향각: 엄지 반대쪽 수평축 기준. 분기와 단절은 직접 표시한 결과입니다. 전통적 상징 풀이이며 과학적 예측이 아닙니다.'));group(dialog,btn('측정값 저장',()=>$id('export').click()),btn('사진 저장',()=>$id('saveImg').click()));if(!dialog.open)dialog.showModal()}
let editingOpen=false, lastKey='', lastActive=false;
function go(i){editingOpen=false;pick(i);window.scrollTo({top:0,behavior:'instant'})}
function next(){const i=Array.from({length:5},(_,k)=>(selected+1+k)%5).find(k=>!lines[k].verified&&k!==selected);if(i!==undefined)go(i);else if(reviewed().length)setWorkspace('report');else go((selected+1)%5)}
function action(id){return ()=>{$id(id).click();sync()}}
function sync(){
 const active=!main.classList.contains('empty');document.body.classList.toggle('game-active',active);journey.hidden=!active;if(!active){scene.hidden=true;rail.hidden=true;lastActive=false;return}
 main.dataset.area=confirmed?workspace:'observe';scene.hidden=false;rail.hidden=!confirmed||workspace!=='observe';if(confirmed&&workspace!=='observe'){main.insertBefore($id('workspace'),layout)}else{layout.after($id('workspace'))}
 if(confirmed&&workspace!=='observe')return;
 const key=confirmed?'line'+selected:'axis'+axes.length;
 if(!lastActive||key!==lastKey){editingOpen=false;lastKey=key;scene.classList.remove('game-nudge');void scene.offsetWidth;scene.classList.add('game-nudge')}lastActive=true;
 scene.replaceChildren();let top=el('div','scene-top');
 if(!confirmed){
  top.append(el('span',null,'준비 · 기준축 정렬'),el('span',null,Math.min(axes.length,3)+' / 3'));scene.append(top);
  const captions=['손목 중앙을 눌러주세요.','중지 시작점을 눌러주세요.','엄지 쪽 기준점을 눌러주세요.','기준축을 확인하세요.'];
  scene.append(el('h2','scene-title',captions[Math.min(axes.length,3)]),el('p','scene-text',axes.length<3?'사진 위에서 기준점을 차례로 선택하세요.':'수직축과 수평축이 손의 방향에 맞는지 확인하세요.'));
  group(scene,btn($id('autoAxes').disabled?'정렬 중…':'자동 정렬',()=>{const r=$id('autoAxes').onclick();sync();Promise.resolve(r).finally(sync)},{disabled:$id('autoAxes').disabled}),btn(axes.length?'다시 지정':'90° 회전',action(axes.length?'calibrate':'rotate')),btn('정렬 완료 →',action('confirmAxes'),{primary:true,full:true,disabled:!geom()}));
  const statusText=$id('status').textContent;if(/AI|불안정|검출|불러오지|회전하려면/.test(statusText))scene.append(el('p','scene-note',statusText));
  const note=el('details','scene-edit');note.append(el('summary',null,'촬영 품질 및 안내'),el('p',null,$id('quality').textContent));scene.append(note);return;
 }
 const l=lines[selected],m=calc(l),n=reviewed().length;scene.style.setProperty('--line-accent',defs[selected][1]);rail.style.setProperty('--line-accent',defs[selected][1]);
 top.append(el('span',null,'손금 '+String(selected+1).padStart(2,'0')+' / 05'),el('span',null,n+'개 확인 완료'));scene.append(top);
 const chapters=rail;chapters.replaceChildren();chapters.setAttribute('aria-label','손금 선택');
 defs.slice(0,5).forEach((d,i)=>{let b=btn('',()=>go(i));b.setAttribute('aria-pressed',String(i===selected));b.dataset.done=String(lines[i].verified);b.append(el('span',null,(lines[i].verified?'✓ ':'')+d[0]));chapters.append(b)});
 scene.append(el('h2','scene-title',defs[selected][0]));
 const text=l.verified?lineSummary(m,selected):m?'색으로 표시된 선이 실제 주름과 일치하는지 확인해주세요.':'선이 아직 확인되지 않았어요. 후보를 찾거나 직접 그려주세요.';
 scene.append(el('p','scene-text',text));
 if(m){let ms=el('div','scene-metrics');[['길이',m.length.toFixed(1)+'%'],['방향',m.angle.toFixed(1)+'°'],['굴곡',m.curve.toFixed(2)]].forEach(([k,v])=>{let d=el('div');d.append(el('small',null,k),el('b',null,v));ms.append(d)});scene.append(ms)}
 if(l.verified){group(scene,btn('측정 자세히',openDetail),btn(n===5?'감정서 보기 →':'다음 손금 →',next,{primary:true}));group(scene,btn('경로 수정',()=>{editingOpen=!editingOpen;sync()}),btn('이 손금 상담',()=>setWorkspace('talk'))).classList.add('secondary-actions')}
 else{group(scene,btn(editingOpen?'편집 닫기':'경로 수정',()=>{editingOpen=!editingOpen;sync()}),btn('다음 선',()=>go((selected+1)%5)),btn('이 선 확인 완료 ✓',action('verify'),{primary:true,full:true,disabled:!m}));if(!m)group(scene,btn('자동 후보 찾기',action('autoTrace'),{full:true}))}
 if(editingOpen||['trace','branch','gap'].includes(mode)){const d=el('div','scene-edit');d.append(el('p',null,['trace','branch','gap'].includes(mode)?$id('traceHelp').textContent:'사진에서 경로를 보정할 수 있어요.'));group(d,btn('직접 그리기',action('editTrace')),btn('자동 추적',action('autoTrace')),btn('분기 추가',action('addBranch'),{disabled:!m}),btn('단절 표시',action('addGap'),{disabled:!m}),btn('되돌리기',action('undo')),btn('선 지우기',()=>{clearLine.click();sync()}));scene.append(d)}
 scene.append(el('p','scene-note',isDemo?'체험용 도해 · 실제 측정 아님':'전통 손금 풀이 · 과학적 운세 예측 아님'));
}
let swipeStart=null;scene.addEventListener('touchstart',e=>{if(e.target.closest('button,details,input'))return;swipeStart=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});scene.addEventListener('touchend',e=>{if(!swipeStart||!confirmed||editingOpen)return;const t=e.changedTouches[0],dx=t.clientX-swipeStart[0],dy=t.clientY-swipeStart[1];swipeStart=null;if(Math.abs(dx)>75&&Math.abs(dx)>2*Math.abs(dy))go((selected+(dx<0?1:4))%5)},{passive:true});scene.addEventListener('touchcancel',()=>{swipeStart=null},{passive:true});
const beforeRefresh=refresh;refresh=function(){beforeRefresh();sync()};
const beforeWorkspace=setWorkspace;setWorkspace=function(t){beforeWorkspace(t);sync();window.scrollTo({top:0,behavior:'instant'})};
linkLine=function(i){workspace='observe';go(i);updateExperience();sync()};
const beforeLoad=load;load=function(...args){editingOpen=false;lastKey='';beforeLoad(...args);window.scrollTo({top:0,behavior:'instant'})};
const priorHome=$id('homeBtn').onclick;$id('homeBtn').onclick=function(e){priorHome.call(this,e);sync()};
const oldQuality=qualityCheck;qualityCheck=function(){const r=oldQuality();sync();return r};
const beforeMsg=msg;msg=function(s){beforeMsg(s);if(!main.classList.contains('empty')&&!confirmed)sync()};
const priorVerify=$id('verify').onclick;$id('verify').onclick=function(e){priorVerify.call(this,e);editingOpen=false;sync();if(lines[selected]?.verified){scene.classList.remove('game-nudge');void scene.offsetWidth;scene.classList.add('game-nudge');window.scrollTo({top:0,behavior:'instant'})}};
const priorTrace=$id('editTrace').onclick;$id('editTrace').onclick=function(e){priorTrace.call(this,e);editingOpen=true;sync()};
const priorBranch=$id('addBranch').onclick;$id('addBranch').onclick=function(e){priorBranch.call(this,e);editingOpen=true;sync()};
const priorGap=$id('addGap').onclick;$id('addGap').onclick=function(e){priorGap.call(this,e);editingOpen=true;sync()};
$id('gridBtn').textContent='기준축';$id('enhance').textContent='주름 강조';$id('allBtn').textContent='모든 선';$id('zoomBtn').textContent='확대';
const oldChat=renderChat;renderChat=function(){oldChat();if(chat.length){const last=$id('chatLog').lastElementChild;if(last)last.setAttribute('tabindex','-1')}};
sync();
})();
