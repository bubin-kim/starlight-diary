// 장비 구입, 휴식, 친구와의 만남
const soldOut = i => i === 9 ? !s.stress : i === 10 ? s.gift === months_passed() : i === 11 ? s.outing === s.age : s.bag.includes(i);

function shop(note = '') {
    modal('<h2>장미 골목 상점</h2>' + stage('town', 0, '보유 금액 ' + s.cash + ' G') + '<p>' + (note || '구입한 장비는 자동으로 사용해요.') + '</p>' + stock.map(([name, p, e], i) => '<div class="item"><div><b>' + name + '</b><br><small>' + e + '</small></div><button ' + (soldOut(i) || p > s.cash ? 'disabled' : '') + ' onclick="buy(' + i + ')">' + (s.bag.includes(i) ? '보유 중' : i > 9 && soldOut(i) ? (i === 11 ? '다녀왔어요' : '선물했어요') : p + ' G') + '</button></div>').join(''));
}

function buy(i) {
    let [x, p] = stock[i];
    if (s.cash < p || soldOut(i))
        return;
    s.cash -= p;
    if (i === 9)
        s.stress = Math.max(0, s.stress - 30);
    else if (i === 10) {
        apply('a6');
        s.gift = months_passed();
        s.news = '나 주는 거예요? 자기 전에 한 번 더 꺼내 볼래요!';
    }
    else if (i === 11) {
        apply('a15 f-60');
        s.outing = s.age;
        s.news = '바다가 이렇게 넓은 줄 몰랐어요! 조개껍데기는 내 보물이에요.';
    }
    else
        s.bag.push(i);
    s.logs.unshift(s.age + '살 ' + s.month + '월 · ' + x + ' 구매 −' + p + ' G');
    save();
    play();
    shop(x + ' 구매 완료!');
}

function social() {
    modal('<h2>친구의 초대</h2>' + stage('town', 3, '미루와 이안') + '<p>' + (s.talked ? '이번 달에는 이미 만났어요. 다음 달에 또 놀아요!' : (s.m === 3 ? '사교적인 성격 덕분에 친밀도 +2, 스트레스 −8':'한 달에 한 번, 친구를 만나면 친밀도 +1, 스트레스 −5')) + '</p>' + friends.map((x, i) => '<div class="item"><div>' + x + ' ♥ ' + s.bond[i] + '<br><small>' + (i ? '검술 대회 ' + s.wins[i] + '승' : '요리 대결 ' + s.wins[i] + '승') + '</small></div>' + (s.talked ? '' : btn(i ? '호숫가 걷기' : '간식 나누기', 'visit(' + i + ')', 'mini')) + '</div>').join(''));
}

function visit(i) {
    if (s.talked)
        return;
    s.talked = true;
    s.bond[i] += s.m === 3 ? 2 : 1;
    wishTick('friend');
    s.stress = Math.max(0, s.stress - (s.m === 3 ? 8 : 5));
    s.v[i ? 2 : 3] += 2;
    s.news = (i ? ['이안이 호숫가에서 발놀림을 알려 줬어요.', '이안이 시합에서 져도 악수하자고 약속했어요.', '우리 둘만 아는 지름길이 생겼어요.'] : ['미루와 딸기 파이를 반씩 나눴어요.', '미루가 할머니의 비밀 레시피를 보여 줬어요!', '오늘은 내가 미루의 도시락을 만들었어요.'])[(s.bond[i] - 1) % 3];
    s.logs.unshift(s.age + '살 ' + s.month + '월 · ' + s.news);
    dlg.close();
    save();
    play();
}
