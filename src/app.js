import {parseProfile,loadProfile,saveProfile,deleteProfile,needsRefresh} from './profile.js';
import {getFortune,koreanToday} from './fortune.js';
const $=id=>document.getElementById(id);let active=null,personal=null,isDemo=false,renderedDate='',remembered=false,lastNotice='';
const example={year:2000,month:5,day:15,hour:9,minute:30,calendar:'solar',leap:false,unknownTime:false,gender:'unspecified'};
function storage(){return window.localStorage;}
function form(p=example){for(const k of ['year','month','day','calendar','gender'])$(k).value=p[k];$('time').value=String(p.hour).padStart(2,'0')+':'+String(p.minute).padStart(2,'0');$('unknown').checked=p.unknownTime;$('leap').checked=p.leap;sync();}
function sync(){$('time').disabled=$('unknown').checked;$('leap-label').hidden=$('calendar').value!=='lunar';if($('calendar').value!=='lunar')$('leap').checked=false;}
$('calendar').addEventListener('change',sync);$('unknown').addEventListener('change',sync);
function showForm(){for(const el of document.querySelectorAll('[aria-invalid]'))el.removeAttribute('aria-invalid');if(personal)form(personal);else {$('profile-form').reset();sync();}$('remember').checked=remembered;$('welcome').hidden=false;$('dashboard').hidden=true;$('edit').hidden=true;$('cancel').hidden=!active;$('form-error').textContent='';$('form-status').textContent='';window.scrollTo(0,0);$('year').focus();}
function render(p,demo=false,message='',focus=true){
 const result=getFortune(p);active=p;isDemo=demo;renderedDate=result.today.date;$('welcome').hidden=true;$('dashboard').hidden=false;$('edit').hidden=false;
 $('today-date').textContent=renderedDate.replaceAll('-','. ')+' · 한국 시간';
 $('result-heading').textContent=demo?'오늘의 운세 예시':'오늘의 운세';
 $('profile-summary').textContent=(demo?'가상 예시 · ':'')+`${p.calendar==='solar'?'양력':'음력'} ${p.year}.${p.month}.${p.day}${p.leap?' (윤달)':''} · ${p.unknownTime?'출생시간 미상':String(p.hour).padStart(2,'0')+':'+String(p.minute).padStart(2,'0')}`;
 lastNotice=message;const notice=demo?'가상 정보로 보는 예시예요. 내 정보를 입력하면 나의 결과를 확인할 수 있어요.':message;$('notice').hidden=!notice;$('notice').textContent=notice;
 const s=result.today.score;$('score').textContent=s;
 $('score-title').textContent=s>=80?'작은 시작이 기대되는 하루':s>=60?'나만의 리듬을 찾아가는 하루':'잠깐 쉬어가도 괜찮은 하루';
 $('score-description').textContent=result.today.description;
 const points=result.days.map((d,i)=>[50+i*100,108-d.score]);
 $('chart').innerHTML=`<svg viewBox="0 0 400 116" preserveAspectRatio="none">
   <path d="M0 8H400M0 58H400M0 108H400" stroke="#d8ddcf" fill="none"/>
   <path d="M300 8V108" stroke="#899383" stroke-dasharray="3 4"/>
   <polyline points="${points.map(point=>point.join(',')).join(' ')}" stroke="#42684c" stroke-width="2" vector-effect="non-scaling-stroke" fill="none"/>
   ${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===2?5:4}" fill="#42684c"/>`).join('')}
 </svg>`;
 $('chart-values').innerHTML=result.days.map((d,i)=>`<li${i===2?' class="current"':''}>${['그제','어제','오늘'][i]}<time datetime="${d.date}">${d.date.slice(5).replace('-','.')}</time><strong>${d.score}점</strong></li>`).join('')+'<li aria-label="내일 ? (미공개)">내일<span aria-hidden="true" class="chart-empty-date"></span><strong>?</strong></li>';
 $('trend').textContent=result.trend;
 const names=['금전운','연애운','일·공부운','대인운'];
 $('fields').replaceChildren();
 result.today.fields.forEach((f,i)=>{
  const row=document.createElement('div');row.className='field';
  const heading=document.createElement('h3');heading.textContent=names[i];
  const score=document.createElement('span');score.className='field-score';score.textContent=f.score+'점';heading.append(score);
  const text=document.createElement('p');text.textContent=f.text;
  row.append(heading,text);$('fields').append(row);
 });
 $('caution').textContent=result.today.caution;$('pillars').textContent='계산 확인 · '+Object.entries(result.today.pillars).filter(([k])=>!p.unknownTime||k!=='hour').map(([k,v])=>({year:'연주',month:'월주',day:'일주',hour:'시주'}[k])+' '+v).join(' / ')+' · 오늘 일진 '+result.today.daily;
 $('delete').hidden=demo;if(focus){window.scrollTo(0,0);$('result-heading').focus();}
}
$('profile-form').addEventListener('submit',e=>{
 e.preventDefault();$('form-status').textContent='';for(const el of document.querySelectorAll('[aria-invalid]'))el.removeAttribute('aria-invalid');
 try{const p=parseProfile({year:$('year').value,month:$('month').value,day:$('day').value,time:$('time').value,unknownTime:$('unknown').checked,calendar:$('calendar').value,leap:$('leap').checked,gender:$('gender').value});
 const state=saveProfile(storage,p,$('remember').checked);personal=p;remembered=state.ok&&state.status==='saved';
 const message=state.ok?(remembered?'이 브라우저에 정보를 저장했어요. 아래에서 언제든 삭제할 수 있어요.':'정보를 저장하지 않고 이번 방문에서만 보여드려요.'):'브라우저 저장소에 접근할 수 없어 이번 방문에서만 보여드려요. 기존 저장 정보가 있다면 삭제되지 않았을 수 있으니 브라우저 설정에서 확인해주세요.';
 render(p,false,message);
 }catch(err){$('form-error').textContent=err.message;const el=$(err.field||'year');el.setAttribute('aria-invalid','true');el.focus();}
});
$('demo').onclick=()=>render(example,true);$('edit').onclick=showForm;$('home').onclick=showForm;$('new-profile').onclick=showForm;$('cancel').onclick=()=>render(active,isDemo,lastNotice);
$('delete').onclick=()=>$('delete-dialog').showModal();$('delete-cancel').onclick=()=>$('delete-dialog').close();
$('delete-confirm').onclick=()=>{const deleted=deleteProfile(storage);$('delete-dialog').close();active=null;personal=null;isDemo=false;remembered=false;$('profile-form').reset();showForm();if(deleted)$('form-status').textContent='정보를 삭제했어요.';else $('form-error').textContent='화면의 정보를 지웠어요. 저장소 삭제에 실패했으니 브라우저 설정에서 사이트 데이터를 삭제해주세요.';};
function refresh(){if(active&&needsRefresh(renderedDate,koreanToday(),!$('dashboard').hidden))render(active,isDemo,lastNotice,false);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});setInterval(refresh,30000);
$('year').max=Number(koreanToday().slice(0,4));
const loaded=loadProfile(storage);if(loaded.profile){personal=loaded.profile;remembered=true;render(personal,false,'이 브라우저에 저장된 정보를 불러왔어요.');}else if(loaded.status!=='empty'){$('form-error').textContent='저장 정보를 불러오지 못했어요. 새로 입력하면 저장 없이도 이용할 수 있어요.';}
sync();
