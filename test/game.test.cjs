// 화면 없이 게임을 끝까지 돌려 본다: 시작 나이 12 × 직업 43, S클래스·꽝 엔딩, 재능 12 × 성격 12, 모든 메뉴
const assert=require('node:assert/strict'),fs=require('fs')
let els={},document={querySelector:k=>els[k]??={style:{setProperty(){}},addEventListener(){},insertAdjacentHTML(){},showModal(){this.open=true},close(){this.open=false}}},Image=class{},performance={now:()=>0},setInterval=()=>0,clearInterval=()=>0,setTimeout=()=>0,clearTimeout=()=>0,window={scrollTo(){}},localStorage={getItem(){return null},setItem(k,v){this.v=v}}
const path=require('node:path'),root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8')
const html=read('index.html'),links=Array.from(html.matchAll(/(?:src|href)="([\w/.-]+)\?v=(\d+)"/g))
const scripts=links.filter(x=>x[1].startsWith('js/')).map(x=>read(x[1]))
// 모든 코드 파일을 불러오는지, 캐시용 번호가 서로 같은지, 그림 파일이 빠지지 않았는지
assert.deepEqual(links.filter(x=>x[1].startsWith('js/')).map(x=>x[1].slice(3)).sort(),fs.readdirSync(path.join(root,'js')).sort())
assert.equal(new Set(links.map(x=>x[2])).size,1)
for(const [,file] of read('style.css').matchAll(/url\((assets\/[^)]+)\)/g))assert.ok(fs.existsSync(path.join(root,file)),file)
for(let a=0;a<9;a++)for(const k of ['cut','bg'])assert.ok(fs.existsSync(path.join(root,'assets/live',k+a+'.webp')))
eval(scripts.join('\n')+`
function begin(age){$('#age').value=age;$('#kid').value='봄';start({preventDefault(){}})}
let count=0
for(let age=8;age<=19;age++)for(let [i,route] of routes.entries()){
if(i===QUEEN||i>=WIZARD)continue
begin(age)
if([9,14,16,23].includes(i))buy([9,14,16,23].indexOf(i))
for(let n=0;n<12*(20-age);n++){
assert.equal(s.age,age+Math.floor(n/12));assert.equal(s.month,1+n%12)
if([19,24].includes(i)&&n<4)visit(n%2)
choice=i===8&&n%2?(n>>1)%8:route[n%route.length];s.love=60;if(n%5===0)s.stress=0
advance(0)
if(s.pending){
s=JSON.parse(localStorage.v).s;play()
if(s.pending===6||s.pending===11){
let f=+(s.pending===11)
duel(f)
while(s.round.turn<3&&s.round.score<2&&s.round.turn-s.round.score<2){
let j=s.round.order[s.round.turn],ans=f?j:recipes[j][2]
answer([19,20,21].includes(i)?ans:(ans+1)%3)
}
award()
}else restEvent()
}
}
assert.equal(s.age,20);assert.equal(s.month,1)
if(i!==s.job)console.log('bad',i,s.job,age);else count++
}
assert.equal(count,12*(WIZARD-1));assert.equal(Object.keys(data.book).length,WIZARD-1);
for(const [i,set] of [[QUEEN,r=>{r.v=[999,999,999,999];r.love=90;r.wins=[9,9];r.bond=[29,29]}],[WIZARD,r=>{r.shards=[0,1,2,3];r.v[0]=9999;r.xp[0]=99;r.love=80}],[HERO,r=>{r.shards=[0,1,2,3];r.v[2]=9999;r.xp[2]=99;r.wins=[0,9]}],[FAIL,r=>r.xp[8]=500],[FAIL+1,r=>r.cash=0],[FAIL+2,r=>r.sick=3],[FAIL+3,r=>r.love=0],[FAIL+4,r=>r.xp=[1,1,1,1,1,1,1,1,1]],...[0,1,2,3,4,5,6,7].map(k=>[FAIL+5+k,r=>{r.xp=Array(9).fill(0);r.xp[k]=50;r.flop[k]=30}])]){
begin(10);s.love=60;s.cash=100;set(s);assert.equal(fate(s),i,jobs[i]);s.age=20;s.job=i;record();assert.equal(s.grade,isS(i)?4:0);play();album();s.age=15;hint(i)}
assert.equal(Object.keys(data.book).length,jobs.length)
console.log('runs passed',count,'book',Object.keys(data.book).length)
begin(12)
for(let a=0;a<9;a++){choice=a;autoMonth();finishShow();lesson();if(!a){for(let k=0;k<4;k++)star(k)}else if(a!==7){for(let k of puzzle.seq)stepKey(k)}else{for(let k=0;k<3;k++)attempt(true,3)}}
album();ages();historyLog();help();shop();social()
talk();decide(0);work();doWork(0)
for(const e of tales){s.tale=[e[0]];talePage();for(const c of e.slice(7)){assert.ok(c.length===3);say(c[2])}decide(1)}
s.tale=['sick'];talePage();decide(0);s.tale=['wish'];talePage();endWish()
for(const f of [0,1]){s.pending=f?11:6;duel(f);for(let t=0;t<3;t++){const j=s.round.order[s.round.turn],c=f?j:recipes[j][2];answer(t===1?(c+1)%3:c)}assert.equal(s.round.score,2);award()}
s.cash=999;buy(10);buy(10);assert.equal(s.cash,949);buy(11);buy(11);assert.equal(s.cash,649)
s.tale=[];s.trip=-9;s.stress=0;goTrip(0);for(let k=0;k<3;k++){tripPick(0);k<2?tripPage():tripEnd()}
assert.equal(s.tale.filter(x=>x!=='wish').length,0);assert.ok(Object.values(s.v).every(Number.isFinite))
console.log('all menus passed')
// 재능 12 × 성격 12: 한 해를 보내며 수치와 두 번째 재능을 확인한다.
for(const f of [gifts,tal])assert.equal(f.length,12)
for(const f of [tempers,moods,voices])assert.equal(f.length,12)
assert.equal(shapes.length,25)
for(t=0;t<12;t++)for(m=0;m<12;m++){
begin(12);assert.equal(s.t,t);assert.equal(s.m,m)
for(let k=0;k<12;k++){
choice=k%9;autoMonth();finishShow();const r=k%3,sum=s.v.reduce((a,b)=>a+b),g=harvest(2,r).reduce((a,b)=>a+b)
advance(2,r);assert.equal(s.v.reduce((a,b)=>a+b),sum+g);if(s.pending)k%2?restEvent():s.pending===6||s.pending===11?(duel(0),s.round.score=2,s.round.turn=2,award()):season(0)
if(!s.chat&&!s.tale.length){talk();decide(0)}if(!s.worked&&s.stress<80)doWork(0)
}
assert.equal(s.age,13);assert.ok(s.tale.includes('bloom'));assert.equal(new Set(s.buds).size,3);assert.ok(!s.buds.includes(s.t))
s.tale=['bloom'];talePage();const got=s.buds[0];bloom(got);bloom(got);assert.equal(s.t2,got);assert.ok(!s.tale.length);dress();ages()
assert.ok([...s.v,s.stress,s.love,s.cash].every(Number.isFinite))
s.stress=0;s.trip=-9;goTrip(0);assert.equal(s.stress,m===8?0:12);quest=null
}
// 3.2까지의 저장 기록에는 두 번째 재능이 없다.
t=m=0;begin(15);delete s.t2;save();s=JSON.parse(localStorage.v).s;play();s.month=12;advance(0);if(s.pending)restEvent();assert.ok(s.tale.includes('bloom'))
console.log('traits passed')
`)
