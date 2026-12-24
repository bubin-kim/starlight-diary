// 저장 데이터 호환 처리, 장면과 초상화, 월별 활동 화면
function init(r) {
    for (let [k, v] of Object.entries({ cash: 100, stress: 0, bag: [], bond: [0, 0], wins: [0, 0], talked: false, news: '', badges: [], pending: 0, love: 40, chat: false, worked: false, tale: [], seen: [], told: [], mem: [], sick: 0, flop: Array(9).fill(0), trip: -9, shards: [], wish: null }))
        r[k] ??= v;
    if (!r.wish && r.age < 20)
        r.wish = newWish(r);
}

function tile(sheet, n, cls = '') {
    const [w, h] = { age: [4, 3], acts: [3, 3], jobs: [3, 3], extra: [4, 4], town: [2, 2], jobscut: [3, 3], extracut: [4, 4], agecut: [2, 2], far: [5, 5] }[sheet];
    return '<div class="tile ' + cls + '" style="background-image:var(--' + sheet + ');background-size:' + w * 100 + '% ' + h * 100 + '%;background-position:' + n % w * 100 / (w - 1) + '% ' + Math.floor(n / w) * 100 / (h - 1) + '%"></div>';
}

function stage(sheet, n, label, add = '') { return '<div class="stage">' + tile(sheet, n) + '<span class="tag">' + label + '</span>' + add + '</div>'; }

function art(i) { return i < BASE ? tile(i < 9 ? 'jobs' : 'extra', i < 9 ? i : i - 9, 'art') : scene(i, 'art'); }

function modal(html, close = '닫기', action = 'dlg.close()') {
    dlg.innerHTML = html + (close ? btn(close, action, 'mini') : '');
    if (!dlg.open)
        dlg.showModal();
    dlg.scrollTop = 0;
}

function portrait() {
    modal('<h2>' + s.name + '의 하루</h2>' + stage('age', Math.min(19, s.age) - 8, s.age + '살 · ' + s.month + '월') + '<p>' + (s.news || quotes[choice]) + '</p>' + btn('이야기 나누기', 'talk()', 'mini') + btn('친구 만나기', 'social()', 'mini') + btn('상점 가기', 'shop()', 'mini'));
}

function draw() {
    let end = s.age === 20;
    $('main').className = 'run';
    $('#stage').innerHTML = end ? '<div class="stage">' + scene(s.job) + '<span class="tag">✦ ' + jobs[s.job] + '</span></div>' : liveStage(choice, acts[choice] + ' · Lv.' + level(s.xp[choice]));
    if (!end){
        animate($('#stage'));
        $('#stage .stage').insertAdjacentHTML('beforeend',btn('✦ 내 아이','dress()','styler'))
    }
    $('.talk').innerHTML = (end ? tile('age', 11, 'face') : '<button class="portrait" onclick="portrait()" aria-label="아이와 대화">' + tile('age', s.age - 8, 'face') + '</button>') + '<div><b>' + s.name + ' · ' + (end ? '스무 살' : s.age + '살') + '</b>' + (end ? (isFail(s.job) ? '헤헤… 그래도 우리 집 밥은 맛있어요.' : '내 곁에서 함께 걷던 날들을 기억해요.') : s.news || mood()) + '</div>';
}

function upgrade(a, f) {
    let g = boost(a, f);
    if (s.bag.some(i => buffs[i] === a))
        g[strong(a)] += 2;
    if (s.stress >= 70 && a !== 8)
        g = g.map(x => Math.ceil(x / 2));
    return g;
}

function strong(i) { return gains[i].indexOf(Math.max(...gains[i])); }

function play() {
    if (!s)
        return setup();
    init(s);
    if (s.age === 20)
        return ending(s);
    let left = (20 - s.age) * 12 - s.month + 1, month = s.month;
    show('<div class="date">' + s.age + '살 ' + month + '월 <span>' + ['겨울', '봄', '여름', '가을', '겨울'][Math.floor(month / 3)] + ' · ' + left + '개월 남음</span><span>🪙 ' + s.cash + ' G</span></div>' + bars(s) + '<div class="duo"><div><small>스트레스 ' + s.stress + (s.stress >= 85 ? ' · 몸살 조심!' : '') + '</small><div class="track"><i style="width:' + s.stress + '%;background:' + (s.stress >= 70 ? '#c0484d' : s.stress >= 40 ? '#e0a040' : '#8dbb7a') + '"></i></div></div><div><small>애정 ' + s.love + '</small><div class="track"><i style="width:' + s.love + '%"></i></div></div></div>' + wishBar() + '<div class="six">' + btn('대화' + (s.chat ? ' ✓' : ''), 'talk()', 'mini') + btn('일손 돕기' + (s.worked ? ' ✓' : ''), 'work()', 'mini') + btn('모험', 'adventure()', 'mini') + btn('상점', 'shop()', 'mini') + btn('친구', 'social()', 'mini') + btn('성장 앨범', 'ages()', 'mini') + '</div><h4>식사<small>매달 용돈 +20 G</small></h4><select aria-label="이달의 식사" onchange="food=+this.value;play()">' + meals.map((v, i) => '<option value="' + i + '" ' + (food === i ? 'selected' : '') + '>' + v + ' · ' + stats[i] + ' +2</option>').join('') + '</select><h4>이번 달에 할 일<small>' + (months[month] ? '월말 · ' + months[month] : '산책하면 스트레스 −' + relief()) + '</small></h4><div class="grid">' + acts.map((v, i) => '<button class="activity" aria-pressed="' + (choice === i) + '" onclick="choose(' + i + ')">' + tile('acts', i) + '<span>' + v + '<small>Lv.' + level(s.xp[i]) + '</small></span></button>').join('') + '</div><div class="notice">' + (s.stress >= 70 && choice !== 8 ? '지쳤어요! 성장 감소<br>' : '') + desc(upgrade(choice, food)) + '<br><small>스트레스 ' + (choice === 8 ? '−' + relief() : '+' + toil()) + ' · ' + (choice === 8 ? '숲길에서 동전 +15 G' : '직접 도전하면 추가 성장') + '</small></div>' + btn(acts[choice] + ' 시작하기', 'lesson()', 'primary') + '<div class="center">' + btn('자율 연습으로 한 달 보내기', 'autoMonth()', 'mini') + '</div>', '', s.name, s.age);
    draw();
    if (s.pending)
        eventPage();
    else if (s.tale.length && !dlg.open)
        talePage();
}

function choose(a) { choice = a; s.news = ''; play(); if (window.innerWidth < 831)
    $('#stage').scrollIntoView({ block: 'start' }); }

function ages() {
    modal('<h2>한 살씩, 우리 이야기</h2><p>' + s.name + ' · ' + tal[s.t] + (s.t2 == null ? '' : '·' + tal[s.t2]) + ' 재능 · ' + moods[s.m] + ' 성격</p><div class="grid ages">' + Array.from({ length: Math.min(19, s.age) - s.from + 1 }, (_, j) => '<div>' + tile('age', s.from + j - 8) + (s.from + j) + '살</div>').join('') + '</div>' + btn('성장 일지', 'historyLog()', 'mini'));
}
