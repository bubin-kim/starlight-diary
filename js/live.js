// 활동 장면을 움직이는 인형극 엔진 3.3
// 그림을 머리·몸·팔·다리·소품으로 나눠 관절로 돌리고, 머리카락·리본·치마는 스프링으로 늦게 따라오게 한다.
// 좌표는 모두 1200×1200 장면 기준. 각도는 라디안이고 +가 시계 방향.
const { sin, cos, PI, abs, random } = Math;
const smooth = (a, b, x) => { x = limit((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const near = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));
const pulse = (t, a, b) => t < a || t > b ? 0 : sin((t - a) / (b - a) * PI);

// [시간, 값, 도착 방식] 목록을 따라가는 반복 동작. in: 점점 빠르게 꽂기, out: 빠르게 나가 멈추기
function track(t, keys) {
    const end = keys[keys.length - 1][0];
    t = (t % end + end) % end;
    let i = 1;
    while (keys[i][0] < t)
        i++;
    const [t0, v0] = keys[i - 1], [t1, v1, how] = keys[i], u = (t - t0) / (t1 - t0 || 1);
    return v0 + (v1 - v0) * (how === 'in' ? u ** 3 : how === 'out' ? 1 - (1 - u) ** 3 : u * u * (3 - 2 * u));
}
// p를 축으로 돌려 q 자리에 놓는다.
function hinge(p, angle, q = p, sx = 1, sy = 1) {
    const C = cos(angle), S = sin(angle);
    return (x, y) => { x = (x - p[0]) * sx; y = (y - p[1]) * sy; return [q[0] + x * C - y * S, q[1] + x * S + y * C]; };
}
// 뿌리(a)에서 끝(b)으로 갈수록 많이 휘는 부드러운 것들: [ax, ay, bx, by, 폭, 각도]
const flow = list => (x, y) => {
    let X = x, Y = y;
    for (const [ax, ay, bx, by, w, angle] of list) {
        const dx = bx - ax, dy = by - ay, u = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
        if (u <= 0)
            continue;
        const k = Math.min(u, 1.2), ox = x - ax - dx * k, oy = y - ay - dy * k, a = angle * k * Math.exp(-(ox * ox + oy * oy) / (w * w));
        if (abs(a) < .0006)
            continue;
        const qx = x - ax, qy = y - ay, C = cos(a) - 1, S = sin(a);
        X += qx * C - qy * S;
        Y += qx * S + qy * C;
    }
    return [X, Y];
};

// 머리마다 목 위치와 리본·머리카락 줄기
const HEADS = [
    { neck: [578, 456], strands: [[430, 265, 275, 455, 85, 1.5], [420, 330, 390, 490, 62, .8]] },
    { neck: [600, 515], strands: [[470, 205, 245, 385, 95, 1.3], [420, 330, 400, 480, 70, .8], [835, 330, 775, 500, 45, .7]] },
    { neck: [430, 458], strands: [[270, 250, 140, 395, 78, 1.4], [250, 330, 240, 450, 58, .8], [535, 320, 530, 445, 32, .7]] },
    { neck: [690, 268], strands: [[500, 130, 385, 290, 75, 1.4], [510, 205, 500, 305, 58, .8], [805, 150, 790, 245, 34, .7]] },
    { neck: [500, 408], strands: [[330, 190, 185, 405, 80, 1.3], [310, 300, 290, 430, 62, .8], [645, 220, 640, 355, 35, .7]] },
    { neck: [560, 325], strands: [[395, 130, 275, 305, 80, 1.4], [390, 210, 390, 335, 62, .8], [695, 165, 690, 250, 32, .7]] },
    { neck: [640, 392], strands: [[470, 150, 325, 395, 90, 1.3], [440, 270, 425, 415, 68, .8], [805, 220, 790, 355, 36, .7]] },
    { neck: [630, 420], strands: [[460, 210, 315, 405, 80, 1.3], [450, 290, 425, 428, 62, .8], [775, 270, 770, 385, 36, .7]] },
    { neck: [570, 310], strands: [[430, 120, 255, 285, 80, 1.4], [400, 190, 385, 315, 62, .8], [705, 150, 712, 285, 36, .7]] },
    { neck: [1030, 490], strands: [[930, 380, 915, 450, 30, .7], [1110, 380, 1120, 450, 34, .7]] }
];

// 활동별 안무. c는 그리기 도구: draw(부위, 변형, 그물, 투명도), body, head, spring, flush
const POSE = [
    // 별 관측: 망원경을 천천히 옮기며 별을 따라가고, 찾으면 까치발을 든다
    c => {
        const { t } = c, a = track(t, [[0, 0], [2, -.026], [3.2, -.026], [5.2, .024], [6.8, .024], [8.4, 0]]), up = track(t, [[0, 0], [2.2, 0], [2.5, 1, 'out'], [3.1, 1], [3.4, 0], [8.4, 0]]);
        const scope = hinge([875, 372], a), [ex, ey] = scope(668, 366), ox = ex - 668, oy = ey - 366, wind = c.wind; // 몸 전체가 망원경 눈금을 따라가고, 머리는 목에 붙어 있다
        const hem = c.spring('hem', wind * .16 + up * .05, 30, 5);
        const B = c.body({ foot: [490, 1108], hip: 960, dx: ox, dy: oy - up * 5, breath: [780, 560, 1.6], soft: [[450, 600, 245, 740, 70, hem * 1.7], [430, 610, 350, 800, 55, hem * 1.3], [430, 680, 250, 940, 120, hem * .75], [630, 700, 690, 870, 70, -hem * .5], [470, 480, 420, 540, 40, hem]] });
        c.draw('body', B, 16);
        c.head(0, B, -.015 * up + .012 * sin(t * 1.3));
        c.draw('scope', scope);
    },
    // 의학: 붕대를 세 바퀴 감고 토끼와 눈을 맞춘다
    c => {
        const { t } = c, P = 6.4, u = t % P, on = smooth(0, .4, u) * (1 - smooth(3.7, 4.1, u)), q = u * PI * 2 / 1.25, hx = on * 15 * cos(q), hy = on * 19 * sin(q), look = smooth(4, 4.4, u) * (1 - smooth(6, 6.4, u));
        const pet = look * sin(u * 9) * 7, nod = c.spring('nod', look * -.09 + .025 * sin(t * 1.9), 50, 7), ear = c.spring('ear', look * .28 + (u > 1.4 && u < 1.55 || u > 3 && u < 3.12 ? .5 : 0) + .05 * sin(t * 2.3), 160, 11);
        const hands = (x, y) => { const w = near(x, y, 715, 742, 85, 62) + .45 * near(x, y, 600, 745, 80, 50) * (1 - near(x, y, 715, 742, 85, 62)); return [x + (hx + pet) * w, y + hy * w]; };
        const ears = flow([[960, 545, 1045, 462, 42, ear], [1000, 585, 1160, 545, 46, ear * .75]]);
        c.draw('rabbit', (x, y) => {
            const w = 1 - smooth(690, 745, y), k = near(x, y, 745, 745, 58, 60);
            [x, y] = ears(x, y);
            const r = hinge([915, 720], nod * w)(x, y);
            return [r[0] + (hx + pet) * k * .8, r[1] + hy * k * .8 - 3 * sin(t * 2.4) * (1 - smooth(720, 880, y))];
        }, 14);
        const B = c.body({ foot: [560, 905], hip: 700, ang: .018 * sin(t * 1.1) + .03 * on - .01 * look, breath: [760, 520, 3], soft: [[360, 610, 230, 700, 70, .1 * sin(t * 1.6)]] });
        c.draw('body', (x, y) => { [x, y] = hands(x, y); return B(x, y); }, 16);
        c.head(1, B, .035 * sin(t * 1.1 + .4) - look * .07 + on * .02 * sin(q * .5), { joy: look > .5 });
        if (look > .6 && c.every(.32))
            c.emit('heart', 860 + random() * 120, 520, 1);
    },
    // 검술: 준비 → 내려치기 → 칼이 맞물려 멈춤 → 물러나기, 다음엔 친구 차례
    c => {
        const { t } = c, P = 4.2;
        const mine = track(t, [[0, 0], [.5, -.4], [.62, -.4], [.78, .3, 'in'], [.98, .3], [1.5, .02], [2.1, 0], [2.5, .12], [2.72, .2, 'in'], [2.95, .2], [3.5, 0], [P, 0]]);
        const step = track(t, [[0, 0], [.5, -.35], [.78, 1, 'in'], [.98, 1], [1.55, .1], [2.45, 0], [2.72, -.55, 'in'], [3, -.5], [3.6, 0], [P, 0]]);
        const his = track(t, [[0, 0], [.6, .1], [.78, -.1, 'in'], [.98, -.1], [1.5, 0], [2.1, .32], [2.5, .32], [2.72, -.2, 'in'], [2.95, -.2], [3.5, .02], [P, 0]]);
        const back = track(t, [[0, 0], [.65, .1], [.78, .7, 'in'], [1.05, .7], [1.7, 0], [2.1, .3], [2.72, -1, 'in'], [2.95, -1], [3.6, 0], [P, 0]]);
        const u = t % P, hit = u > .76 && u < .86 || u > 2.7 && u < 2.8;
        const cape = c.spring('cape', -step * .3 + .06 * sin(t * 2.1), 38, 5), sway = .012 * sin(t * 2.4);
        const H = c.body({ foot: [1010, 985], hip: 800, who: 'boy', dx: back * 34, dy: abs(back) * 8, ang: back * .035 + sway, breath: [700, 500, 2.5] });
        c.draw('boybody', H, 12);
        c.draw('boyarm', hinge([1010, 552], his + back * .03, H(1010, 552)));
        c.head(9, H, -.05 * back - .02 * sin(t * 2.4), { part: 'boyhead', pre: 'b' });
        const B = c.body({ foot: [360, 1105], hip: 830, dx: step * 44, dy: abs(step) * 13, ang: step * .05 + sway, breath: [660, 470, 3], soft: [[260, 520, 30, 700, 130, cape], [300, 640, 330, 870, 100, cape * .4], [490, 640, 545, 740, 60, -cape * .5]] });
        c.draw('body', B, 16);
        c.head(2, B, -.05 * step - .02 * sin(t * 2.4), { brave: hit });
        c.draw('arm', hinge([365, 505], mine + step * .04 - c.miss * (.2 + .22 * sin(t * 15)), B(365, 505)));
        if (hit && c.once('hit' + (u < 2 ? 1 : 2) + Math.floor(t / P))) {
            c.emit('spark', 775, 400, 12);
            c.v.shake = 1;
        }
        const w = u - .62;
        if (w > .02 && w < .34) { // 칼이 지나간 자리
            c.flush();
            const { g } = c, f = 1 - smooth(.12, .34, w), [px, py] = B(365, 505);
            g.save();
            g.globalAlpha = .75 * f;
            g.lineCap = 'round';
            for (const [r, wd] of [[545, 30], [500, 16], [455, 8]]) {
                g.strokeStyle = '#fffbe8';
                g.lineWidth = wd * f;
                g.beginPath();
                g.arc(px, py, r, -1.05 - .28, -1.05 + limit(w / .16, 0, 1) * .62 - .28);
                g.stroke();
            }
            g.restore();
        }
    },
    // 발레: 몸을 숙이며 다리를 높이 들고, 팔을 크게 돌려 일어난 뒤, 살짝 앉았다가 뛰어오른다
    c => {
        const { t } = c, P = 7.2, u = t % P, calm = 1 - smooth(4.05, 4.4, u) * (1 - smooth(5.9, 6.5, u));
        const plie = track(t, [[0, 0], [4.1, 0], [4.55, 1], [4.72, 0, 'in'], [5.42, 0], [5.56, .85, 'out'], [6, 0], [P, 0]]), fly = u > 4.7 && u < 5.44 ? (u - 4.7) / .74 : 0, air = fly ? 4 * fly * (1 - fly) : 0;
        const slow = sin(u / 4.1 * PI * 2) * calm, slip = c.miss * sin(t * 17), dip = track(t, [[0, 0], [.35, 0], [1.55, 1], [2.05, 1], [3.05, 0], [P, 0]]) * (1 - c.miss), port = track(t, [[0, 0], [1.5, -1.5], [2.1, -1.2], [3.15, 2], [3.7, 1.2], [4.2, 0], [P, 0]]);
        const leg = c.spring('leg', .05 * slow - .06 + dip * .3 + air * .24 - plie * .2 - c.miss * .3 + slip * .12, 45, 9), arms = c.spring('arms', slow * .3 + port + air * 1.3 - plie * .7 + slip * 2.4, 60, 7);
        const tutu = limit(c.spring('tutu', (c.v.lastY || 0) * .0009, 90, 9), -.2, .2), y = -108 * air - 4 * abs(sin(t * 9)) * smooth(.4, 1, u) * (1 - smooth(2.6, 3.2, u)), x = track(t, [[0, -34], [.4, -34], [1.6, -70], [3.1, 30], [4.4, 30], [5.5, -20], [6.6, -34], [P, -34]]);
        c.v.lastY = limit((y - (c.v.prevY ?? y)) / Math.max(c.dt, .008), -800, 800);
        c.v.prevY = y;
        const B = c.body({ foot: [660, 1138], hip: 700, x, y, sy: 1 - .06 * plie, ang: .16 * dip - .03 * smooth(2.6, 3.2, u) * calm + .03 * air, breath: [560, 330, 2.5], soft: [[600, 480, 410, 540, 130, -tutu - .03 * slow], [780, 490, 1010, 610, 130, tutu + .03 * slow]] });
        c.shadow(660 + x, 1140, 120, 1 - air * .6);
        const A = B.angle;
        c.draw('leg', hinge([480, 455], leg + A, B(480, 455)));
        c.draw('armR', (x0, y0) => hinge([800, 300], -arms * .16 + A, B(800, 300))(...flow([[930, 225, 1090, 185, 60, -arms * .16]])(x0, y0)), 5);
        c.draw('body', B, 18);
        c.draw('armL', (x0, y0) => hinge([680, 350], arms * .13 + A, B(680, 350))(...flow([[520, 355, 365, 385, 60, arms * .16]])(x0, y0)), 5);
        c.head(3, B, -.1 * dip - .03 * port - air * .06 + plie * .05, { joy: air > .1 });
        if (fly && c.every(.05))
            c.emit('twinkle', 560 + x + random() * 220, 1090 + y, 1);
        if (plie > .6 && u > 5.4 && c.once('land' + Math.floor(t / P)))
            c.emit('twinkle', 660 + x, 1130, 10);
    },
    // 그림: 붓끝이 지나간 자리부터 그림이 번져 나온다
    c => {
        const { t, v } = c, P = 12, u = t % P, p = v.progress ?? smooth(.3, 10, u) * 1.02, done = p >= 1;
        c.canvas(p, v.progress == null ? smooth(11.4, 12, u) : 0);
        const on = done ? 0 : 1, a = c.spring('brush', on * (.13 * sin(t * 5.2) + .07 * sin(t * 2.1 + 1)) - (done ? .2 : 0), 120, 14), dx = c.spring('bx', on * (30 * sin(t * .9) + 10 * sin(t * 2.6)) - (done ? 26 : 0), 60, 11), dy = c.spring('by', on * 24 * sin(t * 1.27 + 1) + (done ? 18 : 0), 60, 11);
        const sleeve = (x, y) => { const w = near(x, y, 690, 535, 62, 72) * .95; return [x + dx * w, y + dy * w]; };
        const bow = c.spring('sash', .07 * sin(t * 1.5) - dx * .003, 30, 5);
        const B = c.body({ foot: [420, 930], hip: 760, ang: .022 * sin(t * .9) + (done ? -.02 : .012), breath: [720, 450, 3], soft: [[350, 690, 205, 960, 70, bow], [760, 760, 850, 880, 80, -bow * .4]] });
        c.draw('body', (x, y) => B(...sleeve(x, y)), 16);
        c.head(4, B, .045 * sin(t * .9 + .6) - (done ? .05 : 0), { joy: done });
        const e = B(712, 535);
        c.draw('arm', hinge([712, 535], a + B.angle, [e[0] + dx, e[1] + dy]));
        if (on && c.every(.4)) {
            const [bx, by] = hinge([712, 535], a + B.angle, [e[0] + dx, e[1] + dy])(893, 338);
            c.emit('paint', bx, by, 1);
        }
        if (done && c.every(.18))
            c.emit('twinkle', 800 + random() * 330, 140 + random() * 400, 1);
    },
    // 바이올린: 활이 줄 위를 곧게 오가고 몸은 선율에 실려 흔들린다
    c => {
        const { t } = c, s = track(t, [[0, -46], [.95, 50], [1.05, 50], [2, -46], [2.1, -46], [2.55, 8], [2.65, 8], [3.1, -40], [3.2, -40], [4.4, 52], [4.5, 52], [5.4, -46]]), ux = .566, uy = -.824, sx = ux * s, sy = uy * s;
        const lean = c.spring('lean', .04 * sin(t * 1.16), 24, 6), skirt = c.spring('skirt', -lean * 2.6, 22, 4);
        const B = c.body({ foot: [600, 1140], hip: 930, ang: lean, dy: 5 * (1 - cos(t * 2.32)), breath: [560, 330, 3], soft: [[500, 560, 290, 900, 150, skirt], [720, 560, 890, 880, 150, skirt], [470, 620, 285, 720, 45, skirt * 1.6]] });
        const arm = (x, y) => { const w = near(x, y, 430, 440, 62, 75) * .5; return [x + sx * w, y + sy * w]; };
        c.shadow(600, 1150, 130, 1);
        c.draw('body', (x, y) => B(...arm(x, y)), 18);
        c.head(5, B, -lean * .8 + .035 * sin(t * 1.16 + .9));
        const m = B(640, 425), H = [m[0] + sx, m[1] + sy], n = B(465, 440), E = [n[0] + sx * .5, n[1] + sy * .5], a0 = Math.atan2(425 - 440, 640 - 465), dx = H[0] - E[0], dy = H[1] - E[1];
        c.draw('bow', hinge([640, 425], B.angle, H));
        c.draw('forearm', hinge([465, 440], Math.atan2(dy, dx) - a0, E, Math.hypot(dx, dy) / Math.hypot(175, 15), 1));
        if (c.every(.55))
            c.emit('note', 760 + random() * 160, 270, 1);
    },
    // 꽃꽂이: 꽃을 다듬고, 가까이 다가가 향기를 맡는다
    c => {
        const { t } = c, P = 7, u = t % P, smell = smooth(4.2, 4.9, u) * (1 - smooth(6.1, 6.8, u)), tidy = 1 - smooth(3.8, 4.2, u) * (1 - smooth(6.6, 7, u));
        const reach = tidy * track(t, [[0, 0], [.5, 1], [.8, .55], [1.1, 1], [1.7, 0], [2.3, 0], [2.7, .9], [2.95, .5], [3.2, .9], [3.8, 0], [P, 0]]), stem = c.spring('stem', (reach > .5 ? .05 * sin(t * 13) : 0) + .02 * sin(t * 1.5) - smell * .03, 90, 6);
        const B = c.body({ foot: [560, 1200], hip: 960, ang: .014 * sin(t * 1.2) + smell * .055, breath: [660, 450, 3], soft: [[480, 640, 310, 870, 75, .09 * sin(t * 1.4)], [470, 760, 320, 1040, 110, .05 * sin(t * 1.4 - .6)]] });
        c.draw('body', B, 16);
        c.head(6, B, .04 * sin(t * 1.2 + .5) + smell * .07 - reach * .03, { shut: smell > .55, smile: smell > .3 });
        c.draw('bouquet', flow([[925, 690, 940, 300, 320, stem], [980, 640, 1190, 560, 70, -stem]]), 12);
        const e = B(640, 655);
        c.draw('arm', hinge([640, 655], -.1 * reach + smell * .04 + .012 * sin(t * 1.2), [e[0] + 9 * reach, e[1] - 2 * reach]));
        if ((smell > .5 || reach > .8) && c.every(.22))
            c.emit('petal', 840 + random() * 260, 360 + random() * 120, 1);
    },
    // 제빵: 거품기가 반죽에 원을 그리고, 반죽이 따라 돈다
    c => {
        const { t } = c, P = 7.5, u = t % P, on = smooth(0, .5, u) * (1 - smooth(5.4, 5.9, u)), q = c.phase('whisk', (3 + 4.6 * on) * (on > .02 ? 1 : 0)), rx = on * 40 * cos(q), ry = on * 11 * sin(q), rest = 1 - on;
        const B = c.body({ foot: [640, 835], hip: 640, ang: .01 * sin(t * 1.4), dx: on * 4 * cos(q - .5), breath: [640, 440, 3], soft: [[400, 640, 275, 820, 80, .05 * sin(t * 1.7)]] });
        const sleeve = (x, y) => { const w = near(x, y, 415, 500, 62, 66) * .6; return [x + rx * w, y + (ry - rest * 10) * w]; };
        c.draw('body', (x, y) => B(...sleeve(x, y)), 16);
        c.head(7, B, .05 * sin(t * 1.4 + .5) - rest * .05, { joy: rest > .6 });
        const wob = on * .006 * sin(q + 1);
        c.draw('bowl', hinge([638, 885], wob));
        c.flush();
        c.batter(q, on);
        const e = B(425, 505);
        c.draw('arm', hinge([425, 505], on * .035 * sin(q + .6) - rest * .05, [e[0] + rx, e[1] + ry - rest * 10]));
        c.draw('rim', hinge([638, 885], wob));
        if (on > .8 && c.every(.5))
            c.emit('flour', 560 + random() * 150, 690, 1);
    },
    // 산책: 발을 번갈아 디디며 걷고, 토끼가 옆에서 깡충깡충 뛴다
    c => {
        const { t } = c, w = c.phase('walk', 1.02), k = w % 1, stride = q => { q = (q % 1 + 1) % 1; return q < .5 ? [44 - 176 * q, 0] : [-44 + 88 * smooth(.5, 1, q), pulse(q, .5, 1)]; };
        const [fx, fy] = stride(k), [bx, by] = stride(k + .5), y = -11 * abs(sin(w * PI * 2)), pack = c.spring('pack', y * .006 + .05, 70, 6), swing = c.spring('swing', .16 * sin(w * PI * 2), 40, 5);
        const B = c.body({ foot: [500, 1000], hip: 990, y, ang: .012 * sin(w * PI * 2) + .015, breath: [640, 380, 2], soft: [[340, 420, 300, 600, 70, pack], [330, 690, 290, 795, 40, pack * 1.5], [470, 690, 390, 760, 70, swing * .4], [660, 590, 725, 680, 60, -swing * .35], [630, 380, 700, 415, 40, swing]] });
        const legs = (hip, foot, x, lift) => { const h = B(...hip), L = foot[1] - hip[1]; return (X, Y) => { const v = limit((Y - hip[1]) / L, -.2, 1.1); return [X + (h[0] - hip[0]) * (1 - v) + x * v - lift * 16 * v, Y + (h[1] - hip[1]) * (1 - v) - lift * 62 * (.35 + .65 * v)]; }; };
        c.shadow(560, 1118, 170, .8);
        c.draw('legB', legs([470, 700], [380, 1110], bx, by), 7);
        c.draw('legF', legs([610, 640], [580, 960], fx, fy), 7);
        c.draw('stick', hinge([690, 470], .07 * sin(w * PI * 2 + .6), B(690, 470)));
        c.draw('body', B, 16);
        c.head(8, B, -.03 * sin(w * PI * 2 - .5) + .03 * sin(t * .8));
        const r = c.phase('hop', 1.35) % 1, h = r < .72 ? 4 * (r / .72) * (1 - r / .72) : 0, sq = r > .72 ? pulse(r, .72, 1) : 0, ear = c.spring('ear', r < .36 ? -.35 : .22, 90, 9), rx = 26 * sin(t * .5);
        c.shadow(890 + rx, 1030, 95, .8 - h * .4);
        c.draw('rabbit', (X, Y) => hinge([890, 1020], (.36 - r) * .22 * (h > 0 ? 1 : 0), [890 + rx, 1020 - 74 * h], 1 + .06 * sq, 1 - .1 * sq)(...flow([[930, 800, 845, 675, 60, ear], [905, 805, 770, 745, 50, ear]])(X, Y)), 10);
    }
];
const SEATED = [1, 4, 6, 7];
const GLOW = ['twinkle', 'heart', '', 'twinkle', '', '', 'petal', 'flour', 'leaf'];

const live = (() => {
    const views = [], pool = [];
    let gl, flat, puppet, buffer, alphaAt, running = false, last = 0, cost = 0, skip = false;
    const cap = () => flat ? 600 : 840;
    function setup() {
        puppet = document.createElement('canvas');
        puppet.width = puppet.height = 840;
        // 파일을 더블클릭해 열면 브라우저가 그림을 그래픽 카드로 보내지 못하게 막는다
        gl = location.protocol === 'file:' && !liveArt('cut', 0).startsWith('data:') ? null : puppet.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
        if (!gl) { // 그래픽 가속이 없으면 2D로 그린다
            puppet.width = puppet.height = 600;
            flat = puppet.getContext('2d');
            return;
        }
        const program = gl.createProgram(), shader = (kind, code) => { let x = gl.createShader(kind); gl.shaderSource(x, code); gl.compileShader(x); gl.attachShader(program, x); };
        shader(gl.VERTEX_SHADER, 'attribute vec4 p;varying vec2 v;void main(){v=p.zw;gl_Position=vec4(p.x/600.-1.,1.-p.y/600.,0.,1.);}');
        shader(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float a;void main(){gl_FragColor=texture2D(s,v)*a;}');
        gl.bindAttribLocation(program, 0, 'p');
        gl.linkProgram(program);
        gl.useProgram(program);
        alphaAt = gl.getUniformLocation(program, 'a');
        buffer = new Float32Array(20 * 20 * 24);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.clearColor(0, 0, 0, 0);
        gl.viewport(0, 0, 840, 840);
    }
    function art(a) { // 처음 필요할 때만 그림을 읽는다
        if (pool[a])
            return pool[a];
        const p = pool[a] = { cut: new Image(), bg: new Image(), left: 2 };
        p.cut.onload = p.bg.onload = () => { if (!--p.left) {
            wake();
            setTimeout(() => art((a + 1) % RIG.length), 600); // 다음 장면을 미리 받아 두면 활동을 바꿀 때 바로 움직인다
        } };
        p.cut.src = liveArt('cut', a);
        p.bg.src = liveArt('bg', a);
        return p;
    }
    function bind(p) {
        if (!gl)
            return;
        if (!p.texture) {
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
            gl.bindTexture(gl.TEXTURE_2D, p.texture = gl.createTexture());
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p.cut);
            for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
                gl.texParameteri(gl.TEXTURE_2D, k, v);
        }
        gl.bindTexture(gl.TEXTURE_2D, p.texture);
    }
    function drawPart(a, name, fn, n, alpha) {
        const rig = RIG[a], part = rig.parts[name];
        if (!part || alpha < .01)
            return;
        if (flat)
            n = n > 4 ? Math.ceil(n / 2.4) : n;
        const [ax, ay, aw, ah, x, y, w, h] = part, pts = [];
        for (let j = 0; j <= n; j++)
            for (let i = 0; i <= n; i++) {
                const u = i / n, v = j / n;
                let [X, Y] = fn(x + u * w, y + v * h);
                if (a === 3) { // 뛰어오를 자리를 남기려고 조금 작게
                    X = 640 + (X - 640) * .87;
                    Y = 1138 + (Y - 1138) * .87;
                }
                pts.push([X, Y, ax + u * aw, ay + v * ah]);
            }
        if (flat)
            return flatPart(pool[a].cut, pts, n, alpha);
        let k = 0;
        for (let j = 0; j < n; j++)
            for (let i = 0; i < n; i++) {
                const q = j * (n + 1) + i;
                for (const e of [q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1]) {
                    const z = pts[e];
                    buffer[k++] = z[0];
                    buffer[k++] = z[1];
                    buffer[k++] = z[2] / rig.w;
                    buffer[k++] = z[3] / rig.h;
                }
            }
        gl.uniform1f(alphaAt, alpha);
        gl.bufferData(gl.ARRAY_BUFFER, buffer.subarray(0, k), gl.DYNAMIC_DRAW);
        gl.drawArrays(gl.TRIANGLES, 0, k / 4);
    }
    function flatPart(img, pts, n, alpha) {
        const m = puppet.width / 1200;
        flat.globalAlpha = alpha;
        const tri = (a, b, c, whole) => {
            const [x0, y0, u0, v0] = a, [x1, y1, u1, v1] = b, [x2, y2, u2, v2] = c, d = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
            const A = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) / d, C = ((x2 - x0) * (u1 - u0) - (x1 - x0) * (u2 - u0)) / d, B = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) / d, D = ((y2 - y0) * (u1 - u0) - (y1 - y0) * (u2 - u0)) / d;
            flat.save();
            flat.scale(m, m);
            if (!whole) {
                const mx = (x0 + x1 + x2) / 3, my = (y0 + y1 + y2) / 3;
                flat.beginPath();
                for (const [x, y] of [a, b, c]) {
                    const l = Math.hypot(x - mx, y - my) || 1;
                    flat.lineTo(x + (x - mx) / l * 2.6, y + (y - my) / l * 2.6);
                }
                flat.clip();
            }
            flat.transform(A, B, C, D, x0 - A * u0 - C * v0, y0 - B * u0 - D * v0);
            const e = whole ? 0 : 3, u = Math.min(u0, u1, u2) - e, v = Math.min(v0, v1, v2) - e, w = Math.max(u0, u1, u2) + e - u, h = Math.max(v0, v1, v2) + e - v;
            flat.drawImage(img, u, v, w, h, u, v, w, h);
            flat.restore();
        };
        if (n === 1)
            tri(pts[0], pts[1], pts[2], true);
        else
            for (let j = 0; j < n; j++)
                for (let i = 0; i < n; i++) {
                    const q = j * (n + 1) + i;
                    tri(pts[q], pts[q + 1], pts[q + n + 1]);
                    tri(pts[q + 1], pts[q + n + 2], pts[q + n + 1]);
                }
        flat.globalAlpha = 1;
    }
    function wipe() { flat ? flat.clearRect(0, 0, puppet.width, puppet.height) : gl.clear(gl.COLOR_BUFFER_BIT); }

    // ── 반짝이, 하트, 음표 같은 입자
    const LOOK = {
        twinkle: ['star', '#fff3b0', .9, 24, -40, 0], heart: ['heart', '#ff8fae', 1.6, 26, -90, 0], spark: ['star', '#fff6c4', .4, 34, 0, 620], paint: ['dot', '', .9, 11, 60, 90], note: ['♪', '#fff4d8', 2, 46, -95, 26], petal: ['petal', '', 2.6, 19, 75, 40], flour: ['dot', '#fffdf4', .8, 8, -120, 60], leaf: ['leaf', '', 4, 17, 46, 40], smoke: ['puff', '#fffafd', 1.1, 62, -60, 120], burst: ['star', '', 1.2, 34, -30, 430], sweat: ['drop', '#a9e2fb', .8, 24, 60, 130], confetti: ['chip', '', 2.6, 27, 420, 60]
    };
    function emit(v, kind, x, y, n) {
        const [shape, color, life, size, rise, speed] = LOOK[kind];
        for (let i = 0; i < n; i++) {
            const a = random() * PI * 2, k = speed * (.4 + random() * .6);
            v.bits.push({ shape, x, y, vx: cos(a) * k, vy: sin(a) * k + rise, g: kind === 'flour' ? 300 : 0, life: 0, max: life * (.7 + random() * .6), size: size * (.6 + random() * .7), spin: random() * 6, color: color || pick({ paint: ['#ff7f9b', '#ffd35e', '#6cc4f2', '#a98be0', '#83cf8b'], petal: ['#ffb3c8', '#ffd1dc', '#fff3f0'], leaf: ['#b9dd7a', '#e6dd7e', '#8cc98a'] }[kind] || ['#ffe27a', '#ff9fb8', '#9fdcff', '#c8a8ff', '#fff']) });
        }
    }
    function drawBits(v, g, dt) {
        v.bits = v.bits.filter(b => (b.life += dt) < b.max);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        for (const b of v.bits) {
            const k = b.life / b.max, r = b.size;
            b.vy += b.g * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (b.shape === 'star' && b.vx)
                b.vx *= 1 - 3 * dt, b.vy *= 1 - 3 * dt;
            g.save();
            g.globalAlpha = Math.min(1, k * 8, (1 - k) * 2.6) * (b.shape === 'puff' ? .8 : 1);
            g.translate(b.x + (b.shape === 'petal' || b.shape === 'leaf' || b.shape === '♪' ? sin(b.life * 3 + b.spin) * 16 : 0), b.y);
            g.fillStyle = b.color;
            g.beginPath();
            if (b.shape === 'star') {
                const q = r * (.7 + .3 * sin(b.life * 14 + b.spin));
                for (let i = 0; i < 8; i++) {
                    const z = i % 2 ? q * .24 : q, a = i * PI / 4;
                    g.lineTo(sin(a) * z, cos(a) * z);
                }
                g.shadowColor = '#ffcf5e';
                g.shadowBlur = 12;
            }
            else if (b.shape === 'heart') {
                g.scale(r / 14, r / 14);
                g.moveTo(0, 12);
                g.bezierCurveTo(-24, -4, -10, -18, 0, -6);
                g.bezierCurveTo(10, -18, 24, -4, 0, 12);
            }
            else if (b.shape === 'petal' || b.shape === 'leaf') {
                g.rotate(b.spin + b.life * 1.7);
                g.scale(1, .35 + .65 * abs(sin(b.life * 2.4 + b.spin)));
                g.moveTo(-r, 0);
                g.quadraticCurveTo(0, -r, r, 0);
                g.quadraticCurveTo(0, r * .8, -r, 0);
            }
            else if (b.shape === 'drop') {
                g.moveTo(0, -r);
                g.quadraticCurveTo(r * .9, r * .5, 0, r * .7);
                g.quadraticCurveTo(-r * .9, r * .5, 0, -r);
            }
            else if (b.shape === 'chip') {
                g.rotate(b.spin + b.life * 6);
                g.rect(-r / 2, -r / 3 * abs(cos(b.life * 9)), r, r * .66 * abs(cos(b.life * 9)));
            }
            else if (b.shape === '♪') {
                g.font = '900 ' + r + 'px serif';
                g.shadowColor = '#6b3a5c';
                g.shadowBlur = 7;
                g.fillText(b.spin > 3 ? '♪' : '♫', 0, 0);
            }
            else if (b.shape === 'puff') {
                const q = r * (.7 + k), f = g.createRadialGradient(0, 0, 0, 0, 0, q);
                f.addColorStop(0, '#ffffff');
                f.addColorStop(.55, '#fff7fbcc');
                f.addColorStop(1, '#fff7fb00');
                g.fillStyle = f;
                g.arc(0, 0, q, 0, PI * 2);
            }
            else
                g.arc(0, 0, r, 0, PI * 2);
            g.fill();
            g.restore();
        }
    }

    // ── 배경의 빛과 그림자
    function glow(g, x, y, r, color, k) {
        const f = g.createRadialGradient(x, y, 0, x, y, r);
        f.addColorStop(0, color);
        f.addColorStop(1, color.slice(0, 7) + '00');
        g.globalAlpha = k;
        g.fillStyle = f;
        g.fillRect(x - r, y - r, r * 2, r * 2);
        g.globalAlpha = 1;
    }
    function rays(g, t, x, color) {
        g.save();
        g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 4; i++) {
            const o = x + i * 150 + 26 * sin(t * .35 + i * 2), k = .05 + .035 * sin(t * .6 + i * 1.7), f = g.createLinearGradient(o, 0, o - 330, 1100);
            f.addColorStop(0, color);
            f.addColorStop(1, color.slice(0, 7) + '00');
            g.globalAlpha = k * 1.6;
            g.fillStyle = f;
            g.beginPath();
            g.moveTo(o, -10);
            g.lineTo(o + 85, -10);
            g.lineTo(o - 240, 1200);
            g.lineTo(o - 470, 1200);
            g.fill();
        }
        g.restore();
    }
    function behind(g, a, t) {
        if (a !== 0)
            return;
        glow(g, 1070, 75, 230 + 12 * sin(t), '#fff6d8ff', .26);
        for (let i = 0; i < 26; i++) {
            const x = 350 + i * 397 % 830, y = 14 + i * 211 % 330, k = sin(t * (1.1 + i % 5 * .33) + i * 2.1);
            if (k > .25) {
                g.globalAlpha = (k - .25) * 1.2;
                g.fillStyle = '#fffdf0';
                const r = 3 + i % 4 * 2.4;
                g.beginPath();
                for (let j = 0; j < 8; j++)
                    g.lineTo(x + sin(j * PI / 4) * (j % 2 ? r * .25 : r * 1.6), y + cos(j * PI / 4) * (j % 2 ? r * .25 : r * 1.6));
                g.fill();
            }
        }
        for (const [every, x, y] of [[5.3, 1130, 40], [7.9, 900, 20], [11, 760, 60]]) {
            const u = (t % every) / .9;
            if (u < 1) {
                const X = x - 430 * u, Y = y + 190 * u, f = g.createLinearGradient(X, Y, X + 170, Y - 75);
                f.addColorStop(0, '#ffffff');
                f.addColorStop(1, '#ffffff00');
                g.globalAlpha = sin(u * PI);
                g.strokeStyle = f;
                g.lineWidth = 5;
                g.lineCap = 'round';
                g.beginPath();
                g.moveTo(X, Y);
                g.lineTo(X + 170, Y - 75);
                g.stroke();
            }
        }
        g.globalAlpha = 1;
    }
    function front(g, a, t) {
        const flick = .8 + .12 * sin(t * 9.1) + .08 * sin(t * 23.7);
        g.save();
        g.globalCompositeOperation = 'lighter';
        if (a === 0) {
            glow(g, 132, 1035, 210, '#ffb84dff', .34 * flick);
            glow(g, 1025, 860, 130, '#ffd37aff', .2 * flick);
        }
        if (a === 7)
            glow(g, 1110, 340, 330, '#ff8a2bff', .36 * flick);
        if (a === 5)
            for (const [x, y, r] of [[160, 125, 90], [215, 90, 100], [262, 125, 90], [1172, 240, 110]])
                glow(g, x, y, r, '#ffc45eff', .34 * (.8 + .2 * sin(t * 8 + x)));
        g.restore();
        if ([1, 3, 4, 6, 8].includes(a))
            rays(g, t, { 1: 260, 3: 760, 4: 560, 6: 820, 8: 520 }[a], '#fff3c9ff');
    }
    const BLOBS = Array.from({ length: 54 }, (_, i) => { const v = (i + .5) / 54, w = i * .618 % 1; return [.02 + (abs((v * 6) % 2 - 1) * .7 + w * .3) * .96, limit(v * .92 + .04 + (w - .5) * .16, 0, 1), 58 + w * 40]; });

    function paint(v, now, dt) {
        const p = art(v.a), a = v.a;
        if (p.left)
            return;
        const g = v.canvas.getContext('2d'), M = v.canvas.width / 1200, tempo = v.tempo;
        v.time += dt * tempo;
        const t = v.time, u = v.mood ? (now - v.moodAt) / 1.7 : 2;
        if (u > 1)
            v.mood = '';
        const sit = SEATED.includes(a), great = v.mood === 'great', miss = v.mood === 'miss', fade = v.mood ? Math.min(1, u * 9, (1 - u) * 5) : 0;
        // 대성공: 폴짝폴짝, 실수: 비틀비틀
        const re = { y: great ? -(sit ? 17 : a === 8 ? 36 : 62) * abs(sin(u * PI * 3)) * (1 - u * .45) : 0, ang: great ? .02 * sin(u * PI * 6) : miss ? (sit ? .06 : a ? .17 : .06) * sin(u * 15) * (1 - u) : 0, sq: great && !sit ? .045 * Math.max(0, cos(u * PI * 6)) * fade : miss ? .06 * fade : 0, dx: miss && a === 2 ? -34 * fade : a === 0 && (miss || great) ? -(miss ? 66 : 44) * fade : 0 };
        if (v.blink < now - .16)
            v.blink = now + (random() < .16 ? .1 : 1.7 + random() * 3.2);
        const bu = (now - v.blink) / .16, blink = bu > 0 && bu < 1 ? bu < .3 ? bu / .3 : bu > .7 ? (1 - bu) / .3 : 1 : 0;
        v.shake = Math.max(0, (v.shake || 0) - dt * 5);
        const z = 1.018 + .012 * sin(now * .21), qx = 600 + 60 * sin(now * .13), qy = 560, jx = v.shake * 7 * sin(now * 90), jy = v.shake * 5 * cos(now * 70);
        g.setTransform(M * z, 0, 0, M * z, M * (qx - qx * z + jx), M * (qy - qy * z + jy));
        if (a === 8) { // 숲길은 옆으로 흘러간다
            const x = (t * 1.02 * 88) % 880; // 폭 880마다 자연스럽게 이어지는 그림
            for (const o of [-880, 0, 880, 1760])
                g.drawImage(p.bg, o - x - 1, -14, 882, 1228);
        }
        else
            g.drawImage(p.bg, -14, -14, 1228, 1228);
        behind(g, a, now);
        bind(p);
        wipe();
        const c = {
            t, dt: dt * tempo, v, g, miss: miss ? fade : 0, wind: .5 * sin(now * .7) + .3 * sin(now * 1.9 + 1) + .2 * sin(now * 3.7),
            draw: (name, fn, n = 1, alpha = 1) => drawPart(a, name, fn, n, alpha),
            flush() { g.drawImage(puppet, 0, 0, 1200, 1200); wipe(); },
            spring(name, target, k, damp) {
                const q = v.springs[name] ??= { x: target, v: 0 };
                for (let i = 0; i < 3; i++) {
                    q.v += ((target - q.x) * k - q.v * damp) * dt / 3;
                    q.x += q.v * dt / 3;
                }
                return q.x;
            },
            phase(name, speed) { return v.phases[name] = (v.phases[name] || 0) + dt * tempo * speed; },
            every(gap) { const due = v.beat >= gap; if (due)
                v.beat = 0; return due; },
            once(tag) { if (v.tags.has(tag))
                return false; if (v.tags.size > 40)
                v.tags.clear(); v.tags.add(tag); return true; },
            emit: (kind, x, y, n) => emit(v, kind, x, y, n),
            shadow(x, y, r, k) { g.fillStyle = 'rgba(58,30,62,' + .2 * k + ')'; g.beginPath(); g.ellipse(x, y, r, r * .14, 0, 0, PI * 2); g.fill(); },
            // 발은 바닥에 붙이고 위로 갈수록 많이 움직이는 몸
            body({ foot, hip, x: ox = 0, y: oy = 0, dx = 0, dy = 0, ang = 0, sy = 1, breath, soft = [], who }) {
                const mine = who ? { y: 0, ang: 0, sq: 0, dx: 0 } : re, bend = flow(soft), angle = ang + mine.ang, C = cos(angle) - 1, S = sin(angle), SY = sy - mine.sq, puff = breath ? breath[2] * (.5 - .5 * cos(now * 2.1 + (who ? 1.3 : 0))) : 0, all = sit ? 0 : mine.y;
                const f = (x, y) => {
                    const w = 1 - smooth(hip, foot[1], y);
                    [x, y] = bend(x, y);
                    const qx = x - foot[0], qy = y - foot[1];
                    let X = x + (qx * C - qy * S + dx + mine.dx) * w, Y = y + (qx * S + qy * C + dy + (sit ? mine.y : 0)) * w;
                    if (puff)
                        Y -= puff * (1 - smooth(breath[1], breath[0], y));
                    return [X + ox, foot[1] + (Y - foot[1]) * SY + oy + all];
                };
                f.angle = angle;
                return f;
            },
            // 머리: 목에 붙어 돌고, 리본과 머리카락은 늦게 따라온다. 눈과 입은 표정 그림을 겹친다.
            head(i, B, angle, { part = 'head', pre = '', joy, shut, smile, brave } = {}) {
                const H = HEADS[i], mine = !pre, tilt = angle + B.angle + (mine && great ? .07 * sin(u * PI * 6) : mine && miss ? .05 * sin(u * 26) * (1 - u) : 0), [nx, ny] = B(...H.neck);
                const key = part + 'n', was = v.springs[key + 'was'] || [nx, ny, tilt], fall = limit(((nx - was[0]) * .012 + (ny - was[1]) * .008 - (tilt - was[2]) * 2.4) / Math.max(dt, .008), -1.4, 1.4) * .3;
                v.springs[key + 'was'] = [nx, ny, tilt];
                const bends = H.strands.map(([x0, y0, x1, y1, w, k], j) => [x0, y0, x1, y1, w, c.spring(key + j, k * (fall + (.055 + (a === 0 || a === 8 ? .05 : 0)) * sin(now * (1.5 + j * .35) + j * 1.4 + i) + (a === 0 ? c.wind * .1 : 0)), 48 - j * 6, 5)]);
                const turn = hinge(H.neck, tilt, [nx, ny]), hair = flow(bends);
                c.draw(part, (x, y) => turn(...hair(x, y)), 12);
                if (!RIG[a].parts[pre + 'blink'])
                    return;
                const eyes = mine && miss ? 'oops' : mine && great || joy ? 'happy' : 'blink', k = mine && (great || miss) ? fade : joy || shut ? 1 : blink;
                c.draw(pre + eyes, turn, 1, k);
                if ((smile || shut || (now * .37 + i * .3) % 1 < .34) && !(mine && (great || miss)) && !joy && !brave)
                    c.draw(pre + 'smile', turn);
            },
            canvas(k, white) {
                const q = v.cover ??= Object.assign(document.createElement('canvas'), { width: 220, height: 270 }), h = q.getContext('2d');
                if (!v.blob) {
                    v.blob = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
                    const b = v.blob.getContext('2d'), f = b.createRadialGradient(32, 32, 8, 32, 32, 32);
                    f.addColorStop(0, '#000');
                    f.addColorStop(.6, '#000c');
                    f.addColorStop(1, '#0000');
                    b.fillStyle = f;
                    b.fillRect(0, 0, 64, 64);
                }
                const quad = [[821, 166], [1164, 106], [1096, 582], [758, 543]];
                h.setTransform(.5, 0, 0, .5, -375, -40);
                h.globalCompositeOperation = 'source-over';
                h.clearRect(750, 80, 440, 540);
                h.fillStyle = '#fffaf1';
                h.beginPath();
                for (const [x, y] of quad)
                    h.lineTo(x, y);
                h.fill();
                h.globalCompositeOperation = 'destination-out';
                BLOBS.forEach(([x, y, r], i) => {
                    const e = smooth(i / 54, i / 54 + .07, k * 1.08);
                    if (!e)
                        return;
                    const L = 821 + (758 - 821) * y, R = 1164 + (1096 - 1164) * y, T = 166 - 60 * x, D = 543 + 39 * x, X = L + (R - L) * x, Y = T + (D - T) * y, q2 = r * 1.5 * (.4 + .6 * e);
                    h.globalAlpha = e;
                    h.drawImage(v.blob, X - q2, Y - q2, q2 * 2, q2 * 2);
                });
                h.globalAlpha = 1;
                g.drawImage(q, 750, 80, 440, 540);
                if (white) {
                    g.globalAlpha = white;
                    g.fillStyle = '#fffaf1';
                    g.beginPath();
                    for (const [x, y] of quad)
                        g.lineTo(x, y);
                    g.fill();
                    g.globalAlpha = 1;
                }
            },
            batter(q, on) {
                g.save();
                g.beginPath();
                g.ellipse(636, 712, 126, 25, 0, 0, PI * 2);
                g.clip();
                g.lineCap = 'round';
                for (let i = 0; i < 5; i++) {
                    g.strokeStyle = i % 2 ? 'rgba(255,253,226,.75)' : 'rgba(232,192,98,.5)';
                    g.lineWidth = 5 - i * .5;
                    g.beginPath();
                    g.ellipse(636 + 14 * cos(q) * on, 712 + 3 * sin(q) * on, 112 - i * 21, 21 - i * 3.8, 0, q * .55 + i * 1.1, q * .55 + i * 1.1 + 3.6);
                    g.stroke();
                }
                g.restore();
            }
        };
        v.beat += dt;
        POSE[a](c);
        c.flush();
        if (GLOW[a] && (v.next -= dt) < 0) {
            v.next = .5;
            let x = 80 + random() * 1040;
            if (Math.abs(x - HEADS[a].neck[0]) < 260) // 얼굴을 가리지 않는 자리
                x = x < HEADS[a].neck[0] ? 90 : 1080;
            emit(v, GLOW[a], x, a === 8 || a === 6 ? 40 + random() * 300 : 200 + random() * 650, 1);
        }
        drawBits(v, g, dt);
        front(g, a, now);
        g.setTransform(1, 0, 0, 1, 0, 0);
        if (v.canvas.style.opacity !== '1')
            v.canvas.style.opacity = '1';
    }

    function frame(ms) {
        const now = ms / 1000;
        if (skip = !skip && cost > 13) // 느린 기기에서는 두 번에 한 번만 그린다
            return requestAnimationFrame(frame);
        const dt = limit(now - last, .001, .05);
        last = now;
        for (let i = views.length; i--;)
            if (!views[i].canvas.isConnected)
                views.splice(i, 1);
        // 창이 열려 있으면 뒤쪽 장면은 쉬어 간다.
        const shown = dlg.open ? views.filter(v => dlg.contains(v.canvas)) : views;
        if (!shown.length || document.hidden)
            return running = false;
        const began = performance.now();
        for (const v of shown)
            paint(v, now, dt);
        cost += (performance.now() - began - cost) * .08;
        if (data.paused && shown.every(v => !pool[v.a].left))
            return running = false;
        requestAnimationFrame(frame);
    }
    function wake() { if (!running && views.length) {
        running = true;
        last = performance.now() / 1000;
        requestAnimationFrame(frame);
    } }
    dlg.addEventListener('close', wake);
    document.addEventListener?.('visibilitychange', wake);
    data.paused ??= !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    function cheer(v, mood) {
        v.mood = mood;
        v.moodAt = performance.now() / 1000;
        if (mood === 'great') {
            for (let i = 0; i < 16; i++)
                emit(v, 'burst', 600 + 260 * sin(i / 8 * PI), 400 - 240 * cos(i / 8 * PI), 1);
            for (let i = 0; i < 26; i++)
                emit(v, 'confetti', 60 + random() * 1080, -30 - random() * 260, 1);
            const own = { 1: 'twinkle', 2: 'heart', 3: 'note', 6: 'petal', 9: 'petal', 10: 'heart' }[s?.m]; // 성격이 묻어나는 반응
            for (let i = 0; own && i < 9; i++)
                emit(v, own, 200 + random() * 800, 500 + random() * 300, 1);
        }
        else {
            for (let i = 0; i < 9; i++)
                emit(v, 'smoke', 330 + i * 60, 1050 + 40 * random(), 1);
            const [x, y] = HEADS[v.a].neck;
            emit(v, 'sweat', x + 60, y - 230, 5);
        }
        wake();
    }
    return {
        views, paint,
        mount(box, a, mood) {
            if (!box?.querySelector)
                return null;
            if (!puppet)
                setup();
            const canvas = document.createElement('canvas'), now = performance.now() / 1000, room = (box.clientWidth || 420) * (window.devicePixelRatio || 1);
            canvas.width = canvas.height = Math.round(limit(room, 480, cap()));
            canvas.className = 'live';
            const v = { canvas, a, time: random() * 1.5, bits: [], springs: {}, phases: {}, tags: new Set(), beat: 0, next: 0, blink: now + 1 + random() * 2, tempo: temperTempo() };
            box.prepend(canvas);
            views.push(v);
            canvas.addEventListener('click', () => { if (!v.mood)
                cheer(v, 'great'); });
            art(a);
            if (mood)
                cheer(v, mood);
            wake();
            return v;
        },
        act(v, mood) { if (v)
            cheer(v, mood); }
    };
})();
const temperTempo = () => ({ 0: 1.14, 1: .9, 6: .82, 8: 1.06, 11: 1.14 }[s?.m] || 1); // 성격에 따라 몸놀림이 조금 다르다

// 창이나 메인 화면의 활동 장면. 그림이 준비되기 전에는 원래 그림이 보인다.
function liveStage(a, label, add = '') { return stage('acts', a, label, add).replace('class="stage"', 'class="stage" data-live="' + a + '"'); }
const animate = (root, mood) => live.mount(root.querySelector?.('[data-live]'), choice, mood);

// ── 한 달 수업 공연: 네 주 동안 활동하는 모습을 보여 주고 결과를 알려 준다.
let showing = null;
const WORDS = [['별을 놓쳤어요', '새 별 발견!'], ['붕대가 엉켰어요', '완벽한 붕대!'], ['꽈당!', '멋진 일격!'], ['휘청, 꽈당!', '환상의 회전!'], ['물감을 쏟았어요', '걸작 탄생!'], ['끼익—!', '앙코르!'], ['에취! 꽃가루', '향기로운 다발!'], ['밀가루 폭발!', '황금빛 빵!'], ['길을 잃었어요', '비밀 오솔길!']];

function autoMonth() {
    let x = random(), miss = s.stress >= 70 ? .55 : s.stress >= 40 ? .3 : .12;
    perform(0, twist(x < miss ? 0 : x > .88 ? 2 : 1));
}

function perform(points, result) {
    const weeks = shuffle(result === 2 ? [2, 2, 1, 2] : result ? [1, 2, 1, 1] : [0, 1, 0, 0]);
    showing = { points, result, weeks, at: 0 };
    puzzle = null;
    modal('<h2>' + s.month + '월의 ' + acts[choice] + '</h2>' + liveStage(choice, '1일', '<b class="shout"></b>') + '<div class="weeks">' + ['첫째 주', '둘째 주', '셋째 주', '넷째 주'].map(x => '<div>' + x + '<b>·</b></div>').join('') + '</div>' + btn('건너뛰기', 'finishShow()', 'mini'), '');
    showing.view = animate(dlg);
    showing.timer = setTimeout(week, 900);
    showing.clock = setInterval(() => { let d = dlg.querySelector('.tag'); if (showing && d) {
        showing.day = Math.min(30, (showing.day || 1) + 1);
        d.textContent = showing.day + '일';
        if (showing.view)
            showing.view.progress = showing.day / 30;
    } }, 210);
}

function week() {
    const w = showing;
    if (!w)
        return;
    if (w.at === 4)
        return finishShow();
    const g = w.weeks[w.at], cell = dlg.querySelectorAll('.weeks div')[w.at], shout = dlg.querySelector('.shout');
    cell.className = ['bad', 'good', 'great'][g];
    cell.querySelector('b').textContent = ['아이쿠', '잘했어요', '최고!'][g];
    if (g !== 1) {
        live.act(w.view, g ? 'great' : 'miss');
        shout.textContent = WORDS[choice][g ? 1 : 0];
        shout.className = 'shout ' + (g ? 'yes' : 'no');
        void shout.offsetWidth;
        shout.classList.add('on');
    }
    tune(choice, g);
    w.at++;
    w.timer = setTimeout(week, 1450);
}

function finishShow() {
    const w = showing;
    if (!w)
        return;
    clearTimeout(w.timer);
    clearInterval(w.clock);
    showing = null;
    const main = strong(choice), gain = harvest(w.points, w.result);
    modal('<h2>' + ['아쉬운 한 달', '알찬 한 달', '최고의 한 달!'][w.result] + '</h2>' + liveStage(choice, acts[choice]) + '<div class="fx">' + gain.map((v, i) => v ? '<span>' + stats[i] + ' +' + v + '</span>' : '').join('') + '</div><p>' + ['“' + voices[s.m][3] + '” <small>(' + (s.m === 9 ? '낙천적인 성격이라 성장은 그대로' : '성장 절반') + ')</small>', quotes[choice], '“' + voices[s.m][2] + '” <small>(' + stats[main] + ' +' + (s.m === 11 ? 7 : 3) + ' 보너스)</small>'][w.result] + '</p>' + btn('한 달 마치기', 'advance(' + w.points + ',' + w.result + ')', 'primary'), '');
    animate(dlg, ['miss', '', 'great'][w.result]);
    chime(w.result ? w.result + 1 : 0);
}

// 활동마다 다른 짧은 소리
function tune(a, g) {
    const scale = g ? [[784, 988, 1175, 1568], [523, 659, 784], [180, 1400, 900], [659, 784, 988, 784], [587, 740, 880], [659, 784, 880, 1047, 880], [523, 698, 880], [330, 392, 330, 523], [392, 494, 587, 494]][a] : [330, 262, 196];
    try {
        sound ??= new AudioContext();
        scale.forEach((f, i) => {
            const o = sound.createOscillator(), v = sound.createGain(), at = sound.currentTime + i * .13;
            o.type = a === 5 ? 'sawtooth' : a === 2 ? 'square' : 'triangle';
            o.frequency.value = f;
            v.gain.setValueAtTime(.0001, at);
            v.gain.linearRampToValueAtTime(a === 5 || a === 2 ? .02 : .05, at + .02);
            v.gain.exponentialRampToValueAtTime(.0001, at + .3);
            o.connect(v);
            v.connect(sound.destination);
            o.start(at);
            o.stop(at + .32);
        });
    }
    catch { }
}
