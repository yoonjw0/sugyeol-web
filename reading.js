
/* Interpretation of detected geometry. No random/hash-based text selection.
   Traditional symbolism is explicitly distinguished from observable geometry. */
const ids=[2,1,3];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function points(d,id){const m=d.lines[id];if(!m||m.p.length<5)return null;const g=d.prep,w=g.mapped[0];return m.p.map(([x,y])=>[(x-w[0])*g.cw/512/g.L,(y-w[1])*g.ch/512/g.L])}
function at(p,t){const k=(p.length-1)*t,i=Math.floor(k),f=k-i,a=p[i],b=p[Math.min(i+1,p.length-1)];return a.map((v,j)=>v+(b[j]-v)*f)}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function describe(p){let a=p[0],b=p.at(-1),mid=at(p,.5),q=at(p,.25),r=at(p,.75),dx=b[0]-a[0],dy=b[1]-a[1],chord=dist(a,b);let deviations=p.map(v=>(dx*(v[1]-a[1])-dy*(v[0]-a[0]))/(chord||1));let i=deviations.reduce((best,v,k)=>Math.abs(v)>Math.abs(deviations[best])?k:best,0);return {a,b,mid,dx,dy,early:mid[1]-a[1],late:b[1]-mid[1],earlyAngle:Math.atan2(mid[1]-a[1],mid[0]-a[0])*180/Math.PI,lateAngle:Math.atan2(b[1]-mid[1],b[0]-mid[0])*180/Math.PI,dev:deviations[i],devAt:i/(p.length-1),span:Math.max(...p.map(v=>v[0]))-Math.min(...p.map(v=>v[0])),vertical:Math.max(...p.map(v=>v[1]))-Math.min(...p.map(v=>v[1])),q,r}}
export function extract(d){
 let result={};for(let id of ids){let p=points(d,id);if(p)result[id]=describe(p)}
 const g=d.prep,w=g.mapped[0],lm=g.mapped.map(([x,y])=>[(x-w[0])*g.cw/512/g.L,(y-w[1])*g.ch/512/g.L]),width=Math.abs(lm[17][0]-lm[5][0]);result.width=width;
 const h=result[2],life=result[3],heart=result[1];
 if(h&&life){let gap=dist(h.a,life.a),valid=h.a[0]<lm[9][0]-.06&&life.a[0]<lm[9][0]-.06&&Math.abs(h.a[1]-life.a[1])<.14&&h.a[1]<-.48&&life.a[1]<-.48;result.start=valid?(gap<.055?'near':gap>.12?'apart':'unclear'):'unclear';result.startGap=gap}
 if(h){
  let early=h.earlyAngle,late=h.lateAngle;
  h.direction=h.dx<.18?'unclear':Math.abs(h.dy)<.075&&Math.abs(early)<18&&Math.abs(late)<22?'straight':h.dy>.12&&Math.abs(early)<19&&late>25&&late-early>15?'turn':h.dy>.18&&early>12&&late>12?'slope':h.dy>.10&&h.late>.035?'down':h.dy<-.09?'up':'unclear';
  h.extent=h.span>width*.86?'across':h.span<width*.53?'partial':'middle';
 }
 if(heart){const x=heart.a[0],index=lm[5],middle=lm[9],nearBase=Math.abs(heart.a[1]-(index[1]+middle[1])/2)<width*.55,wide=heart.span>width*.48;
  heart.endpoint=nearBase&&wide?(Math.abs(x-index[0])<width*.15&&x<middle[0]-width*.16?'index':x>index[0]+width*.12&&x<middle[0]+width*.10?'between':Math.abs(x-middle[0])<width*.15?'middle':'unknown'):'unknown';
  heart.form=heart.dx>.25&&Math.abs(heart.dev)>.065?'curve':heart.dx>.25&&Math.abs(heart.dev)<.032?'straight':'soft';
 }
 if(life){life.form=life.vertical>.4&&life.dev<-.075?'wide':life.vertical>.4&&Math.abs(life.dev)>.075?'arc':life.vertical>.4&&Math.abs(life.dev)<.04?'narrow':'unknown';life.reach=life.b[1]>-.16?'wrist':life.b[1]<-.32?'partial':'lower'}
 return result
}
const thought={
 straight:['생각을 현실로 옮기는 결','현실의 조건을 살피고 답을 찾아가는 사고를 상징해요.','비교적 곧게 이어지는 두뇌선','현실적인 판단'],
 turn:['현실에서 시작해 상상으로','현실을 살피다가도 새로운 가능성을 떠올리는 사고를 상징해요.','초반보다 끝부분이 더 아래로 굽는 두뇌선','현실과 상상의 균형'],
 slope:['정해진 답 너머를 보는 결','익숙한 답보다 아직 없는 가능성을 상상하는 사고를 상징해요.','초반부터 끝까지 내려가는 두뇌선','상상과 직관'],
 down:['생각 끝에 남는 여백','내려가는 선은 전통적으로 상상력과 연결돼요.','끝부분이 아래로 향하는 두뇌선','상상력'],
 up:['위로 향하는 생각','위로 향하는 형상은 확인했지만, 해석을 한 유형으로 정하기 어려워요.','끝부분이 위로 향하는 두뇌선',null],
 unclear:['생각의 자취','이 사진에서는 사고 유형을 구체적으로 구분하기 어려워요.','두뇌선의 일부',null]
};
const relations={
 near:['먼저 살피고 움직이는','새로운 일을 앞두고 충분히 살피는 신중함에 빗대기도 해요.','생명선과 가까운 두뇌선 시작점'],
 apart:['나만의 판단을 따르는','스스로 판단하고 결정하려는 독립성에 빗대기도 해요.','생명선과 떨어진 두뇌선 시작점']
};
const love={
 index:['마음에 두는 사랑의 기준','사랑에서 중요하게 여기는 가치와 이상을 상징해요.','검지 아래에 가까운 감정선 끝'],
 between:['설렘과 편안함 사이','사랑의 이상과 현실적인 관계 사이의 균형을 상징해요.','검지와 중지 사이에 가까운 감정선 끝'],
 middle:['가까운 관계의 현실','관계에서 현실적인 기대와 판단을 살피는 상징으로 읽어요.','중지 부근에 가까운 감정선 끝'],
 unknown:['마음을 전하는 방식','감정선의 끝이 분명하지 않아 사랑의 성향까지 정하지 않았어요.','감정선 끝점 식별 제한']
};
export function reading(d,id,f=extract(d)){
 if(id===2&&f[2]){
  let h=thought[f[2].direction],r=relations[f.start];
  let title=h[0],body=h[1],ev=h[2];
  if(r&&h[3]){
   const names={straight:'현실을 읽는 결',turn:'가능성을 여는 결',slope:'멀리 상상하는 결',down:'생각을 펼치는 결'};
   title=r[0]+', '+names[f[2].direction];body=f.start==='near'?'출발은 신중하게, 생각은 '+({straight:'구체적으로',turn:'유연하게',slope:'넓게',down:'자유롭게'}[f[2].direction])+'. 두 선의 형태를 함께 읽은 전통적 상징이에요.':'첫 결정은 스스로, 생각은 '+({straight:'현실적으로',turn:'유연하게',slope:'새로운 가능성 쪽으로',down:'자유롭게'}[f[2].direction])+'. 두 선을 함께 읽은 전통적 상징이에요.';ev=h[2]+' · '+r[2]
  }
  if(f[2].extent==='across'&&r&&h[3]){title=r[0]+', 생각을 넓게 펼치는 결';ev+=' · 손바닥을 넓게 가로지름'}else if(f[2].extent==='middle'){ev+=' · 손바닥 중간까지 확인'}else if(f[2].extent==='partial'){ev+=' · 끝점 식별 제한'}
  return {title,body,ev,tag:'생각과 선택',key:[f[2].direction,f.start,f[2].extent].join('/'),label:h[3],detail:f[2].extent==='across'?'확인된 경로가 손바닥을 넓게 가로질러요.':f[2].extent==='partial'?'확인된 구간이 짧아 선 전체의 길이는 판단하지 않았어요.':'손바닥 중간을 지나 이어지는 경로예요.'}
 }
 if(id===1&&f[1]){
  let h=love[f[1].endpoint];let form=f[1].form==='curve'?'굽은 흐름':f[1].form==='straight'?'곧은 흐름':'완만한 흐름';
  return {title:h[0],body:h[1],ev:h[2]+' · '+form,tag:'사랑과 관계',key:[f[1].endpoint,f[1].form].join('/'),label:f[1].endpoint==='unknown'?null:h[0],detail:'관찰된 선의 형태를 읽었으며 실제 연애 성향이나 결혼 시기를 예측하지 않아요.'}
 }
 if(id===3&&f[3]){
  let form=f[3].form,reach=f[3].reach;
  let wide=form==='wide'||form==='arc';
  return {title:wide?'일상 너머의 새로운 경험':form==='narrow'?'익숙한 일상의 중심':'일상에 남은 나의 리듬',body:wide?'엄지 아래로 감싸는 곡선은 전통적으로 활동의 폭을 상징해요.':form==='narrow'?'굽은 폭이 크지 않은 형태예요. 전통 풀이에서는 활동 반경과 연결하지만 이 구간만으로 성향을 정하기는 어려워요.':'생명선은 확인됐지만 활동의 폭까지 해석하기에는 형태가 불분명해요.',ev:(wide?'둥글게 감싸는 생명선':form==='narrow'?'완만한 생명선':'생명선의 확인된 구간')+' · '+(reach==='wrist'?'손목 가까이 이어짐':reach==='lower'?'손바닥 아래로 이어짐':'끝부분 식별 제한'),tag:'일상의 흐름',key:[form,reach].join('/'),label:wide?'경험의 폭':null,detail:'손금으로 수명이나 건강은 판단하지 않아요.'}
 }
 return null
}
export function overview(d,f=extract(d)){
 const h=reading(d,2,f),l=reading(d,1,f),v=reading(d,3,f),r=relations[f.start];
 const extent=f[2]?.extent, direction=f[2]?.direction;
 let title=h?.label?h.title:l?.label?l.title:v?.label?v.title:'아직 읽어가는 손의 결';
 let body=h?.label?h.body:l?.label?l.body:v?.label?v.body:'확인된 선만 보여드려요. 구체적인 유형은 판단하기 어려워요.';
 if(h?.label){
  const start=f.start==='near'?'먼저 살피고':f.start==='apart'?'스스로 시작해':null;
  const ending=direction==='straight'?'현실에 답을 찾는 결':direction==='turn'?'가능성을 여는 결':extent==='across'?'생각을 넓게 펼치는 결':'상상으로 향하는 결';
  if(start)title=start+', '+ending;
  else if(extent==='across'&&direction!=='straight')title='넓게 펼쳐지는 생각';
  if(r)body=(f.start==='near'?'가까이 시작하는 두 선':'떨어져 시작하는 두 선')+'과 '+(extent==='across'?'손바닥을 넓게 가로지르는':direction==='straight'?'곧게 이어지는':'아래로 이어지는')+' 두뇌선.';
  else if(extent==='across')body='두뇌선이 손바닥을 넓게 지나 '+(direction==='straight'?'수평으로':'아래로')+' 이어져요.';
  else body=h.ev.split(' · ')[0]+'에서 읽은 전통적 상징이에요.';
 }
 const tags=[h?.label,r?(f.start==='near'?'신중한 시작':'독립적인 시작'):null,l?.label,v?.label].filter(Boolean);
 const evidence=[h,l,v].filter(Boolean).map(x=>x.ev);
 const detail=[f[2]&&extent==='across'?'손바닥을 넓게 가로지르는 두뇌선':f[2]&&extent==='middle'?'손바닥 중간까지 확인된 두뇌선':null,f[1]&&f[1].form==='curve'?'굽은 감정선':f[1]&&f[1].form==='soft'?'완만한 감정선':f[1]?'곧은 감정선':null,f[3]&&f[3].reach==='wrist'?'손목 가까이 이어지는 생명선':f[3]&&f[3].reach==='partial'?'생명선 끝부분 식별 제한':f[3]?'손바닥 아래로 이어지는 생명선':null].filter(Boolean);
 return {title,body,tags,ev:evidence.concat(detail),detail:detail.join(' · '),key:[h?.key,l?.key,v?.key].join('|')}
}
export function compare(a,b){const x=extract(a),y=extract(b),out=[];
 if(x[2]&&y[2]&&thought[x[2].direction][3]&&thought[y[2].direction][3]&&x[2].direction!==y[2].direction){let labels=[thought[x[2].direction][3],thought[y[2].direction][3]];out.push({title:'생각이 닿는 방향이 달라요',left:labels[0],right:labels[1],body:'같은 문제를 볼 때 서로 어떤 관점부터 떠올리는지 이야기해볼 만해요.',id:2})}
 if(relations[x.start]&&relations[y.start]&&x.start!==y.start)out.push({title:'결정을 시작하는 방식',left:x.start==='near'?'먼저 살피는 상징':'스스로 판단하는 상징',right:y.start==='near'?'먼저 살피는 상징':'스스로 판단하는 상징',body:'두뇌선과 생명선의 시작 위치가 서로 달라요.',id:2});
 if(x[1]&&y[1]&&x[1].endpoint!=='unknown'&&y[1].endpoint!=='unknown'&&x[1].endpoint!==y[1].endpoint)out.push({title:'사랑에서 바라보는 것',left:love[x[1].endpoint][0],right:love[y[1].endpoint][0],body:'감정선의 끝점에서 다른 전통적 상징을 읽었어요.',id:1});
 if(!out.length){
 const extent={across:'손바닥을 넓게 가로지름',middle:'손바닥 중간까지 확인',partial:'끝점 식별 제한'},form={curve:'굽은 흐름',straight:'곧은 흐름',soft:'완만한 흐름'},reach={wrist:'손목 가까이 이어짐',lower:'손바닥 아래로 이어짐',partial:'끝부분 식별 제한'};
 if(x[2]&&y[2]&&x[2].extent!==y[2].extent)out.push({title:'생각의 선이 뻗는 거리',left:extent[x[2].extent],right:extent[y[2].extent],body:'검출된 두뇌선의 범위가 달라요. 전체 길이 차이로 단정하지는 않아요.',id:2});
 else if(x[1]&&y[1]&&x[1].form!==y[1].form)out.push({title:'마음의 선이 굽는 방식',left:form[x[1].form],right:form[y[1].form],body:'감정선의 굴곡에서 서로 다른 모습이 보여요.',id:1});
 else if(x[3]&&y[3]&&x[3].reach!==y[3].reach)out.push({title:'생활의 선이 이어지는 곳',left:reach[x[3].reach],right:reach[y[3].reach],body:'생명선의 확인된 끝 위치가 달라요. 수명과는 관계없어요.',id:3});
 else for(let id of [2,1,3]){let u=reading(a,id,x),v=reading(b,id,y);if(!u||!v)continue;if(u.key===v.key&&u.label&&v.label){out.push({title:'두 손에서 만난 같은 상징',left:u.label,right:v.label,body:'비슷한 손금 유형이 확인됐어요. 실제 성향까지 같다는 뜻은 아니에요.',id});break}if(u.key!==v.key){out.push({title:'같은 선, 조금 다른 모습',left:u.ev,right:v.ev,body:'사진에서 확인된 형태의 차이예요. 성향이나 궁합을 단정하지 않아요.',id});break}}
 }
 return out[0]||{title:'나란히 놓인 두 손',left:'확인된 손금',right:'확인된 손금',body:'두 사람의 차이를 구체적으로 해석하기에는 관찰 근거가 충분하지 않아요.',id:2}
}
