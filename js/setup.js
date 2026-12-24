// 저장 데이터, 첫 만남, 기본 성장치
const key = 'starlit-v1', dlg = $('dialog');
let data = { book: {}, s: null }, canSave = true;
try {
    data = JSON.parse(localStorage.getItem(key)) || data;
}
catch {
    canSave = false;
}
let s = data.s, t = 0, m = 0, choice = 0, food = 0;

function save() { data.s = s; try {
    localStorage.setItem(key, JSON.stringify(data));
}
catch {
    canSave = false;
} }

function btn(txt, action, c = '') { return '<button type="button" class="' + c + '" onclick="' + action + '">' + txt + '</button>'; }

function popup(html) { dlg.innerHTML = html + btn('닫기', 'dlg.close()'); if (!dlg.open)
    dlg.showModal(); }

function show(content, line, name = '첫 만남', age = 10) {
    $('.scene').style.setProperty('--pic', 'var(--hero)');
    weather();
    $('.talk').innerHTML = '<b>' + name + '</b>' + line;
    $('nav').innerHTML = (s && s.age < 20 ? btn('성장 일지', 'historyLog()') : '') + btn('♡ 엔딩 앨범 ' + Object.keys(data.book).length + '/' + jobs.length, 'album()') + btn('도움말', 'help()') + (s ? btn('새 게임', 'restart()') : '');
    $('.paper').innerHTML = content + (canSave ? '' : '<p>이 브라우저에서는 저장이 꺼져 있어요.</p>');
}

function setup() {
    $('main').className = '';
    $('#stage').innerHTML = '';
    show('<h2>아이와의 첫 만남</h2><div class="sub">' + jobs.length + '가지 미래를 향해, 스무 살까지 함께해요.</div><form onsubmit="start(event)"><div class="row"><label>아이 이름<input id="kid" maxlength="8" placeholder="이름 입력" value="루미" required></label><label>시작 나이<select id="age">' + Array.from({ length: 12 }, (_, i) => '<option ' + (i === 2 ? 'selected' : '') + ' value="' + (i + 8) + '">' + (i + 8) + '살</option>').join('') + '</select></label></div><div id="traits"></div><button class="primary">함께 시작하기</button></form>', '내가 찾은 작은 별이에요. 우리, 같이 키워 볼까요?');
    traits();
}

function start(e) {
    e.preventDefault();
    let name = $('#kid').value.trim().replace(/[<>&]/g, '');
    if (!name)
        return popup('이름을 한 글자 이상 입력해 주세요.');
    let age = +$('#age').value;
    s = { name, age, from: age, month: 1, t, m, v: [0, 0, 0, 0], xp: Array(9).fill(0), logs: [], food: 0, choice: 0 };
    choice = food = 0;
    init(s);
    save();
    play();
    modal('<h2>첫 번째 소원</h2>' + stage('age', age - 8, s.name + ' · ' + age + '살') + '<p>' + say('{이} 귓속말을 해요.') + '</p><div class="notice">“올해는 ' + wishText() + '”</div><p><small>매달 한 가지 활동을 배우고, 틈틈이 대화와 일손 돕기도 해 보세요.</small></p>', '좋아, 해 보자!');
}

function restart() { popup('<h2>새로 시작할까요?</h2><p>현재 육성 기록은 지워지고 엔딩 앨범은 남아요.</p>' + btn('새로 시작', 'dlg.close();quest=null;s=null;save();setup()', 'primary')); }

function boost(a, f) {
    let g = gains[a].slice();
    bonus(a,g);
    if ((s.m === 0 && [2, 3].includes(a)) || (s.m === 1 && a < 2) || (s.m === 2 && a >= 4 && a < 8))
        g[[2, 0, 3][s.m]] += 2;
    g[f] += 2;
    return g;
}
const desc = g => g.map((v, i) => v ? stats[i] + ' +' + v : '').filter(Boolean).join(' · ');
const level = x => Math.floor(x / 3) + 1;

function bars(r) { return '<div class="stats">' + stats.map((v, i) => '<div>' + v + ' <b>' + r.v[i] + '</b><meter min="0" max="' + (12 * (20 - r.from) * 10) + '" value="' + r.v[i] + '"></meter></div>').join('') + '</div>'; }

function historyLog() { popup('<h2>성장 일지</h2><p>' + s.name + ' · ' + s.from + '살부터 ' + s.logs.length + '개월</p><div class="log">' + (s.logs.map(x => '<p>' + x + '</p>').join('') || '한 달을 보내면 기록이 남아요.') + '</div>'); }
