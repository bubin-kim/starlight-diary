// 요리 대결과 검술 대회
const recipes = [
    ['빵을 부풀릴 재료는?', ['효모', '소금', '시나몬'], 0],
    ['흰자로 구름처럼 폭신한 머랭을 만들려면?', ['약불에 졸이기', '거품 내기', '체에 내리기'], 1],
    ['바삭한 파이 반죽에 넣을 버터는?', ['끓인 버터', '녹인 버터', '차가운 버터'], 2],
    ['케이크에 생크림을 바를 때는?', ['시트를 식힌 뒤', '오븐에 넣기 전', '뜨거울 때'], 0],
    ['레몬 타르트에 향긋함을 더하려면?', ['씨앗', '노란 껍질', '흰 속껍질'], 1],
    ['초콜릿을 부드럽게 녹이는 방법은?', ['얼음에 담그기', '직화로 굽기', '약한 열에 중탕하기'], 2]
];
const stances = [['이안이 공격하려고 검을 높이 들었어요.', '막기'], ['이안이 방어 자세로 버텨요.', '허점 유도'], ['이안이 빈틈을 보이며 유인해요.', '거리 두기']];

const prize = won => (won ? 80 : 20) * (gifted(11) ? 2 : 1);

function duel(i) { s.round = { i, order: shuffle(i ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]).slice(0, 3), turn: 0, score: 0, msg: '', shuffle: shuffle([0, 1, 2]) }; save(); duelPage(); }

function duelPage() {
    let { i, order, turn, score, msg, shuffle: list } = s.round, j = order[turn], finish = score >= 2 || turn - score >= 2;
    let hint = finish ? -1 : i ? j : recipes[j][2], assist = s.xp[i ? 2 : 7] >= 2 || s.bond[i] >= 3;
    let html = '<h2>' + months[s.pending] + '</h2>' + stage('town', i + 1, s.name + ' ' + score + ' 대 ' + (turn - score) + ' ' + friends[i]) + '<p>' + msg + '</p>';
    if (finish)
        return modal(html + '<p class="prize">' + (score >= 2 ? '우승! +' + prize(true) + ' G' : '아쉽지만 잘했어요! +' + prize(false) + ' G') + '</p>' + btn('시상식 마치기', 'award()', 'primary'), '');
    modal(html + '<p><b>' + (i ? stances[j][0] : recipes[j][0]) + '</b></p><div class="spread">' + list.map(v => btn((assist && hint === v ? '★ ' : '') + (i ? stances[v][1] : recipes[j][1][v]), 'answer(' + v + ')', 'mini')).join('') + '</div><p><small>' + (assist ? '훈련과 우정 덕분에 좋은 선택이 보여요.' : '해당 활동 2회 또는 친밀도 3부터 힌트가 생겨요.') + '</small></p>', '');
}

function answer(v) {
    let r = s.round, j = r.order[r.turn], correct = r.i ? j : recipes[j][2];
    r.msg = v === correct ? '멋진 선택! 한 점을 얻었어요.' : '상대가 한 점 획득! 좋은 선택은 ' + (r.i ? stances[j][1] : recipes[j][1][correct]);
    r.score += +(v === correct);
    r.turn++;
    r.shuffle = shuffle([0, 1, 2]);
    save();
    duelPage();
}

function award() {
    let { i, score } = s.round, won = score >= 2;
    s.wins[i] += +won;
    if (won)
        wishTick('win');
    s.bond[i]++;
    s.cash += prize(won);
    s.v[i ? 2 : 1] += (won ? 6 : 3) * (gifted(11) ? 2 : 1) + (won && s.m === 11 ? 4 : 0);
    next(months[s.pending] + (won ? ' 우승!' : ' 참가!') + ' ' + friends[i] + '와 더 친해졌어요.');
}
