// 특별 조건, 진로 점수, 엔딩 앨범과 편지
function qualified(r, i) {
    let b = r.bond.every(x => x >= 2);
    if (i === 19)
        return b && r.wins.some(Boolean);
    if (i === 24)
        return b;
    if (i === 20 || i === 21)
        return r.wins[i - 20] > 0;
    return !gates[i] || r.bag.some(j => stock[j][0] === gates[i]);
}

// 활동 비중, 조합의 균형, 레벨, 능력치와 특별 조건으로 후보를 정렬한다.
function ranking(r) {
    let n = r.xp.reduce((a, b) => a + b, 0) || 1;
    return routes.map((a, i) => {
        let x = a.map(j => r.xp[j]), min = Math.min(...x), sum = x.reduce((a, b) => a + b, 0), mix = a.length > 1;
        let skill = a.reduce((p, j) => p + level(r.xp[j]) - 1, 0);
        let fit = a.reduce((p, j) => p + r.v[strong(j)], 0) / a.length;
        let score = (sum + min * (mix ? 1.7 : 0) + skill * .35 + fit * .052) / n + (gates[i] ? .22 : 0) + (i === 19 ? 1.1 : 0);
        return { i, score, ok: qualified(r, i) && min >= Math.ceil(n * (mix ? (a.length === 4 ? .12 : .18) : .12)) };
    }).filter(x => x.ok && x.i < WIZARD && x.i !== QUEEN).sort((a, b) => b.score - a.score);
}

const career = fate;

function hint(i) {
    const open = s && s.age < 20;
    if (isFail(i))
        return modal('<h2>???</h2><div class="stage unveil still">' + scene(i) + '</div><p>어딘가 살짝 어긋난 미래예요.</p><div class="notice">힌트 · ' + reasons[i] + '</div>' + btn('목록으로', 'album()', 'mini'));
    if (isS(i))
        return modal('<h2>' + badge(4) + ' ' + jobs[i] + '</h2><div class="stage unveil still">' + scene(i) + '</div>' + (open ? trials(s, i).map(([name, now, need]) => '<div class="item"><span>' + name + '</span><b>' + (now >= need ? '✓ ' : '') + now + ' / ' + need + '</b></div>').join('') : '<p>' + trials({ from: 10, v: [0, 0, 0, 0], love: 0, wins: [0, 0], bond: [0, 0], shards: [], xp: [] }, i).map(x => x[0]).join(' · ') + '을 모두 높이 쌓아야 해요.</p>') + btn('목록으로', 'album()', 'mini'));
    modal('<h2>' + jobs[i] + '</h2><p>' + routes[i].map(a => acts[a] + (s ? ' ' + s.xp[a] + '회' : '')).join(' ＋ ') + '</p><p>각 활동을 전체 기간의 ' + (routes[i].length === 2 ? 18 : 12) + '% 이상 연습해요.</p><div class="notice">' + (gates[i] || '관련 능력치와 활동 레벨을 높여 보세요.') + '</div>' + btn('목록으로', 'album()', 'mini'));
}

function album() {
    const all = jobs.map((_, i) => i), groups = [['S클래스', all.filter(isS)], ['직업', all.filter(i => !isS(i) && !isFail(i))], ['꽝… 이런 미래도?', all.filter(isFail)]];
    let top = s && s.age < 20 ? ranking(s).slice(0, 3).map(x => jobs[x.i]).join(' · ') : '';
    modal('<h2>엔딩 앨범</h2><p>' + Object.keys(data.book).length + ' / ' + jobs.length + '　·　' + (top ? '지금 유력한 진로<br>' + top : '카드를 눌러 힌트를 확인하세요.') + '</p>' + groups.map(([name, list]) => '<h4>' + name + '<small>' + list.filter(i => data.book[i]).length + ' / ' + list.length + '</small></h4><div class="grid">' + list.map(i => data.book[i] ? btn(art(i) + badge(data.book[i].grade) + ' ' + jobs[i], 'memory(' + i + ')') : btn((isS(i) ? '👑' : isFail(i) ? '💥' : '♧') + '<br>' + (isFail(i) ? '???' : jobs[i]), 'hint(' + i + ')')).join('') + '</div>').join(''));
}

function memory(i) { modal(card(data.book[i]) + btn('진로 힌트', 'hint(' + i + ')', 'mini')); }

function card(r, end = false) {
    let i = r.job;
    return '<h2>' + jobs[i] + '</h2><div class="center">' + r.name + ' · 20살 1월 1일<br>' + badge(r.grade) + '</div>' + (end ? '' : art(i)) + '<p>' + letters[i] + '</p>' + epilogue(r) + '<div class="notice">' + (isFail(i) ? reasons[i] + (routes[i].length ? '<br>' : '') : '') + routes[i].map(j => acts[j] + ' Lv.' + level(r.xp[j]) + ' (' + r.xp[j] + '회)').join(' · ') + (gates[i] ? '<br>' + gates[i] : '') + '</div>' + bars(r) + (r.wins ? '<p><small>요리 대결 ' + r.wins[0] + '승 · 검술 대회 ' + r.wins[1] + '승' + (r.shards ? ' · 별 조각 ' + r.shards.length + '개 · 애정 ' + r.love : '') + '</small></p>' : '');
}

function ending(r) { show(card(r, true) + btn('성장 일지', 'historyLog()', 'primary') + btn('성장 앨범', 'ages()', 'mini') + btn('새 아이 만나기', 'restart()', 'mini'), '', r.name, 20); draw(); if (r.fresh)
    unveil(); }
