// 한 달 정산, 생일, 계절 이벤트와 스무 살 판정
function advance(points, result = 1) {
    if (!s || s.age >= 20 || s.pending)
        return;
    dlg.close();
    const a = choice, g = harvest(points, result);
    if (!result)
        s.flop[a]++;
    s.food = food;
    s.choice = a;
    s.xp[a]++;
    wishTick('act' + a);
    s.v = s.v.map((v, i) => v + g[i]);
    s.cash += a === 8 ? 35 : 20;
    s.stress = Math.min(100, Math.max(0, s.stress + (a === 8 ? -relief() : toil())));
    s.news = (result === 1 ? quotes[a] : voices[s.m][result ? 2 : 3]) + (s.xp[a] % 3 === 0 ? ' ' + acts[a] + ' 레벨 업!' : '');
    s.logs.unshift(s.age + '살 ' + s.month + '월 · ' + meals[food] + ' · ' + acts[a] + ' Lv.' + level(s.xp[a]) + ['  · 실수투성이', '', ' · 대성공 ★'][result] + '<br>' + desc(g));
    if (months[s.month]) {
        s.pending = s.month;
        save();
        eventPage();
    }
    else
        next();
}

function next(note = '') {
    dlg.close();
    s.pending = 0;
    s.round = null;
    s.talked = s.chat = s.worked = false;
    monthly();
    if (note) {
        s.news = note;
        s.logs.unshift(s.age + '살 ' + s.month + '월 · ' + note);
    }
    let birthday = ++s.month === 13;
    if (birthday) {
        s.age++;
        s.month = 1;
        s.stress = 0;
        s.wish = newWish(s);
        s.cash += 50;
        s.news = '벌써 ' + s.age + '살이 됐어요! 생일 선물로 50 G를 받았어요.';
        if (s.age >= 13 && s.age < 20 && s.t2 == null && !s.tale.includes('bloom'))
            budding();
    }
    if (s.age === 20) {
        s.job = career(s);
        record();
    }
    save();
    play();
    window.scrollTo(0, 0);
    if (birthday && s.age < 20)
        modal('<h2>' + s.age + '살의 첫날</h2>' + stage('age', s.age - 8, s.name + '의 생일') + '<p>' + s.news + '</p><div class="notice">"올해는 ' + wishText() + '"</div>' + btn('성장 앨범 보기', 'ages()', 'mini'), '새해 시작');
}

function eventPage() {
    let p = s.pending;
    if (s.round)
        return duelPage();
    if (p === 6 || p === 11) {
        let i = p === 6 ? 0 : 1;
        return modal('<h2>' + months[p] + '</h2>' + stage('town', i + 1, friends[i] + '의 도전장') + '<p>' + friends[i] + '와 세 판 승부! 두 점을 먼저 모으면 우승이에요.</p><p><small>우승 ' + prize(true) + ' G · 참가 ' + prize(false) + ' G · 친밀도 +1</small></p>' + btn('대회 참가', 'duel(' + i + ')', 'primary'), '이번엔 응원하기', 'restEvent()');
    }
    let [line, a, b] = p === 3 ? ['벚꽃 아래 친구들이 기다리고 있어요.', '미루와 꽃차 만들기', '이안과 보물찾기'] : p === 9 ? ['시장에 단 하루 열리는 가판대가 가득해요.', '구운 빵 팔기', '친구들과 시장 구경'] : ['한 해를 마무리하는 작은 연주회예요.', '무대에서 연주하기', '친구들과 합창하기'];
    modal('<h2>' + months[p] + '</h2>' + stage(p === 12 ? 'acts' : 'town', p === 12 ? 5 : p === 9 ? 0 : 3, s.month + '월의 초대') + '<p>' + line + '</p>' + btn(a, 'season(0)', 'primary') + btn(b, 'season(1)'), '집에서 쉬기', 'restEvent()');
}

function restEvent() { const n = relief() - 21; s.stress = Math.max(0, s.stress - n); next('쉬면서 기운을 되찾았어요. 스트레스 −' + n); }

function season(i) {
    if (s.pending === 3) {
        s.bond[i] += 2;
        s.v[i ? 2 : 3] += 4;
        return next(friends[i] + '와 벚꽃 아래에서 놀았어요. 친밀도 +2');
    }
    if (s.pending === 9 && !i) {
        let money = Math.round((30 + 5 * level(s.xp[7])) * (gifted(8) ? 1.5 : 1));
        s.cash += money;
        return next('빵이 다 팔렸어요! +' + money + ' G');
    }
    if (s.pending === 12 && !i) {
        let n = gifted(11) ? 16 : 8;
        s.v[1] += n;
        return next('연주가 끝나고 기립 박수를 받았어요. 감성 +' + n);
    }
    s.bond = s.bond.map(v => v + 1);
    s.stress = Math.max(0, s.stress - 12);
    next('셋이 함께 웃고 떠들었어요. 두 친구와 친밀도 +1');
}
