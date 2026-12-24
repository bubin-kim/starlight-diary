// 아이콘과 제목 표시
const $ = s => document.querySelector(s);
const shapes = [
    '<path fill="#ffce62" d="M6 15l12 9L26 9l9 15 12-9-5 24H10Z"/><path fill="#ff9e50" d="M10 35h32v6H10z"/><path fill="#ef7786" d="M26 22l5 6-5 5-5-5Z"/><g fill="#ffed99"><circle cx="6" cy="14" r="3"/><circle cx="46" cy="14" r="3"/><circle cx="26" cy="8" r="3"/></g>',
    '<path fill="#8ab9ec" d="M3 12h46v32H3z"/><path fill="#fff2cc" d="M26 14Q18 6 6 9v30q12-3 20 4 8-7 20-4V9q-12-3-20 5v29"/><path d="M12 18l8 2m-8 5 8 2m-8 5 8 2"/><path fill="#ed7886" d="M32 10v19l4-4 4 3V8Z"/>',
    '<path fill="#ffd691" d="M46 20C39-3 4 5 4 29c0 14 19 22 24 13 3-6-6-9 5-11 10-1 16 0 13-11Z"/><circle fill="#ed7676" cx="14" cy="31" r="4"/><circle fill="#8bcede" cx="17" cy="19" r="4"/><circle fill="#ac8cdb" cx="29" cy="15" r="4"/><path fill="#ba7751" d="M26 34L46 5q5-3 3 3L31 37Z"/><path fill="#ec8c9e" d="M31 35q0 10-14 10 3-12 9-13Z"/>',
    '<g transform="rotate(35 26 26)"><path fill="#bcdbe9" d="M21 35V11l5-8 5 8v24Z"/><path fill="#d99156" d="M23 34h6v15h-6Z"/><path fill="#ffcf69" d="M12 30h28v6H12z"/><circle fill="#e9697b" cx="26" cy="33" r="4"/></g><path fill="#ffc056" d="M11 6l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z"/>',
    '<path fill="#ffcd54" d="M26 2l6 9 11-2-1 11 8 6-8 6 1 11-11-2-6 9-6-9-11 2 1-11-8-6 8-6L9 9l11 2Z"/><circle fill="#ffeb8f" cx="26" cy="26" r="15"/><path d="M20 23v2m12-2v2m-9 5q3 4 6 0"/>',
    '<path fill="#9fcbe3" d="M9 8q-1 20 21 23 8 1 14-4C39 51 3 48 4 23Q4 13 9 8Z"/><path fill="#ffdb7c" d="M30 4l4 8 9 1-7 6 2 8-8-4-8 4 2-8-7-6 9-1Z"/>',
    '<path fill="#f6909d" d="M26 45C-18 19 15-5 26 15 37-5 70 19 26 45Z"/><path stroke="white" stroke-width="4" d="M12 22q-1-5 4-6"/>'
];

function icon(i) { return '<svg aria-hidden="true" viewBox="0 0 52 52" stroke="#925636" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none">' + shapes[i] + '</svg>'; }
$('h1').innerHTML = icon(0) + '별빛 <span>육아일기</span>';
