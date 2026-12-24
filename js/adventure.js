// 12살부터 석 달에 한 번 떠나는 모험. 별 조각 네 개를 모은다.
let quest = null;
const wait = () => Math.max(0, 3 - (months_passed() - s.trip));

function adventure() {
    if (s.age < 12)
        return modal('<h2>아직은 조금 일러요</h2>' + stage('acts', 8, '12살부터') + '<p>12살이 되면 마을 밖으로 모험을 떠날 수 있어요. 그동안 튼튼해지기!</p>');
    let no = wait() ? wait() + '달 뒤에 다시 떠날 수 있어요.' : s.stress >= 70 ? '너무 지쳤어요. 먼저 쉬게 해 주세요.' : '';
    modal('<h2>어디로 떠날까요?</h2>' + stage('acts', 8, '별 조각 ' + s.shards.length + ' / 4') + '<p>' + (no || '세 번 중 두 번 성공하면 별 조각을 찾아요. ' + (s.m === 8 ? '용감해서 스트레스도 없어요.' : '스트레스 +12')) + '</p><div class="choices">' + areas.map((a, i) => '<button ' + (no ? 'disabled' : '') + ' onclick="goTrip(' + i + ')">' + (s.shards.includes(i) ? '★ ' : '☆ ') + a[0] + '<small> · ' + ['쉬움', '보통', '어려움', '아주 어려움'][i] + '<br>' + a[1] + '</small></button>').join('') + '</div>');
}

function goTrip(i) {
    if (wait() || s.stress >= 70)
        return;
    s.trip = months_passed();
    if (s.m !== 8)
        apply('f12');
    wishTick('trip');
    save();
    quest = { i, order: shuffle(scenes.map((_, j) => j)).slice(0, 3), turn: 0, win: 0 };
    tripPage();
}

function odds(stat) {
    let normal = months_passed() * 4 + 12;
    return Math.round(limit(55 + (s.v[stat] - normal) / normal * 35 + areas[quest.i][2] + (gifted(9) ? 10 : 0), 15, 95));
}

function tripPage() {
    let x = scenes[quest.order[quest.turn]];
    modal('<h2>' + areas[quest.i][0] + ' ' + (quest.turn + 1) + '/3</h2>' + stage('acts', 8, '성공 ' + quest.win + '번') + '<p class="result">' + x[0] + '</p><div class="choices">' + x.slice(1).map((c, j) => btn(c[0] + '<small> · ' + stats[c[1]] + ' ' + odds(c[1]) + '%</small>', 'tripPick(' + j + ')')).join('') + '</div>', '');
}

function tripPick(j) {
    let c = scenes[quest.order[quest.turn]][j + 1], ok = Math.random() * 100 < odds(c[1]), k = 'kehc'[c[1]];
    let tags = apply(ok ? k + '4 g' + (3 + quest.i * 2) + (s.m === 8 ? ' h2' : '') : k + '1');
    quest.turn++;
    quest.win += +ok;
    save();
    chime(ok ? 3 : 0);
    modal('<h2>' + (ok ? '성공!' : '아쉬워요') + '</h2><p class="result">' + c[ok ? 2 : 3] + '</p>' + tags + btn(quest.turn < 3 ? '더 가 보기' : '모험 마무리', quest.turn < 3 ? 'tripPage()' : 'tripEnd()', 'primary'), '');
}

function tripEnd() {
    let { i, win } = quest, found = win >= 2 && !s.shards.includes(i);
    quest = null;
    if (found)
        s.shards.push(i);
    let all = found && s.shards.length === 4, tags = apply(win >= 2 ? 'a4 g' + (8 + i * 6 + (all ? 100 : 0)) : 'a3');
    if (all)
        s.mem.push('별 조각을 모두 맞춘 밤');
    note(areas[i][0] + ' 모험 ' + win + '/3 성공' + (found ? ' · 별 조각 획득!' : ''));
    s.news = found ? '이 별 조각, 손바닥에서 숨 쉬는 것 같아요!' : '다음엔 더 멀리 가 봐요!';
    save();
    play();
    chime(win >= 2 ? 3 : 1);
    modal('<h2>' + (found ? '별 조각을 찾았어요!' : win >= 2 ? '멋진 모험이었어요' : '무사히 돌아왔어요') + '</h2>' + stage('acts', all ? 0 : 8, '별 조각 ' + s.shards.length + ' / 4') + '<p>' + say(all ? '마지막 조각이 맞물리자 하늘에 새 별자리가 떠올랐어요. {의} 이름을 붙이기로 했어요!' : found ? '손바닥 위에서 작은 빛이 숨을 쉬어요. 앞으로 ' + (4 - s.shards.length) + '개!' : win >= 2 ? '{은} 배낭 가득 이야깃거리를 담아 왔어요.' : '“별은 못 찾았지만, 길은 외웠어요!”') + '</p>' + tags, '집으로');
}
