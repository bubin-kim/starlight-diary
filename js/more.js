// 새 직업, S클래스, 꽝 엔딩. 번호는 저장 기록에 쓰이므로 순서를 바꾸지 말고 뒤에 추가한다.
// [이름, 필요한 활동, [캐릭터 시트, 칸], 배경 칸, 장식, 편지]
const added = [
    ['별빛 제과 장인', [0, 7], ['jobscut', 7], 0, '✦🍰✦', '별 모양 쿠키를 구웠더니 정말 반짝여요! 밤에만 여는 가게랍니다. 열쇠는 우편함에 넣어 둘게요.'],
    ['왕립 군악대장', [2, 5], ['jobscut', 5], 2, '🎺♪🥁', '행진할 때 제일 앞에서 연주해요. 발은 척척, 활은 휙휙! 광장에 오면 두 박자 쉬고 손 흔들게요.'],
    ['꽃의 기사', [2, 6], ['jobscut', 2], 6, '🌹✿🌹', '갑옷 틈에 늘 꽃 한 송이를 꽂고 다녀요. 싸움보다 화해시키는 일이 더 많아서 꽃이 더 쓸모 있어요.'],
    ['기사단 요리장', [2, 7], ['extracut', 11], 11, '🔥🍲🔥', '배고픈 기사 백 명을 이기는 방법을 알아냈어요. 곱빼기예요! 이번 주 메뉴는 우리 집 스튜랍니다.'],
    ['별의 무희', [0, 3], ['jobscut', 3], 9, '✦☽✦', '별의 움직임을 춤으로 옮겼어요. 한 바퀴는 하루, 한 곡은 일 년. 어릴 때 빙글빙글 돌던 게 연습이었나 봐요.'],
    ['밤하늘 음유시인', [0, 5], ['jobscut', 5], 24, '♪✦♫', '별자리마다 노래를 하나씩 지었어요. 제일 밝은 별의 노래는 우리 집 이야기예요.'],
    ['의학 삽화가', [1, 4], ['jobscut', 4], 23, '✚✎✚', '어려운 의학책에 그림을 그려요. 꼬마 환자가 "이제 안 무서워요" 했을 때 붓을 들길 잘했다고 생각했어요.'],
    ['무용 치료사', [1, 3], ['jobscut', 1], 3, '♥♪♥', '걷기 힘들던 할머니와 오늘 왈츠를 췄어요. 딱 세 걸음이었지만 세상에서 제일 멋진 무대였어요.'],
    ['기사단 종군 화가', [2, 4], ['jobscut', 4], 2, '⚔✎⚔', '영웅의 얼굴보다 쉬는 시간의 얼굴을 더 많이 그려요. 다들 코 고는 그림은 빼 달래요.'],
    ['정원의 무희', [3, 6], ['jobscut', 3], 6, '❀✿❀', '꽃밭이 제 무대예요. 관객은 나비 여섯 마리와 정원사 할아버지. 매일 매진이랍니다!'],
    ['거리 공연가', [3, 8], ['extracut', 3], 15, '🎭♪🎭', '오늘은 다리 위, 내일은 시장! 모자에 동전보다 웃음이 많이 담겨요. 그래도 저녁값은 벌었어요.'],
    ['디저트 화가', [4, 7], ['jobscut', 7], 4, '🎨🍓🎨', '케이크에 풍경화를 그렸더니 아무도 못 먹겠대요. 그래서 두 개씩 만들어요. 보는 것 하나, 먹는 것 하나!'],
    ['오페라 무대 화가', [4, 5], ['jobscut', 4], 12, '♫🎨♫', '음악을 들으며 무대에 숲을 그려요. 1막이 끝나면 다들 나무 향이 난다고 해요.'],
    ['꽃의 연주자', [5, 6], ['jobscut', 5], 6, '♪❀♪', '연주를 들은 꽃이 더 오래 핀다는 걸 증명했어요! 온실 음악회에 초대장을 보내요.'],
    ['방랑 악사', [5, 8], ['jobscut', 5], 8, '♪☁♪', '마을마다 노래를 하나 배우고 하나 남겨요. 집에 가면 백 곡쯤 들려줄게요. 저녁 든든히 먹고 기다려요!'],
    ['숲지기', [6, 8], ['jobscut', 6], 17, '🌿🦌🌿', '숲의 나무 이름을 다 외웠어요. 제일 큰 나무에는 우리 집 문패랑 같은 글씨를 새겼… 아니, 매달았어요!'],
    ['푸드 마차 주인', [7, 8], ['jobscut', 7], 15, '🥐🐴🥐', '바퀴 달린 빵집을 열었어요. 이번 달엔 우리 동네를 지나가요. 골목에서 종소리가 나면 나예요!'],
    ['달밤의 정원사', [0, 6], ['jobscut', 6], 9, '☽❀☽', '밤에만 피는 꽃을 돌봐요. 낮잠이 많아졌지만 달빛 아래 꽃밭은 정말 꿈같아요.'],
    ['춤추는 파티시에', [3, 7], ['jobscut', 7], 3, '♪🧁♪', '반죽은 왈츠 박자로 저어야 부드러워요. 손님들이 빵을 사러 왔다가 한 곡 추고 가요.'],
    // S클래스
    ['별의 대마법사', [0], ['jobscut', 0], 9, '✦☄✦', '별 조각 네 개가 지팡이가 되었어요. 하늘에 글씨를 쓸 수 있게 됐거든요. 오늘 밤 창밖을 봐요. 첫 문장은 "고마워요"예요.'],
    ['전설의 용사', [2], ['jobscut', 2], 24, '⚔✦⚔', '용은 나쁜 용이 아니라 외로운 용이었어요. 검 대신 손을 내밀었더니 친구가 됐죠. 주말에 데려가도 돼요? 불은 안 뿜는대요. 아마도.'],
    // 꽝 엔딩: 뒤에 이유를 덧붙인다
    ['늦잠 대장', [], ['agecut', 3], 1, '💤😴💤', '일어나니까 오후 세 시예요. 내일부터 진짜 열심히 할 거예요. 진짜로요. …내일 몇 시부터가 내일이죠?', '산책만 너무 많이 했어요'],
    ['빈털터리 시인', [], ['extracut', 4], 15, '🪰👛🪰', '주머니가 가벼우니 마음도 가볍… 지는 않네요. 시 한 편에 빵 한 개로 바꿔 준대요. 오늘 저녁은 두 편짜리예요!', '스무 살에 남은 돈이 10 G도 없었어요'],
    ['이불 속 은둔자', [], ['jobscut', 0], 12, '🌧🫖🌧', '너무 달렸나 봐요. 당분간은 이불 성의 성주로 지낼래요. 면회는 간식 지참 시 가능해요.', '몸살을 세 번 이상 앓았어요'],
    ['쪽지만 남긴 방랑자', [], ['jobscut', 8], 9, '✉☽✉', '찾지 마세요! …아니, 조금은 찾아 줘요. 사실 같이 저녁 먹으면서 이야기하고 싶었어요.', '애정이 바닥났어요'],
    ['만년 견습생', [], ['agecut', 0], 20, '❓📚❓', '뭐든 조금씩은 할 줄 알아요! 문제는 조금씩만 할 줄 안다는 거예요. 열두 번째 스승님을 찾는 중이에요.', '이것저것 하다가 어느 길도 열지 못했어요'],
    ['전등을 발견한 천문학자', [0], ['jobscut', 0], 0, '💡❗💡', '새 별을 발견해서 온 나라에 발표했는데… 옆집 부엌 전등이었어요. 이웃분이 별 이름은 마음에 든대요.', '별 관측 수업에서 실수가 잦았어요'],
    ['붕대에 감긴 의사', [1], ['jobscut', 1], 1, '🩹💫🩹', '환자를 치료하려다 제가 붕대에 묶였어요. 환자분이 풀어 주셨어요. 다 나으셨대요. 이것도 치료죠?', '의학 수업에서 실수가 잦았어요'],
    ['허수아비 기사', [2], ['jobscut', 2], 8, '🐦🌾🐦', '검은 못 이겼지만 밭은 잘 지켜요! 까마귀들이 저를 무서워하지 않고 어깨에 앉는 게 문제예요.', '검술 수업에서 실수가 잦았어요'],
    ['엉덩방아 발레리나', [3], ['jobscut', 3], 3, '💫💥💫', '회전하다 넘어졌는데 관객이 기립 박수를 쳤어요. 코미디 극장에서 전속 계약을 하재요. 어… 성공인가?', '발레 수업에서 실수가 잦았어요'],
    ['얼굴이 캔버스인 화가', [4], ['jobscut', 4], 4, '🎨💦🎨', '그림보다 제 앞치마가 비싸게 팔렸어요. 제목은 「실수 1번부터 412번」이래요.', '그림 수업에서 실수가 잦았어요'],
    ['고양이를 부르는 연주자', [5], ['jobscut', 5], 24, '🐈🙀🐈', '연주만 하면 온 동네 고양이가 모여요. 사람은… 다 가요. 그래도 관객이 서른 마리나 돼요!', '바이올린 수업에서 실수가 잦았어요'],
    ['재채기하는 플로리스트', [6], ['jobscut', 6], 6, '🤧🌼🤧', '꽃가루 알레르기가 있다는 걸 가게를 열고 알았어요. 에취! 꽃잎이 날려서 축제 같대요. 에취!', '꽃꽂이 수업에서 실수가 잦았어요'],
    ['폭탄 제빵사', [7], ['jobscut', 7], 20, '💣💥🍞', '오븐이 또 날아갔어요. 빵은 돌처럼 단단하지만, 성벽 고치는 데 딱이라며 왕궁에서 삼백 개를 주문했어요!', '제빵 수업에서 실수가 잦았어요']
];
const looks = {}, BASE = jobs.length, WIZARD = BASE + 19, HERO = BASE + 20, FAIL = BASE + 21, QUEEN = 19, reasons = {};
added.forEach(([name, route, cutout, far, deco, letter, reason], k) => {
    const i = BASE + k;
    jobs.push(name);
    letters.push(letter);
    routes.push(route);
    looks[i] = { cutout, far, deco };
    if (reason)
        reasons[i] = reason;
});
for (let i = 0; i < BASE; i++)
    looks[i] = { cutout: i < 9 ? ['jobscut', i] : ['extracut', i - 9], far: i, deco: i === QUEEN ? '👑✦👑' : '' };
const isS = i => i === QUEEN || i === WIZARD || i === HERO, isFail = i => i >= FAIL;
gates[QUEEN] = 'S클래스 · 왕국 최고의 자리';
gates[WIZARD] = gates[HERO] = 'S클래스';
delete gates[25];

const span = r => (20 - r.from) * 12;
// S클래스 조건: [설명, 지금 값, 필요한 값]
function trials(r, i) {
    const n = span(r), y = 20 - r.from;
    if (i === QUEEN)
        return [['가장 낮은 능력치', Math.min(...r.v), Math.round(n * 5.3)], ['애정', r.love, 85], ['대회 우승', r.wins[0] + r.wins[1], y], ['미루·이안 친밀도 (둘 다)', Math.min(...r.bond), y * 2]];
    if (i === WIZARD)
        return [['별 조각', r.shards.length, 4], ['지성', r.v[0], n * 11], ['별 관측 횟수', r.xp[0], Math.ceil(n * .5)], ['애정', r.love, 70]];
    return [['별 조각', r.shards.length, 4], ['체력', r.v[2], Math.round(n * 10.5)], ['검술 횟수', r.xp[2], Math.ceil(n * .5)], ['검술 대회 우승', r.wins[1], Math.ceil(y * .7)]];
}

// 스무 살의 운명: S클래스 → 꽝 → 가장 어울리는 직업 순서로 저절로 정해진다.
function fate(r) {
    for (const i of [QUEEN, WIZARD, HERO])
        if (trials(r, i).every(([, now, need]) => now >= need))
            return i;
    const n = r.xp.reduce((a, b) => a + b, 0) || 1, top = r.xp.indexOf(Math.max(...r.xp.slice(0, 8)));
    if (r.love <= 5)
        return FAIL + 3;
    if (r.sick >= 3)
        return FAIL + 2;
    if (r.xp[8] / n >= .6)
        return FAIL;
    if (r.cash < 10)
        return FAIL + 1;
    if (r.xp[top] / n >= .2 && r.flop[top] / r.xp[top] >= .4)
        return FAIL + 5 + top;
    return ranking(r)[0]?.i ?? FAIL + 4;
}

const rankOf = (r, i) => isS(i) ? 4 : isFail(i) ? 0 : grade(r, i);
const badge = n => n == null ? '' : '<span class="class c' + n + '">' + ['꽝', 'C', 'B', 'A', 'S'][n] + '</span>';

// 꽝 엔딩의 우스꽝스러운 덧그림 (붕대, 물감, 그을음, 땀방울)
function mess(k) {
    const blob = (x, y, r, c) => '<path fill="' + c + '" d="M' + (x - r) + ' ' + y + 'q-1-' + r + ' ' + r + '-' + r + 't' + r + ' ' + r * .9 + 'q3 ' + r * .8 + '-' + r * .5 + ' ' + r + 'v' + r * .7 + 'q-2 3-3-1l-1-' + r * .6 + 'q-' + r + ' 1-' + r * 1.2 + '-' + r * .8 + 'Z"/>';
    const drop = '<path fill="#a5dcf6" stroke="#5a9fc4" stroke-width=".8" d="M74 17q7 10 0 14-8-3 0-14Z"/>';
    const inside = {
        6: '<g stroke="#c9b9a4" stroke-width=".6" fill="#fffdf4"><path d="M31 17l39-3 1 6-40 4Z"/><path d="M30 23l42-1v5l-41 2Z"/><path d="M42 26l24 10-3 5-23-11Z"/><path d="M27 62l50 8-1 6-50-8Z"/><path d="M26 72l50-3v6l-50 4Z"/><path d="M70 14q12 4 9 18l-4-1q2-11-7-12Z"/></g>',
        9: blob(38, 38, 6, '#ef6f86') + blob(63, 27, 5, '#5fb4ea') + blob(55, 60, 8, '#ffd04f') + blob(30, 66, 7, '#8b78d8') + blob(70, 58, 6, '#7cc77e') + blob(47, 22, 4, '#ff9d4a'),
        7: '<g fill="#4b4458"><path d="M44 6q4-9 13-6 6 1 8-3 1 8-5 11-9 4-16-2Z"/><path d="M41 3l5 1-1 3Z" fill="#f0a63a"/></g><circle cx="47" cy="1.5" r=".9" fill="#fff"/><g stroke="#d9a441" stroke-width="1.6" fill="none"><path d="M22 60l-10-8m11 12l-13-2m68-2l11-8m-10 12l12-1"/></g>',
        10: '<g stroke="#d94a5c" stroke-width="1" fill="none"><path d="M36 38l5 5m-2-6l4 5m-1-6l4 5"/></g>',
        11: '<ellipse cx="51" cy="38" rx="4.5" ry="3" fill="#ff5f5f" opacity=".6"/>' + drop,
        12: '<g fill="#2b2329" opacity=".8"><ellipse cx="40" cy="39" rx="5" ry="3"/><ellipse cx="60" cy="42" rx="6" ry="3"/><ellipse cx="52" cy="20" rx="7" ry="3"/></g><g fill="#6d6470" opacity=".7"><circle cx="24" cy="12" r="9"/><circle cx="34" cy="5" r="8"/><circle cx="72" cy="9" r="10"/><circle cx="60" cy="2" r="8"/></g>',
        0: '<g fill="#fff" stroke="#6a5b8a" stroke-width=".8" font-size="11" font-weight="900" font-family="sans-serif"><text x="66" y="46">z</text><text x="74" y="36" font-size="15">Z</text></g>'
    }[k] || drop;
    return '<svg class="mess" viewBox="0 0 100 100" stroke="none">' + inside + '</svg>';
}

// 배경과 캐릭터를 겹쳐 만든 그림
function scene(i, cls = '') {
    const { cutout, far, deco } = looks[i];
    return '<div class="layers ' + cls + (isFail(i) ? ' oops f' + (i - FAIL) : isS(i) ? ' royal' : '') + '" role="img" aria-label="' + jobs[i] + '">' + tile('far', far, 'back') + tile(...cutout, 'actor') + [...deco].filter(x => x !== '\ufe0f').map((x, n) => '<i class="d' + n + '">' + x + '</i>').join('') + (isFail(i) ? mess(i - FAIL) : '') + '</div>';
}

// 스무 살 아침, 실루엣에서 모습이 드러나는 연출
function unveil() {
    const i = s.job, n = s.grade;
    s.fresh = false;
    save();
    modal('<h2>스무 살의 아침</h2><p>' + say('{은} 과연 어떤 어른이 되었을까요?') + '</p><div class="stage unveil r' + n + '">' + scene(i) + '<div class="rays"></div></div><div class="late"><div class="big">' + badge(n) + ' ' + jobs[i] + '</div><p>' + ['앗… 이런 미래도 있네요!', '소박하지만 나다운 첫걸음이에요.', '모두가 인정하는 멋진 어른이 됐어요!', '이 분야에서 손꼽히는 사람이 됐어요!', '왕국의 역사에 이름을 남길 전설이 됐어요!'][n] + '</p>' + btn('편지 읽기', 'dlg.close()', 'primary') + '</div>', '');
    setTimeout(() => tune(n ? 0 : 1, n ? 2 : 0), 2100);
}
