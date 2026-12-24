// 아이와의 애정, 대화, 올해의 소원, 일손 돕기, 사건, 엔딩 등급
let options = [], subject = '';
const codes = { k: 0, e: 1, h: 2, c: 3 };
const limit = (x, a, b) => Math.max(a, Math.min(b, x));
const months_passed = () => (s.age - s.from) * 12 + s.month - 1;

function say(text) {
    let n = s.name, c = n.charCodeAt(n.length - 1) - 44032, last = c >= 0 && c < 11172 && c % 28 > 0;
    return text.replace(/\{(.)\}/g, (_, p) => n + { 이: last ? '이' : '가', 은: last ? '은' : '는', 을: last ? '을' : '를', 의: '의' }[p]);
}

// 'k3 f-5' 같은 효과를 적용하고 화면에 보여 줄 표시를 돌려준다.
function apply(fx) {
    return '<div class="fx">' + fx.split(' ').filter(Boolean).map(x => {
        let k = x[0], n = +x.slice(1), name;
        if (k in codes) { s.v[codes[k]] += n; name = stats[codes[k]]; }
        if (k === 'a') { s.love = limit(s.love + n, 0, 100); name = '애정'; }
        if (k === 'f') { s.stress = limit(s.stress + n, 0, 100); name = '스트레스'; }
        if (k === 'g') { s.cash = Math.max(0, s.cash + n); name = '골드'; }
        if (k === 'm' || k === 'i') { s.bond[k === 'i' ? 1 : 0] += n; name = friends[k === 'i' ? 1 : 0] + ' 친밀도'; }
        return '<span class="' + ((k === 'f' ? n > 0 : n < 0) ? 'bad' : '') + '">' + name + ' ' + (n > 0 ? '+' : '') + n + '</span>';
    }).join('') + '</div>';
}
const note = text => s.logs.unshift(s.age + '살 ' + s.month + '월 · ' + text);

function mood() {
    if (s.stress >= 70)
        return '머리가 어질어질해요. 이번 달엔 쉬고 싶어요.';
    if (s.stress >= 45)
        return '조금 졸려요… 하암.';
    if (s.love <= 15)
        return '요즘 나랑 잘 안 놀아 주네요… 나 삐졌어요.';
    if (s.love >= 80 && s.month % 3 === 0)
        return '같이 있으면 매일이 소풍 같아요!';
    return (s.month + choice) % 2 ? voices[s.m][(s.month >> 1) % 2] : quotes[choice];
}

function ask(picture, label, title, text, list, log = '') {
    options = list;
    subject = log;
    modal('<h2>' + title + '</h2>' + stage(picture[0], picture[1] < 0 ? s.age - 8 : picture[1], label) + '<p>' + text + '</p><div class="choices">' + list.map((c, i) => {
        let cost = +(/g-(\d+)/.exec(c[1])?.[1] || 0);
        return '<button ' + (cost > s.cash ? 'disabled' : '') + ' onclick="decide(' + i + ')">' + c[0] + (cost ? '<small> · ' + cost + ' G</small>' : '') + '</button>';
    }).join('') + '</div>', '');
}

function decide(i) {
    let [label, fx, result] = options[i];
    if (!subject && s.m === 10) // 애교 많은 아이는 대화할 때 애정이 더 오른다
        fx = /a\d/.test(fx) ? fx.replace(/a(\d+)/, (_, n) => 'a' + (+n + 3)) : fx + ' a3';
    const tags = apply(fx);
    if (subject) {
        s.tale.shift();
        if (subject !== '몸살')
            s.mem.push(subject);
        note(subject + ' — ' + label);
    }
    else
        s.chat = true;
    options = [];
    save();
    play();
    chime(2);
    modal('<p class="result">' + say(result) + '</p>' + tags, '계속', 'dlg.close()');
}

// ── 대화: 한 달에 한 번
function talk() {
    if (s.chat)
        return modal('<h2>' + s.name + '의 이야기</h2>' + stage('age', s.age - 8, s.age + '살') + '<p>이번 달엔 벌써 실컷 이야기했어요. 다음 달에 또 들려줄게요!</p>');
    if (s.told.length >= talks.length)
        s.told = [];
    // 창을 닫아도 같은 달에는 같은 이야기가 나온다.
    if (s.topic?.at !== months_passed())
        s.topic = { at: months_passed(), i: pick(talks.map((_, i) => i).filter(i => !s.told.includes(i))) };
    let i = s.topic.i;
    if (!s.told.includes(i))
        s.told.push(i);
    save();
    ask(['age', -1], s.age + '살 · ' + s.month + '월', s.name + '의 이야기', '“' + talks[i][0] + '”', talks[i].slice(1).map(c => [c[0], c[1], '“' + c[2] + '”']));
}

// ── 올해의 소원
function newWish(r) {
    let a = pick([0, 1, 2, 3, 4, 5, 6, 7]), list = [['act' + a, 4, acts[a]], ['act' + a, 4, acts[a]], ['work', 4, '일손 돕기'], ['friend', 5, '친구 만나기'], ['win', 1, '대회 우승']];
    if (r.age >= 12)
        list.push(['trip', 2, '모험']);
    let [k, n, name] = pick(list);
    return { k, n, name, p: 0 };
}
const wishText = () => s.wish.k === 'win' ? '대회에서 꼭 우승하고 싶어요!' : s.wish.name + ' ' + s.wish.n + '번 해 보고 싶어요!';
const wishBar = () => '<div class="wish"><span>올해의 소원 · ' + s.wish.name + ' ' + s.wish.n + '번</span><b>' + (s.wish.p >= s.wish.n ? '이뤘어요 ♥' : s.wish.p + ' / ' + s.wish.n) + '</b></div>';

function wishTick(k) {
    let w = s.wish;
    if (w && w.k === k && w.p < w.n && ++w.p === w.n)
        s.tale.push('wish');
}

function endWish() { s.tale.shift(); apply('a8 g40 f-10'); note('올해의 소원을 이뤘어요'); save(); play(); dlg.close(); }

// ── 일손 돕기: 한 달에 한 번
function work() {
    modal('<h2>마을 일손 돕기</h2>' + stage('town', 0, '보유 금액 ' + s.cash + ' G') + '<p>' + (s.worked ? '이번 달 일은 끝! 다음 달에 또 도와드려요.' : s.stress >= 80 ? '너무 지쳐서 일할 수 없어요. 먼저 쉬어요.' : '한 달에 한 번, 어떤 일을 도와드릴까요?') + '</p>' + works.map(([name, pay, fx, age], i) => '<div class="item"><div><b>' + name + '</b><br><small>' + (s.age < age ? age + '살부터' : fx.split(' ').map(x => (x[0] === 'f' ? '스트레스' : stats[codes[x[0]]]) + ' +' + x.slice(1)).join(' · ')) + '</small></div><button ' + (s.worked || s.stress >= 80 || s.age < age ? 'disabled' : '') + ' onclick="doWork(' + i + ')">+' + wage(i) + ' G</button></div>').join(''));
}

const wage = i => Math.round(works[i][1] * (gifted(8) ? 1.5 : 1));

function doWork(i) {
    if (s.worked)
        return;
    let [name, , fx, , picture] = works[i], pay = wage(i), tip = Math.random() < .15 + s.love / 500 ? Math.ceil(pay / 2) : 0;
    s.worked = true;
    wishTick('work');
    let tags = apply('g' + (pay + tip) + ' ' + fx);
    s.news = name + (tip ? ', 칭찬받고 보너스까지 받았어요!' : '도 척척 해냈어요!');
    note(name + ' +' + (pay + tip) + ' G');
    save();
    play();
    chime(tip ? 3 : 1);
    modal('<h2>' + (tip ? '참 잘했어요!' : '수고했어요') + '</h2>' + stage(...picture, name) + '<p>' + s.news + '</p>' + tags);
}

// ── 사건: 달이 바뀔 때 뽑아 두고, 고를 때까지 저장된다.
function monthly() {
    s.love = Math.max(0, s.love - (s.love > 80 ? 4 : s.love > 50 ? 3 : 2));
    if (s.age === 19 && s.month === 12)
        return s.tale = [];
    if (s.stress >= 100) {
        s.stress = 90;
        s.sick++;
        return s.tale.push('sick');
    }
    let ok = tales.filter(e => !s.seen.includes(e[0]) && s.age >= e[1] && s.age <= e[2] && (!e[3] || e[3] === s.month)), dated = ok.filter(e => e[3]);
    let e = dated.length && Math.random() < .75 ? pick(dated) : ok.length && Math.random() < .3 ? pick(ok) : null;
    if (e) {
        s.seen.push(e[0]);
        s.tale.push(e[0]);
    }
}

function talePage() {
    let id = s.tale[0];
    if (id === 'wish')
        return modal('<h2>소원을 이뤘어요!</h2>' + stage('age', s.age - 8, '올해의 소원') + '<p>' + say('“정말로 다 해냈어요!” {은} 두 팔을 번쩍 들고 온 집을 뛰어다녔어요.') + '</p><div class="fx"><span>애정 +8</span><span>골드 +40</span><span>스트레스 -10</span></div>' + btn('정말 잘했어', 'endWish()', 'primary'), '');
    if (id === 'bloom')
        return bloomPage();
    if (id === 'sick')
        return ask(['age', -1], '으슬으슬…', '몸살이 났어요', say('무리했는지 {이} 열이 나요. 어떻게 돌볼까요?'), [['밤새 곁에 있어 주기', 'a8 f-35', '이마의 수건을 몇 번이나 갈았을까요. 아침에 열이 내렸어요.'], ['의사 선생님 부르기', 'a3 f-65 g-30', '쓴 약을 한 번에 꿀꺽! 금세 얼굴에 혈색이 돌아왔어요.']], '몸살');
    let e = tales.find(e => e[0] === id);
    if (!e) {
        s.tale.shift();
        return save();
    }
    ask(e[4], s.age + '살의 어느 날', e[5], say(e[6]), e.slice(7), e[5]);
}

// ── 엔딩 등급: C 1, B 2, A 3
function grade(r, i) {
    let n = r.xp.reduce((a, b) => a + b, 0) || 1, share = routes[i].reduce((a, j) => a + r.xp[j], 0) / n;
    return 1 + (r.love >= 70) + (share >= .6 && r.wins[0] + r.wins[1] + r.shards.length >= 2);
}

function record() {
    let old = data.book[s.job];
    s.grade = rankOf(s, s.job);
    s.fresh = true;
    if (!old || (old.grade ?? 1) <= s.grade)
        data.book[s.job] = { ...s, logs: [], fresh: false };
}

function epilogue(r) {
    if (r.love == null || !r.grade || isFail(r.job))
        return '';
    let m = r.mem?.length ? '문득 ‘' + r.mem[Math.floor(r.mem.length / 2)] + '’ 때가 떠올라요. ' : '';
    return '<p>' + m + (r.love >= 70 ? '어떤 길을 걸어도 돌아올 곳이 있어서 무섭지 않았어요. 사랑해요.' : r.love >= 40 ? '가끔 투덜거렸지만 늘 고마웠어요. 주말에 밥 먹으러 갈게요!' : '우리, 앞으로는 이야기를 더 많이 해요. 하고 싶은 말이 아직 많거든요.') + '</p>';
}

// ── 계절마다 꽃잎, 반딧불, 낙엽, 눈
function weather() {
    let k = s && s.age < 20 ? ['winter', 'spring', 'summer', 'autumn'][Math.floor(s.month % 12 / 3)] : 'spring', f = $('#fall');
    if (f.className === k)
        return;
    f.className = k;
    f.innerHTML = Array.from({ length: 16 }, () => '<i style="left:' + Math.random() * 100 + '%;--s:' + (5 + Math.random() * 7) + 'px;animation-duration:' + (9 + Math.random() * 9) + 's;animation-delay:-' + Math.random() * 18 + 's"></i>').join('');
}
