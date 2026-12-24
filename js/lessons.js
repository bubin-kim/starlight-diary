// 활동 미니게임과 효과음
let puzzle;
const pick = a => a[Math.floor(Math.random() * a.length)];

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
} return a; }
const keys = [[], ['관찰', '소독', '붕대'], ['막기', '피하기', '반격'], ['돌기', '점프', '착지'], ['빨강', '노랑', '파랑'], ['도', '미', '솔'], ['장미', '국화', '수국'], [], ['다리', '숲', '언덕']];
let sound;

function chime(i) {
    try {
        sound ??= new AudioContext();
        let o = sound.createOscillator(), g = sound.createGain();
        o.frequency.value = [523, 659, 784, 1047][i];
        o.connect(g);
        g.connect(sound.destination);
        g.gain.setValueAtTime(.045, sound.currentTime);
        g.gain.exponentialRampToValueAtTime(.0001, sound.currentTime + .42);
        o.start();
        o.stop(sound.currentTime + .45);
    }
    catch { }
}

function lesson() {
    puzzle = { a: choice, step: 0, hits: 0, seq: Array.from({ length: 4 }, () => pick([0, 1, 2])), stars: shuffle([[21, 27], [67, 24], [33, 68], [78, 77]]), zone: 30 + Math.random() * 32 };
    practice();
}

function practice() {
    let { a, seq, step, zone, stars } = puzzle, overlay = '', controls = '', title = '';
    if (a === 0) {
        title = '1번부터 별을 이어 별자리를 그려요.';
        overlay = stars.map(([x, y], i) => '<button class="star" style="left:' + x + '%;top:' + y + '%" onclick="star(' + i + ')" ' + (i < step ? 'disabled' : '') + '>' + (i < step ? '★' : i + 1) + '</button>').join('');
    }
    else if (a === 7) {
        title = ['반죽 섞기', '발효시키기', '오븐에서 꺼내기'][step] + ' · 초록색에 멈춰요!';
        controls = '<div class="clock"><em style="left:' + zone + '%;width:26%"></em><i></i></div>' + btn('지금!', 'timing()', 'primary');
    }
    else {
        title = ['', '인형 돌보기', '검술 연속기', '발레 안무', '물감 순서', '악보 따라잡기', '꽃다발 주문', '', '숲길 기억하기'][a] + ' · 순서대로 눌러요';
        if ([3, 5, 8].includes(a) && !puzzle.ready) {
            title = '순서를 외운 뒤, 가리고 따라 해요!';
            controls = '<p class="notice">' + seq.map(i => keys[a][i]).join(' → ') + '</p>' + btn('외웠어요!', 'puzzle.ready=true;practice()', 'primary');
        }
        else if ([3, 5, 8].includes(a)) {
            title = '기억한 순서대로 눌러요 · ' + (step + 1) + ' / 4';
            controls = '<p class="notice">' + seq.map((i, j) => j < step ? keys[a][i] : '？').join(' → ') + '</p><div class="spread">' + keys[a].map((x, i) => btn(x, 'stepKey(' + i + ')')).join('') + '</div>';
        }
        else
            controls = '<div class="notice">' + seq.map((v, i) => i < step ? '✓' : i === step ? '<b style="color:#b21f45">〔' + keys[a][v] + '〕</b>' : keys[a][v]).join(' → ') + '</div><div class="spread">' + keys[a].map((x, i) => btn(x, 'stepKey(' + i + ')')).join('') + '</div>';
    }
    modal('<h2>' + acts[a] + '</h2>' + liveStage(a, '성공 ' + puzzle.hits + '회', overlay) + '<p>' + title + '</p>' + controls + '<p><small>보너스는 최대 +3 · 절반 이상 성공해야 실수 없이 지나가요.</small></p>', '연습 취소');
    animate(dlg, puzzle.react);
    puzzle.react = '';
}

function star(i) { chime(i); if (i === puzzle.step)
    attempt(true, 4);
else {
    puzzle.hits = Math.max(0, puzzle.hits - 1);
    puzzle.react = 'miss';
    practice();
} }

function stepKey(i) { if (choice === 5 || choice === 3)
    chime(i); attempt(puzzle.seq[puzzle.step] === i, 4); }

function timing() {
    let b = $('.clock em').getBoundingClientRect(), x = $('.clock i').getBoundingClientRect().left + 3;
    puzzle.zone = 10 + Math.random() * 55;
    attempt(x >= b.left && x <= b.right, 3);
}

function attempt(ok, n) {
    puzzle.react = ok ? 'great' : 'miss';
    if (ok)
        puzzle.hits++;
    if (++puzzle.step < n)
        return practice();
    const rate = puzzle.hits / n;
    perform(Math.round(3 * rate), twist(rate === 1 ? 2 : rate >= .5 ? 1 : 0));
}
