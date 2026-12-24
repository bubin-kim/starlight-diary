// 재능 12가지와 성격 12가지. 저장 기록이 번호를 쓰므로 순서를 바꾸지 말고 맨 뒤에 추가한다.
tal.push('손재주', '탐구', '공감', '음악', '행운', '장사 수완', '모험심', '튼튼함', '무대 체질');
moods.push('사교적인', '끈기 있는', '호기심 많은', '느긋한', '꼼꼼한', '용감한', '낙천적인', '애교 많은', '승부욕 강한');
const gifts = ['지성이 오르는 활동에서 지성 +2', '감성이 오르는 활동에서 감성 +2', '체력이 오르는 활동에서 체력 +2', '그림·꽃꽂이·제빵의 주 능력 +3', '별 관측·의학·산책에서 지성 +3', '배려가 오르는 활동에서 배려 +2', '발레와 바이올린에서 감성 +3', '평범한 달이 15% 확률로 대성공이 돼요', '일손 돕기와 장터에서 버는 돈 +50%', '모험 성공 확률 +10%', '수업 스트레스 −3, 검술·발레에서 체력 +1', '대회와 음악회 보상이 두 배'];
const tempers = ['검술·발레에서 체력 +2', '별 관측·의학에서 지성 +2', '그림부터 제빵까지 취미 활동 시 배려 +2', '친구 만남마다 친밀도 +2, 스트레스 −8', '수업 스트레스 −3', '지난달과 다른 활동을 하면 주 능력 +2', '산책과 휴식 때 스트레스가 더 많이 풀려요', '실수할 확률이 절반', '모험이 힘들지 않고, 성공마다 체력 +2', '실수한 달에도 성장이 줄지 않아요', '대화할 때마다 애정 +3', '대성공 보너스 +7, 대회에서 이기면 능력 +4'];

// 성격별 말투: 평소 두 마디, 최고의 달, 실수한 달
const voices = [
    ['가만히 있으면 발바닥이 간질간질해요!', '오늘 계단을 두 칸씩 뛰어 올라갔어요!', '봤어요? 봤어요?! 나 방금 날았어요!', '에잇, 다시! 한 번만 더요!'],
    ['빗소리를 들으면서 책장을 넘겼어요.', '서두르지 않아도 별은 뜨더라고요.', '천천히 했더니 정말 됐어요.', '어디서 틀렸는지 알 것 같아요. 적어 둘게요.'],
    ['길고양이한테 목도리를 빌려줬어요.', '오늘 하루 어땠어요? 내가 먼저 물어보고 싶었어요.', '이거, 제일 먼저 보여 주고 싶었어요!', '난 괜찮아요. 걱정 안 해도 돼요. 진짜예요!'],
    ['빵집 아저씨랑 벌써 친구 됐어요!', '새로 온 친구들 이름을 다 외웠어요. 열한 명!', '친구들이 다 같이 박수 쳐 줬어요!', '옆자리 친구가 같이 웃어 줬어요. 그럼 됐죠, 뭐.'],
    ['어제보다 딱 하나만 더 해 볼래요.', '백 번 하면 된대요. 지금 서른두 번째예요.', '서른세 번째에 드디어 됐어요!', '아직 포기 안 했어요. 한 번 더 갈게요.'],
    ['달팽이는 잘 때 문을 닫을까요?', '저 구름 뒤에는 뭐가 있어요?', '왜 잘됐는지도 꼭 알아낼 거예요!', '어? 이러면 안 되는 거였구나. 신기하다!'],
    ['오 분만… 아니, 구름 하나만 더 보고요.', '밥은 천천히 먹어야 맛있어요.', '어라, 벌써 다 됐네요?', '뭐, 이런 달도 있는 거죠. 하암.'],
    ['연필을 키 순서대로 줄 세워 놨어요.', '내일 준비물은 벌써 세 번 확인했어요.', '계획표대로예요. 동그라미 쳐도 되죠?', '확인을 하나 빠뜨렸어요… 다음엔 꼭 챙길게요!'],
    ['옷장 속 괴물이요? 어제 내가 먼저 인사했어요.', '제일 높은 미끄럼틀, 내가 먼저 탔어요!', '하나도 안 무서웠어요! 진짜로요!', '넘어지는 것도 연습이래요. 나 안 울었어요!'],
    ['비가 오면 물웅덩이가 생기잖아요. 신난다!', '오늘도 좋은 일이 세 개는 있을 거예요.', '거봐요, 잘될 줄 알았어요!', '쏟은 모양이 토끼 같아요. 이것도 좋은데요?'],
    ['나 오늘 귀엽죠? 한 번만 더 말해 줘요!', '안아 주면 숙제도 두 배로 할 수 있어요.', '잘했으니까 쓰다듬어 주세요. 여기요, 여기!', '히잉… 호 해 주면 나을 것 같아요.'],
    ['이안보다 먼저 일어났어요. 내가 이긴 거예요!', '계단 오르기 시합할래요? 준비, 시작!', '일등! 나 일등 맞죠?!', '방금 건 연습이에요. 진짜 승부는 지금부터!']
];

// 새 아이콘 18개: 재능 3~11번, 성격 3~11번
shapes.push(
    '<path fill="#ffd691" d="M9 6h25v7H9zM9 39h25v7H9z"/><path fill="#ef7f93" d="M13 13h17v26H13z"/><path d="M13 19l17 4M13 26l17 4M13 33l17 4"/><path fill="#cfe3ee" d="M44 7l4 2-9 37-3-1Z"/>',
    '<circle fill="#bfe4f7" cx="22" cy="21" r="17"/><path fill="#ffd35e" d="M22 9l3.600 7.400 8.100 1.100-5.900 5.600 1.500 8-7.300-3.900-7.300 3.900 1.500-8-5.900-5.600 8.100-1.100Z"/><path fill="#c98a5a" d="M32 36l5-5 12 12q0 6-6 5Z"/>',
    '<path fill="#f6909d" d="M27 28C4 15 19 0 27 11 35 0 50 15 27 28Z"/><path fill="#ffe0c4" d="M3 31l9-2q6 0 10 4h7q5 2 1 6h-8 11l11-7q6 0 3 5L34 48H17L3 45Z"/>',
    '<path fill="#a98be0" d="M18 41V11l25-7v31h-5V15l-15 4v22Z"/><ellipse fill="#cdb8f3" cx="15" cy="42" rx="8" ry="6"/><ellipse fill="#cdb8f3" cx="35" cy="36" rx="8" ry="6"/>',
    '<path d="M27 26q2 14 11 22" stroke-width="3"/><g fill="#93d38d"><path d="M26 24C12 20 11 8 18 5q6-1 8 4 2-5 8-4c7 3 6 15-8 19Z"/><path transform="rotate(90 26 24)" d="M26 24C12 20 11 8 18 5q6-1 8 4 2-5 8-4c7 3 6 15-8 19Z"/><path transform="rotate(180 26 24)" d="M26 24C12 20 11 8 18 5q6-1 8 4 2-5 8-4c7 3 6 15-8 19Z"/><path transform="rotate(270 26 24)" d="M26 24C12 20 11 8 18 5q6-1 8 4 2-5 8-4c7 3 6 15-8 19Z"/></g>',
    '<path fill="#dba66e" d="M18 16Q1 30 7 42q3 7 19 7t19-7q6-12-11-26Z"/><path fill="#f0c794" d="M15 4q6 4 11 0 5 4 11 0l-4 11H19Z"/><path fill="#ef7f93" d="M16 13h20v5H16z"/><circle fill="#ffd35e" cx="26" cy="34" r="9"/><path d="M26 29v10M23 32h6"/>',
    '<path fill="#ffd691" d="M21 2h10v6H21z"/><circle fill="#ffd691" cx="26" cy="28" r="21"/><circle fill="#fff6e2" cx="26" cy="28" r="15"/><path fill="#ef7786" d="M36 17l-6 15-8-8Z"/><path fill="#8ab9ec" d="M16 39l6-15 8 8Z"/>',
    '<path fill="#8fc3e2" d="M26 3q9 6 19 6 1 28-19 40Q6 37 7 9q10 0 19-6Z"/><path fill="#d9eef9" d="M26 9q6 4 13 5 0 18-13 28Z"/><path fill="#ffd35e" d="M26 14l3.200 6.600 7.200 1-5.200 5 1.300 7.100-6.500-3.400-6.500 3.400 1.300-7.100-5.200-5 7.200-1Z"/>',
    '<circle fill="#d6deea" cx="34" cy="16" r="13"/><path d="M26 7l17 17M23 14l12 13M34 4l12 12"/><path fill="#8a76c4" d="M23 20l10 10L13 48q-8 3-8-5Z"/><path fill="#ffd35e" d="M12 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>',
    '<path fill="#ffc6d5" d="M3 7h31v21H18l-8 8v-8H3Z"/><path fill="#bfe4f7" d="M20 22h29v19h-5v8l-9-8H20Z"/><path fill="#f27a90" d="M17 23C5 17 13 9 17 14c4-5 12 3 0 9Z"/><path d="M29 31v1M35 31v1M41 31v1" stroke-width="3.500"/>',
    '<path stroke="#6fae62" stroke-width="3.500" d="M26 37V21"/><path fill="#d99a6c" d="M8 36h36l-4 13H12Z"/><path fill="#b4de88" d="M26 24Q7 25 6 6q20 0 20 18Z"/><path fill="#8fcb6d" d="M26 29q0-15 20-15 0 16-20 15Z"/>',
    '<circle fill="#ffe08a" cx="26" cy="26" r="22"/><path d="M18 20q0-9 9-9 8 0 8 7 0 6-8 9v4" stroke-width="5"/><circle cx="27" cy="39" r="2.600" fill="#925636"/>',
    '<path fill="#dcecf8" d="M13 42Q2 41 3 31q1-8 9-8 2-12 14-12 11 1 12 12 11 0 11 10 0 8-10 9Z"/><path d="M16 30q3 3 6 0M29 30q3 3 6 0M24 35q2 2 4 0"/><path stroke-width="2.200" d="M39 4h7l-7 7h7"/>',
    '<path fill="#dba66e" d="M7 7h38v42H7z"/><path fill="#fffaf0" d="M12 12h28v32H12z"/><path fill="#ef7f93" d="M18 3h16v8H18z"/><path stroke="#6fae62" stroke-width="3.500" d="M16 22l3 3 5-6M16 34l3 3 5-6"/><path d="M29 23h7M29 35h7"/>',
    '<path fill="#e8984c" d="M26 3l7 4 8 0 3 8 6 6-2 8 0 8-8 4-5 7-9-1-9 1-5-7-8-4 0-8-2-8 6-6 3-8 8 0Z"/><circle fill="#ffdca3" cx="26" cy="27" r="15"/><path d="M20 24v2M32 24v2M26 32q-3 5-6 1M26 32q3 5 6 1" stroke-width="2.400"/><path fill="#925636" d="M23 28h6l-3 4Z"/>',
    '<path fill="#f6909d" d="M3 40a23 23 0 0 1 46 0h-7a16 16 0 0 0-32 0Z"/><path fill="#ffd35e" d="M10 40a16 16 0 0 1 32 0h-6a10 10 0 0 0-20 0Z"/><path fill="#9fcbe3" d="M16 40a10 10 0 0 1 20 0h-6a4 4 0 0 0-8 0Z"/><path fill="#fff" d="M2 46q-1-8 7-9 9 0 9 9ZM34 46q0-9 9-9 8 1 7 9Z"/>',
    '<path fill="#ffe3c4" d="M7 6l12 9h14l12-9 2 25q-2 17-21 17T5 31Z"/><path fill="#ffb3c0" stroke="none" d="M11 13l5 4-5 5ZM41 13l-5 4 5 5Z"/><path d="M16 28q3-4 6 0M30 28q3-4 6 0M26 33q-2 5-6 2M26 33q2 5 6 2" stroke-width="2.400"/><g fill="#ff9fb0" stroke="none"><circle cx="13" cy="35" r="3.500"/><circle cx="39" cy="35" r="3.500"/></g>',
    '<path d="M14 10H5q0 13 12 14M38 10h9q0 13-12 14" stroke-width="3"/><path fill="#ffce62" d="M13 4h26q2 26-13 28Q11 30 13 4Z"/><path fill="#ffb347" d="M23 32h6v8h-6z"/><path fill="#d99156" d="M13 40h26v8H13z"/><path fill="#fff6cf" d="M26 9l2.600 5.300 5.800.8-4.200 4 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.200-4 5.800-.8Z"/>');
const traitIcon = (kind, j) => icon(j < 3 ? 1 + 3 * kind + j : 4 + 9 * kind + j);

// 재능은 두 개까지 가질 수 있다. 두 번째는 13살이 지난 첫 생일에 피어난다.
const gifted = i => s.t === i || s.t2 === i;
const toil = () => 9 - (s.m === 4 ? 3 : 0) - (gifted(10) ? 3 : 0);
const relief = () => s.m === 6 ? 50 : 36;

function traits(focus) {
    $('#traits').innerHTML = [tal, moods].map((group, i) => {
        const now = i ? m : t;
        return '<h4>' + (i ? '성격' : '재능') + '<small>' + (i ? '말투와 움직임도 달라져요' : '13살부터 하나 더 피어나요') + '</small></h4><div class="grid">' + group.map((x, j) => '<button type="button" class="option" aria-pressed="' + (now === j) + '" onclick="' + (i ? 'm' : 't') + '=' + j + ';traits(' + i + ')">' + traitIcon(i, j) + x + '</button>').join('') + '</div><div class="perk" aria-live="polite">' + (i ? tempers[m] : gifts[t]) + '</div>';
    }).join('') + '<div class="center">' + btn('🎲 하늘에 맡기기', 't=Math.floor(Math.random()*tal.length);m=Math.floor(Math.random()*moods.length);traits()', 'mini') + '</div>';
    if (focus !== undefined)
        refocus('#traits .grid:nth-of-type(' + (focus ? 3 : 1) + ') [aria-pressed=true]');
}
const refocus = k => document.querySelector(k)?.focus?.({ preventScroll: true });

function bonus(a, g) {
    for (const i of [s.t, s.t2]) {
        if (i < 3 && g[i])
            g[i] += 2;
        if (i === 3 && [4, 6, 7].includes(a))
            g[strong(a)] += 3;
        if (i === 4 && [0, 1, 8].includes(a))
            g[0] += 3;
        if (i === 5 && g[3])
            g[3] += 2;
        if (i === 6 && [3, 5].includes(a))
            g[1] += 3;
        if (i === 10 && [2, 3].includes(a))
            g[2] += 1;
    }
    if (s.m === 5 && s.xp.some(Boolean) && s.choice !== a)
        g[strong(a)] += 2;
}

// 꼼꼼한 성격은 실수를 막고, 행운은 평범한 달을 대성공으로 바꾼다.
function twist(result) {
    if (!result && s.m === 7 && Math.random() < .5)
        result = 1;
    return result === 1 && gifted(7) && Math.random() < .15 ? 2 : result;
}

// 이번 달 결과까지 반영한 성장량
function harvest(points, result) {
    const g = upgrade(choice, food);
    g[strong(choice)] += points + (result === 2 ? s.m === 11 ? 7 : 3 : 0);
    return result || s.m === 9 ? g : g.map(v => Math.ceil(v / 2));
}

// ── 두 번째 재능
const NEAR = [4, 5, 2, 6, 3, 6, 3, 3, 9]; // 많이 한 활동과 어울리는 재능

function budding() {
    const near = NEAR[s.xp.indexOf(Math.max(...s.xp))], rest = shuffle(tal.map((_, i) => i).filter(i => i !== s.t && i !== near));
    s.buds = near === s.t ? rest.slice(0, 3) : [near, rest[0], rest[1]];
    s.tale.push('bloom');
}

function bloomPage() {
    modal('<h2>새로운 재능이 피어났어요</h2>' + stage('age', s.age - 8, s.age + '살 · ' + s.name) + '<p>' + say('훌쩍 자란 {이} 스스로도 몰랐던 재능을 찾아냈어요. 어떤 재능을 키워 줄까요?') + '</p><div class="choices">' + s.buds.map(i => '<button class="trait" onclick="bloom(' + i + ')">' + traitIcon(0, i) + '<span><b>' + tal[i] + '</b><small>' + gifts[i] + '</small></span></button>').join('') + '</div>', '');
}

function bloom(i) {
    if (!s.buds?.includes(i))
        return;
    s.t2 = i;
    delete s.buds;
    s.tale.shift();
    s.mem.push(tal[i] + ' 재능을 찾은 날');
    note('새로운 재능 · ' + tal[i]);
    s.news = '나한테 이런 재능이 있었다니! 거울 보고 한 번 더 해 볼래요.';
    save();
    play();
    chime(3);
    modal('<h2>' + tal[i] + ' 재능을 얻었어요!</h2><div class="medal">' + traitIcon(0, i) + '</div><p>' + gifts[i] + '</p>', '좋아!');
}

// ── 내 아이
const traitCard = (kind, j, name) => '<div class="item trait">' + traitIcon(kind, j) + '<span><small>' + name + '</small><b>' + (kind ? moods : tal)[j] + '</b><small>' + (kind ? tempers : gifts)[j] + '</small></span></div>';

function dress() {
    modal('<h2>' + s.name + '</h2>' + liveStage(choice, acts[choice]) + '<p>“' + voices[s.m][s.month % 2] + '”</p>' + traitCard(0, s.t, '타고난 재능') + (s.t2 == null ? s.age < 19 ? '<div class="item trait later"><i>?</i><span><small>두 번째 재능</small><b>아직 잠들어 있어요</b><small>' + Math.max(13, s.age + 1) + '살 생일에 피어나요</small></span></div>' : '' : traitCard(0, s.t2, '새로 피어난 재능')) + traitCard(1, s.m, '성격') + btn(data.paused ? '움직임 켜기' : '움직임 멈추기', 'toggleMotion()', 'mini'));
    animate(dlg);
}

function toggleMotion() {
    data.paused = !data.paused;
    save();
    draw();
    dress();
}
