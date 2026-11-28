import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {calculateDay,getFortune,validateProfile,validateDate,shiftDate,STORAGE_KEY} from '../src/fortune.js';
import {fields,overall,trends,cautions,choose,seedFor,tier} from '../src/messages.js';
import {parseProfile,loadProfile,saveProfile,deleteProfile,needsRefresh} from '../src/profile.js';
import {calculateFourPillars,lunarToSolar,getSolarTerm} from 'manseryeok';
const p={year:2000,month:5,day:15,hour:9,minute:30,calendar:'solar',leap:false,unknownTime:false,gender:'unspecified'};
const input={...p,year:'2000',month:'5',day:'15',time:'09:30'};
test('F01 v0.1 기준 10개 총운/분야 점수 보존',()=>{for(const f of JSON.parse(fs.readFileSync(new URL('./fixtures/v01-scores.json',import.meta.url)))){const r=calculateDay(f.profile,f.date);assert.equal(r.score,f.score);assert.deepEqual(r.fields.map(x=>x.score),f.fields);}});
test('F02 분야별 구간 5종, 총60종, 보조50종',()=>{assert.equal(Object.values(fields).flat(2).length,60);for(const groups of Object.values(fields))for(const group of groups)assert.equal(new Set(group).size,5);assert.equal(overall.flat().length+trends.flat().length+Object.values(cautions).flat().length,50);});
test('F03 366일 연속 문장 반복 방지 및 구간 일치',()=>{let prev;for(let i=0;i<366;i++){const r=calculateDay(p,shiftDate('2024-01-01',i));for(let j=0;j<4;j++){const f=r.fields[j];assert.ok(fields[f.key][tier(f.score)].includes(f.text));if(prev)assert.notEqual(f.text,prev.fields[j].text);}prev=r;}});
test('F04 최저점 동점 우선순위 및 주의 문장',()=>{for(let i=0;i<60;i++){const date=shiftDate('2026-01-01',i),r=calculateDay(p,date);const low=r.fields.reduce((a,b)=>b.score<a.score?b:a);assert.equal(r.caution,choose(cautions[low.key],seedFor(validateProfile(p),p),date,'caution'));}});
test('F05 총운과 흐름 설명 구간 일치',()=>{for(let i=0;i<60;i++){const r=getFortune(p,shiftDate('2026-01-01',i));const d=r.today.score-r.days[0].score;assert.ok(trends[d>=6?2:d<=-6?0:1].includes(r.trend));assert.ok(overall[tier(r.today.score)].includes(r.today.description));assert.equal(r.days.length,3);assert.equal(r.days.at(-1).date,r.today.date);}});
test('F06 필수 날짜 누락 시 한국어 안내 및 포커스 대상',()=>{for(const key of ['year','month','day'])assert.throws(()=>parseProfile({...input,[key]:''}),e=>e.field===key&&e.message.includes('입력해주세요'));});
test('F07 시간 누락 차단 및 미상 정오 정규화',()=>{assert.throws(()=>parseProfile({...input,time:''}));assert.deepEqual(parseProfile({...input,time:'',unknownTime:true}),{...p,hour:12,minute:0,unknownTime:true});});
test('F08 프로필 저장 복원 수정 삭제, 다른 키 보존',()=>{const m=new Map([['other','keep']]);const s={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};assert.equal(loadProfile(()=>s).status,'empty');assert.equal(saveProfile(()=>s,p,true).status,'saved');assert.deepEqual(loadProfile(()=>s).profile,p);saveProfile(()=>s,{...p,day:16},true);assert.equal(loadProfile(()=>s).profile.day,16);assert.ok(deleteProfile(()=>s));assert.equal(m.has(STORAGE_KEY),false);assert.equal(m.get('other'),'keep');});
test('F09 저장 선택 해제는 해당 키만 삭제',()=>{let removed;const r=saveProfile(()=>({removeItem:k=>removed=k}),p,false);assert.equal(r.status,'session');assert.equal(removed,STORAGE_KEY);});
test('F10 저장소 getter 제한 및 쓰기 용량 오류',()=>{const blocked=()=>{throw Error('SecurityError')};assert.equal(loadProfile(blocked).profile,null);assert.equal(saveProfile(blocked,p,true).ok,false);assert.equal(deleteProfile(blocked),false);assert.equal(saveProfile(()=>({setItem:()=>{throw Error('QuotaExceededError')}}),p,true).ok,false);assert.ok(getFortune(p,'2026-11-26').today.score);});
test('F11 손상 JSON과 유효하지 않은 저장 프로필',()=>{for(const raw of ['{broken','null','{}','{"year":0}'])assert.equal(loadProfile(()=>({getItem:()=>raw})).profile,null);});
test('F12 자정 갱신 조건 및 숨김 화면 보류',()=>{assert.equal(needsRefresh('2026-12-31','2027-01-01',true),true);assert.equal(needsRefresh('2026-12-31','2027-01-01',false),false);assert.equal(needsRefresh('2026-12-31','2026-12-31',true),false);});
test('F13 윤년/월말과 날짜 형식 검증',()=>{assert.doesNotThrow(()=>validateProfile({...p,month:2,day:29}));for(const date of ['2023-02-29','2026-04-31','2026-13-01','2026-1-01','not-a-date'])assert.throws(()=>calculateDay(p,date));assert.equal(shiftDate('2024-03-01',-1),'2024-02-29');});
test('F14 서비스 출생 연도 및 달력 지원 상한',()=>{assert.doesNotThrow(()=>validateProfile({...p,year:1900,month:1,day:1}));assert.throws(()=>validateProfile({...p,year:1899}));assert.doesNotThrow(()=>validateProfile({...p,year:2300},'2300-12-31'));assert.throws(()=>validateProfile({...p,year:2301},'2301-12-31'));assert.doesNotThrow(()=>validateProfile({...p,calendar:'lunar',year:2100,month:1,day:1},'2101-12-31'));assert.throws(()=>validateProfile({...p,calendar:'lunar',year:2101},'2102-12-31'));});
test('F15 일진 계산 지원 1800/2300 경계',()=>{for(const d of ['1800-01-01','2300-12-31'])assert.doesNotThrow(()=>calculateDay(p,d));for(const d of ['1799-12-31','2301-01-01'])assert.throws(()=>validateDate(d));});
test('F16 KASI 2024 음력 초하루 및 일진 독립 대조',()=>{const rows=[[1,2,10,'갑진'],[2,3,10,'계유'],[3,4,9,'계묘'],[4,5,8,'임신'],[5,6,6,'신축'],[6,7,6,'신미'],[7,8,4,'경자'],[8,9,3,'경오'],[9,10,3,'경자'],[10,11,1,'기사'],[11,12,1,'기해'],[12,12,31,'기사']];for(const [lm,month,day,ganji] of rows){assert.deepEqual(lunarToSolar(2024,lm,1,false),{year:2024,month,day});assert.equal(calculateFourPillars({year:2024,month,day,hour:12,minute:0}).toObject().day,ganji);}});
test('F17 KASI 입춘 2024-02-04 17:27 KST 분 단위 대조',()=>{const expected=Date.parse('2024-02-04T17:27:00+09:00');assert.ok(Math.abs(getSolarTerm(2024,2).date.getTime()-expected)<60000);});
test('F18 절기 전후 연주/월주 변경',()=>{const birth={year:2024,month:2,day:4,hour:17};const before=calculateFourPillars({...birth,minute:26}).toObject(),after=calculateFourPillars({...birth,minute:28}).toObject();assert.equal(before.year,'계묘');assert.equal(after.year,'갑진');assert.notEqual(before.month,after.month);assert.equal(before.day,after.day);});
test('F19 자시23시와 자정 일주 경계',()=>{const at=(day,hour,minute)=>calculateFourPillars({year:2000,month:5,day,hour,minute}).toObject();assert.equal(at(15,22,59).day,at(15,23,0).day);assert.notEqual(at(15,23,59).day,at(16,0,0).day);assert.equal(at(15,22,59).hour.slice(-1),'해');assert.equal(at(15,23,0).hour.slice(-1),'자');assert.equal(at(16,0,59).hour.slice(-1),'자');assert.equal(at(16,1,0).hour.slice(-1),'축');});
test('F20 3년 일별 점수 범위 및 결정성',()=>{for(let i=0;i<1096;i++){const date=shiftDate('2024-01-01',i),r=calculateDay(p,date);assert.ok(Number.isInteger(r.score)&&r.score>=0&&r.score<=100);assert.ok(r.fields.every(f=>Number.isInteger(f.score)&&f.score>=0&&f.score<=100));if(i%100===0)assert.deepEqual(r,calculateDay(p,date));}});
test('F21 단일 HTML 외부 실행 의존성 없음 및 MIT 포함',()=>{const h=fs.readFileSync('dist/harujeom.html','utf8');assert.doesNotMatch(h,/<script[^>]+src=|<link[^>]+rel="stylesheet"|@import|url\(https?:/i);assert.ok(h.includes('Permission is hereby granted'));assert.ok(h.includes('계산 v0.1'));assert.doesNotMatch(h,/href="\.\/"/);assert.ok(h.includes('내일 ?'));});
test('F22 원본 14개 테스트 파일 변경 없음',()=>{const old=fs.readFileSync('tests/fortune.test.js','utf8');assert.equal(createHash('sha256').update(old).digest('hex'),'ef6c46b7a38612f4ae29bf614174b35240233b8740c8e9fe221a33d7f5699fe0');});

test('V1-01 입력 오류는 수정할 필드와 달력별 이유를 반환', () => {
 const cases = [
  [{month:13}, 'month', /1월부터 12월/],
  [{month:2,day:30}, 'day', /양력 날짜/],
  [{year:2026,month:12,day:1}, 'day', /미래 날짜/],
  [{year:2020,month:4,day:30,calendar:'lunar',leap:true}, 'day', /음력 날짜/],
  [{hour:24}, 'time', /출생시간/]
 ];
 for (const [change, field, message] of cases) {
  assert.throws(() => validateProfile({...p,...change},'2026-11-08'),
   error => error.field===field && message.test(error.message));
 }
});

test('V1-02 KASI 과거 음양력 환산표 및 2020년 윤달·자정 일진 표본', () => {
 const rows = [
  [1961,1,false,2,15,'기묘'],
  [2020,4,false,4,23,'병신'],
  [2020,4,true,5,23,'병인']
 ];
 for (const [year,lunarMonth,leap,month,day,ganji] of rows) {
  const solar=validateProfile({...p,year,month:lunarMonth,day:1,calendar:'lunar',leap});
  assert.deepEqual(solar,{year,month,day});
  assert.equal(calculateFourPillars({...solar,hour:12,minute:0}).toObject().day,ganji);
 }
 const at=(day,hour,minute)=>calculateFourPillars({year:2020,month:5,day,hour,minute}).toObject();
 assert.equal(at(23,22,59).day,'병인');
 assert.equal(at(23,23,0).day,'병인');
 assert.equal(at(24,0,0).day,'정묘');
 assert.equal(at(23,23,0).hour.at(-1),'자');
});

test('V1-03 KASI 역서의 2020년 입춘 시각과 연주·월주 경계', () => {
 const expected=Date.parse('2020-02-04T18:03:00+09:00');
 assert.ok(Math.abs(getSolarTerm(2020,2).date.getTime()-expected)<60000);
 const at=minute=>calculateFourPillars({year:2020,month:2,day:4,hour:18,minute}).toObject();
 const before=at(2),after=at(4);
 assert.equal(before.year,'기해');
 assert.equal(after.year,'경자');
 assert.notEqual(before.month,after.month);
 assert.equal(before.day,after.day);
});
