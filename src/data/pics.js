// Hand-drawn vector illustrations of each consonant's name word (ก ไก่ = chicken).
// Each entry: [backdrop colour, inner SVG drawn on a 120×120 canvas]. Gradient ids are prefixed per letter.
const P_SH = '<ellipse cx="60" cy="103" rx="32" ry="4.5" fill="#3b2410" opacity=".13"/>';
const LETTER_SVG = {
  'ก': ['#fde9d2', '<defs><radialGradient id="kgB" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#efd6b4"/></radialGradient></defs>' + P_SH +
    '<path d="M38 70C22 62 16 44 24 32C29 45 36 52 45 56Z" fill="#2f7d6d"/><path d="M41 66C27 54 28 37 36 28C38 41 44 49 51 54Z" fill="#c4542c"/><path d="M45 62C37 50 40 36 47 31C47 43 51 50 57 54Z" fill="#e3a33b"/>' +
    '<g stroke="#e8902c" stroke-width="3.6" stroke-linecap="round" fill="none"><path d="M54 88v13M68 88v13M48 101h11M63 101h11"/></g>' +
    '<path d="M36 68C36 54 46 48 58 50C64 50 69 46 71 40L88 44C91 56 89 64 85 72C80 86 70 92 58 92C44 92 36 82 36 68Z" fill="url(#kgB)"/><circle cx="80" cy="40" r="13" fill="url(#kgB)"/>' +
    '<path d="M70 31C69 24 74 22 76 27C76 20 82 19 83 25C85 19 91 21 89 29C86 30 74 31 70 31Z" fill="#e2392f"/><path d="M92 37L102 41.5L92 45Z" fill="#f2a321"/><path d="M90 46C93 52 87 56 85 49Z" fill="#e2392f"/>' +
    '<circle cx="84" cy="38" r="2.7" fill="#2b1d14"/><circle cx="85" cy="37" r="1" fill="#fff"/>' +
    '<path d="M45 66C51 57 66 57 73 65C71 78 58 83 47 76C52 74 54 72 54 70C51 70 47 70 45 66Z" fill="#e6cba5"/><path d="M54 72C58 75 64 75 69 70M52 67C57 69 63 69 67 66" stroke="#cfa978" stroke-width="1.6" fill="none" stroke-linecap="round"/>'],
  'ข': ['#fff1c9', '<defs><radialGradient id="khE" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fffaf0"/><stop offset=".65" stop-color="#f5dfbd"/><stop offset="1" stop-color="#dfbb8a"/></radialGradient><linearGradient id="khN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bd874e"/><stop offset="1" stop-color="#7a4d26"/></linearGradient></defs>' + P_SH +
    '<path d="M22 74C30 64 90 64 98 74Z" fill="#5e3a1c"/>' +
    '<path d="M60 18C78 18 89 45 89 63C89 81 77 91 60 91C43 91 31 81 31 63C31 45 42 18 60 18Z" fill="url(#khE)"/><ellipse cx="49" cy="40" rx="5.5" ry="11" fill="#fff" opacity=".75" transform="rotate(22 49 40)"/>' +
    '<path d="M18 73C20 99 100 99 102 73C88 85 32 85 18 73Z" fill="url(#khN)"/>' +
    '<g stroke="#e3b27b" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".85"><path d="M28 82C44 89 66 89 84 83M36 91C52 95 70 95 86 89M24 76l12 7M96 76l-13 7M56 87l9 6M44 85l-8 7"/></g>'],
  'ง': ['#dff3d4', '<defs><linearGradient id="ngS" x1="0" y1="30" x2="0" y2="100" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7ccd4f"/><stop offset="1" stop-color="#3f9a32"/></linearGradient></defs>' + P_SH +
    '<path d="M30 92C16 92 14 75 33 75H78C97 75 97 57 78 57H52C36 57 36 39 52 39H66" stroke="url(#ngS)" stroke-width="14" fill="none" stroke-linecap="round"/>' +
    '<path d="M30 92C22 92 16 90 12 86" stroke="url(#ngS)" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<path d="M30 92C16 92 14 75 33 75H78C97 75 97 57 78 57H52C36 57 36 39 52 39H62" stroke="#2c6d24" stroke-width="3" stroke-dasharray="1.5 9" fill="none" stroke-linecap="round"/>' +
    '<path d="M101 40l7-3M101 40l7 3" stroke="#e2392f" stroke-width="2" stroke-linecap="round"/><path d="M94 40h8" stroke="#e2392f" stroke-width="2" stroke-linecap="round"/>' +
    '<ellipse cx="82" cy="38" rx="15" ry="10.5" fill="#6cc244"/><ellipse cx="84" cy="42" rx="10" ry="4" fill="#b9e58f"/>' +
    '<circle cx="86" cy="33" r="3.6" fill="#fff"/><circle cx="87" cy="33" r="2.2" fill="#1f2a14"/><circle cx="87.7" cy="32.2" r=".7" fill="#fff"/><circle cx="95" cy="37" r=".9" fill="#2c6d24"/>'],
  'ช': ['#dcecf7', '<defs><linearGradient id="chG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3acb8"/><stop offset="1" stop-color="#77818e"/></linearGradient></defs>' + P_SH +
    '<rect x="76" y="78" width="11" height="23" rx="5" fill="#68717d"/><rect x="48" y="80" width="11" height="21" rx="5" fill="#68717d"/>' +
    '<path d="M95 64C102 70 101 78 98 82" stroke="#77818e" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="69" cy="67" rx="28" ry="22" fill="url(#chG)"/>' +
    '<rect x="61" y="80" width="12" height="22" rx="5" fill="#8b95a2"/><rect x="85" y="77" width="11" height="24" rx="5" fill="#8b95a2"/>' +
    '<g fill="#eef1f4"><path d="M62 100h4v2h-4zM67 100h4v2h-4zM86 99h4v2h-4zM91 99h4v2h-4z"/></g>' +
    '<circle cx="40" cy="53" r="19" fill="url(#chG)"/>' +
    '<path d="M25 58C18 69 20 84 27 93C30 96 35 94 33 90C28 82 30 72 37 65Z" fill="#949eab"/>' +
    '<path d="M47 38C64 32 74 49 70 62C66 73 52 73 47 66C44 57 44 47 47 38Z" fill="#8a94a1"/><path d="M51 44C62 41 67 52 64 61C61 67 54 67 51 63C50 57 50 50 51 44Z" fill="#e7b3bd"/>' +
    '<path d="M33 64C31 71 26 74 21 73C25 71 28 67 29 62Z" fill="#fffaf0"/>' +
    '<circle cx="33" cy="49" r="2.6" fill="#2b2b33"/><circle cx="34" cy="48" r=".9" fill="#fff"/><ellipse cx="38" cy="58" rx="4" ry="2.5" fill="#e7a3b0" opacity=".7"/>'],
  'ต': ['#e2f3d6', '<defs><radialGradient id="toS" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#7fcf62"/><stop offset="1" stop-color="#3e8f3a"/></radialGradient></defs>' + P_SH +
    '<ellipse cx="34" cy="92" rx="9" ry="6" fill="#64ad57"/><ellipse cx="78" cy="92" rx="9" ry="6" fill="#64ad57"/><path d="M18 80L9 86L20 85Z" fill="#64ad57"/>' +
    '<path d="M88 78C92 70 94 66 99 63L102 77Z" fill="#7bc46b"/><ellipse cx="100" cy="63" rx="11" ry="9" fill="#7bc46b"/><circle cx="104" cy="60" r="2.4" fill="#1f2a14"/><circle cx="104.7" cy="59.3" r=".8" fill="#fff"/><path d="M101 67C104 69 107 68 109 66" stroke="#2f6e2f" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M16 80C16 50 34 36 54 36C76 36 92 52 92 80Z" fill="url(#toS)"/>' +
    '<g fill="#5aae4b" stroke="#2f6e2f" stroke-width="1.6" stroke-linejoin="round"><path d="M46 48h16l6 12-6 12H46l-6-12z"/><path d="M28 62l6-10h6l6 8-6 12h-9z" /><path d="M68 60l6-12h4c6 4 9 10 10 18l-5 6h-9z"/></g>' +
    '<path d="M12 80h84a4.5 4.5 0 0 1 0 9H12a4.5 4.5 0 0 1 0-9z" fill="#dcb96b"/>'],
  'ป': ['#d9eefb', '<defs><linearGradient id="plF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9fe0"/><stop offset="1" stop-color="#1f6fb8"/></linearGradient></defs>' + P_SH +
    '<path d="M84 58L104 40C99 53 99 65 104 78Z" fill="#1f6fb8"/><path d="M46 41C52 28 66 28 72 43Z" fill="#2a86cc"/><path d="M52 76C56 86 66 86 68 74Z" fill="#2a86cc"/>' +
    '<path d="M20 60C32 37 70 35 88 58C70 83 32 83 20 60Z" fill="url(#plF)"/><path d="M24 63C40 75 66 77 84 62C66 71 40 71 24 63Z" fill="#c4e8fc"/>' +
    '<g stroke="#7cc4f2" stroke-width="1.5" fill="none" opacity=".8"><path d="M52 48c4 3 4 8 0 11M62 47c4 3 4 9 0 12M72 51c3 3 3 7 0 10M57 58c4 3 4 8 0 11M67 59c3 3 3 7 0 9"/></g>' +
    '<path d="M41 47C35 55 35 64 41 72" stroke="#17599a" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="31" cy="55" r="5.2" fill="#fff"/><circle cx="30" cy="55.5" r="3" fill="#13263b"/><circle cx="29" cy="54.3" r="1" fill="#fff"/><path d="M21 62c2 1 4 1 6 0" stroke="#13263b" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
    '<g fill="none" stroke="#7cc4f2" stroke-width="1.8"><circle cx="14" cy="44" r="3.5"/><circle cx="19" cy="33" r="2.4"/><circle cx="13" cy="25" r="1.6"/></g>'],
  'ส': ['#ffe8cc', '<defs><radialGradient id="soF" cx=".5" cy=".38" r=".72"><stop offset="0" stop-color="#ffb24f"/><stop offset="1" stop-color="#e8731a"/></radialGradient></defs>' + P_SH +
    '<circle cx="33" cy="33" r="12" fill="#e8731a"/><circle cx="33" cy="33" r="6.5" fill="#ffe1c4"/><circle cx="87" cy="33" r="12" fill="#e8731a"/><circle cx="87" cy="33" r="6.5" fill="#ffe1c4"/>' +
    '<ellipse cx="60" cy="62" rx="35" ry="32" fill="url(#soF)"/>' +
    '<g fill="#2a1a10"><path d="M56 31h8l-4 11z"/><path d="M45 34l5-1-2 9z"/><path d="M75 34l-5-1 2 9z"/><path d="M25 54h14l-14 5z"/><path d="M25 66h11l-11 5z"/><path d="M95 54H81l14 5z"/><path d="M95 66H84l11 5z"/></g>' +
    '<ellipse cx="51" cy="75" rx="11.5" ry="9" fill="#fff6ea"/><ellipse cx="69" cy="75" rx="11.5" ry="9" fill="#fff6ea"/><ellipse cx="60" cy="84" rx="9" ry="6" fill="#fff6ea"/>' +
    '<ellipse cx="46" cy="56" rx="5.5" ry="6" fill="#fff"/><ellipse cx="74" cy="56" rx="5.5" ry="6" fill="#fff"/><circle cx="47" cy="57" r="3.3" fill="#2a1a10"/><circle cx="73" cy="57" r="3.3" fill="#2a1a10"/><circle cx="48" cy="55.8" r="1.1" fill="#fff"/><circle cx="74" cy="55.8" r="1.1" fill="#fff"/>' +
    '<path d="M53 66h14l-7 7z" fill="#d94f5c"/><path d="M60 73v4M60 77c-3 3-7 3-9 0M60 77c3 3 7 3 9 0" stroke="#2a1a10" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '<g fill="#b98a68"><circle cx="47" cy="75" r="1"/><circle cx="51" cy="78" r="1"/><circle cx="46" cy="80" r="1"/><circle cx="73" cy="75" r="1"/><circle cx="69" cy="78" r="1"/><circle cx="74" cy="80" r="1"/></g>'],
  'ฮ': ['#efe3f6', '<defs><linearGradient id="hoB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a43"/><stop offset="1" stop-color="#7a4c25"/></linearGradient></defs>' +
    '<path d="M12 97C40 92 80 92 108 97" stroke="#6e4322" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M96 94C102 86 110 86 112 88C108 94 102 96 96 94Z" fill="#5fae55"/>' +
    '<path d="M60 22C82 22 91 42 91 62C91 84 78 95 60 95C42 95 29 84 29 62C29 42 38 22 60 22Z" fill="url(#hoB)"/><path d="M37 33L33 15L50 26Z" fill="#8a5730"/><path d="M83 33L87 15L70 26Z" fill="#8a5730"/>' +
    '<ellipse cx="60" cy="74" rx="18" ry="19" fill="#ecd3a8"/><g stroke="#b98a5a" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M52 66l2 3 2-3M62 66l2 3 2-3M47 75l2 3 2-3M57 75l2 3 2-3M67 75l2 3 2-3M52 84l2 3 2-3M62 84l2 3 2-3"/></g>' +
    '<path d="M30 56C21 70 25 87 39 93C36 80 36 66 30 56Z" fill="#65391b"/><path d="M90 56C99 70 95 87 81 93C84 80 84 66 90 56Z" fill="#65391b"/>' +
    '<circle cx="47" cy="46" r="13" fill="#f4e5c6"/><circle cx="73" cy="46" r="13" fill="#f4e5c6"/><circle cx="47" cy="46" r="8" fill="#ffb81c"/><circle cx="73" cy="46" r="8" fill="#ffb81c"/>' +
    '<circle cx="47" cy="46" r="4.6" fill="#21150c"/><circle cx="73" cy="46" r="4.6" fill="#21150c"/><circle cx="48.6" cy="44.4" r="1.5" fill="#fff"/><circle cx="74.6" cy="44.4" r="1.5" fill="#fff"/>' +
    '<path d="M55.5 55h9L60 64z" fill="#f0a020"/><g fill="#f0a020"><path d="M49 92h3v5h-3zM54 92h3v5h-3zM63 92h3v5h-3zM68 92h3v5h-3z"/></g>'],
};
Object.assign(LETTER_SVG, {
  'ฃ': ['#dff3ea', '<defs><linearGradient id="fcB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f9d78"/><stop offset=".45" stop-color="#66c9a0"/><stop offset="1" stop-color="#2b7d5d"/></linearGradient></defs>' + P_SH +
    '<rect x="52" y="12" width="16" height="10" rx="2.5" fill="#c89a62"/><path d="M53 21h14v13c0 6 17 12 17 26v32a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V60c0-14 17-20 17-26z" fill="url(#fcB)"/>' +
    '<rect x="40" y="62" width="40" height="23" rx="3" fill="#fff6e0"/><path d="M48 70h24M51 77h18" stroke="#2e8a66" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M44 56c1-7 6-11 11-15" stroke="#fff" stroke-width="3.5" opacity=".55" fill="none" stroke-linecap="round"/><rect x="41" y="88" width="4" height="7" rx="2" fill="#fff" opacity=".45"/>'],
  'ฆ': ['#fff0cf', '<defs><linearGradient id="kbB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d99a1e"/><stop offset=".4" stop-color="#ffd65c"/><stop offset="1" stop-color="#c3860f"/></linearGradient></defs>' +
    '<rect x="20" y="16" width="80" height="9" rx="4.5" fill="#8a5a2b"/><path d="M60 25v10" stroke="#6b4420" stroke-width="4"/>' +
    '<ellipse cx="60" cy="36" rx="8" ry="4.5" fill="#c3860f"/><path d="M60 36c-15 0-21 12-21 26v16c0 4-6 6-8 10h58c-2-4-8-6-8-10V62c0-14-6-26-21-26z" fill="url(#kbB)"/>' +
    '<path d="M40 64h40M39 72h42" stroke="#c3860f" stroke-width="2.4"/><rect x="29" y="86" width="62" height="7" rx="3.5" fill="#b8790c"/><circle cx="60" cy="99" r="5.5" fill="#94620c"/>' +
    '<path d="M48 46c-3 6-4 12-4 19" stroke="#fff" stroke-width="3.2" opacity=".55" fill="none" stroke-linecap="round"/>'],
  'จ': ['#e0ecf8', P_SH.replace('103', '98') +
    '<ellipse cx="60" cy="66" rx="45" ry="30" fill="#c9d7e6"/><ellipse cx="60" cy="62" rx="45" ry="30" fill="#fff"/>' +
    '<ellipse cx="60" cy="62" rx="40.5" ry="26.5" fill="none" stroke="#2f6fb5" stroke-width="3" stroke-dasharray="2.5 6" stroke-linecap="round"/><ellipse cx="60" cy="62" rx="34" ry="21.5" fill="none" stroke="#2f6fb5" stroke-width="2.2"/>' +
    '<ellipse cx="60" cy="63" rx="28" ry="16.5" fill="#f1f6fc"/>' +
    '<g fill="#2f6fb5"><ellipse cx="60" cy="55" rx="4" ry="6"/><ellipse cx="60" cy="71" rx="4" ry="6"/><ellipse cx="49" cy="63" rx="7" ry="3.6"/><ellipse cx="71" cy="63" rx="7" ry="3.6"/></g><circle cx="60" cy="63" r="3.6" fill="#f3c955"/>'],
  'ฉ': ['#fff0d6', '<defs><radialGradient id="cgC" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#ffe089"/><stop offset="1" stop-color="#c8891d"/></radialGradient></defs>' + P_SH +
    '<path d="M38 46C40 16 82 18 84 56" stroke="#d1343a" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M15 72c0-15 10-26 23-26s23 11 23 26z" fill="url(#cgC)"/><ellipse cx="38" cy="72" rx="26" ry="6.5" fill="#b8790c"/><ellipse cx="38" cy="71" rx="26" ry="4.5" fill="#e7b443"/><circle cx="38" cy="46" r="4.2" fill="#a86d10"/>' +
    '<path d="M61 84c0-15 10-26 23-26s23 11 23 26z" fill="url(#cgC)"/><ellipse cx="84" cy="84" rx="26" ry="6.5" fill="#b8790c"/><ellipse cx="84" cy="83" rx="26" ry="4.5" fill="#e7b443"/><circle cx="84" cy="58" r="4.2" fill="#a86d10"/>' +
    '<path d="M27 64c1-6 4-10 8-13M73 76c1-6 4-10 8-13" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>'],
  'ซ': ['#e6ebf1', '<defs><linearGradient id="soC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5dce4"/><stop offset=".5" stop-color="#8e99a8"/><stop offset="1" stop-color="#5d6876"/></linearGradient></defs>' +
    '<g fill="none" stroke-linecap="round"><ellipse cx="28" cy="88" rx="15" ry="8.5" transform="rotate(-38 28 88)" stroke="url(#soC)" stroke-width="7"/><ellipse cx="44" cy="74" rx="15" ry="3.8" transform="rotate(-38 44 74)" stroke="#6d7887" stroke-width="7"/>' +
    '<ellipse cx="60" cy="60" rx="15" ry="8.5" transform="rotate(-38 60 60)" stroke="url(#soC)" stroke-width="7"/><ellipse cx="76" cy="46" rx="15" ry="3.8" transform="rotate(-38 76 46)" stroke="#6d7887" stroke-width="7"/>' +
    '<ellipse cx="92" cy="32" rx="15" ry="8.5" transform="rotate(-38 92 32)" stroke="url(#soC)" stroke-width="7"/>' +
    '<g stroke="#fff" stroke-width="1.8" opacity=".7"><path d="M21 84c2-4 6-7 10-8M53 56c2-4 6-7 10-8M85 28c2-4 6-7 10-8"/></g></g>'],
  'ฌ': ['#e2f3d6', '<defs><radialGradient id="chT" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#8fdc6a"/><stop offset="1" stop-color="#3d9437"/></radialGradient></defs>' + P_SH +
    '<path d="M53 101c3-14 3-28 1-42h12c-2 14-2 28 1 42z" fill="#8a5a2b"/><path d="M58 70l-12-10M62 66l12-10" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>' +
    '<g fill="url(#chT)"><circle cx="40" cy="54" r="20"/><circle cx="80" cy="54" r="20"/><circle cx="60" cy="38" r="24"/><circle cx="60" cy="62" r="18"/></g>' +
    '<g fill="#b4ec8e" opacity=".7"><circle cx="52" cy="28" r="6"/><circle cx="34" cy="46" r="4.5"/><circle cx="76" cy="44" r="5"/></g><g fill="#e2392f"><circle cx="44" cy="64" r="3"/><circle cx="72" cy="38" r="3"/><circle cx="84" cy="62" r="3"/><circle cx="58" cy="50" r="3"/></g>'],
  'ฏ': ['#f3e6d6', '<defs><linearGradient id="pkM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9eef3"/><stop offset="1" stop-color="#8e99a8"/></linearGradient></defs>' +
    '<g transform="rotate(38 60 60)"><rect x="56.5" y="38" width="7" height="72" rx="3.5" fill="#9a6533"/><g fill="#e0b13c"><rect x="55" y="62" width="10" height="3.5" rx="1.5"/><rect x="55" y="84" width="10" height="3.5" rx="1.5"/></g>' +
    '<path d="M54 38L60 6L66 38Z" fill="url(#pkM)"/><path d="M62 40c13-1 19 9 14 20c-2-6-7-11-14-12z" fill="url(#pkM)"/><rect x="53" y="35" width="14" height="7" rx="2" fill="#e0b13c"/>' +
    '<path d="M54 42c-6 4-8 12-6 18M56 42c-3 5-3 12-1 17" stroke="#d1343a" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>'],
  'ฐ': ['#f6ead2', '<defs><linearGradient id="taG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a1e"/><stop offset=".5" stop-color="#f6cf62"/><stop offset="1" stop-color="#b8790c"/></linearGradient></defs>' + P_SH +
    '<rect x="22" y="84" width="76" height="14" rx="2.5" fill="url(#taG)"/><rect x="30" y="72" width="60" height="12" rx="2" fill="url(#taG)"/>' +
    '<path d="M36 72c0-7 4-9 6-9s6 2 6 9M48 72c0-7 4-9 6-9s6 2 6 9M60 72c0-7 4-9 6-9s6 2 6 9M72 72c0-7 4-9 6-9s6 2 6 9" fill="#e7b443" stroke="#b8790c" stroke-width="1.4"/>' +
    '<path d="M44 63h32l-5-13H49z" fill="#d99a1e"/><rect x="34" y="40" width="52" height="10" rx="2" fill="url(#taG)"/><path d="M38 40c6-6 38-6 44 0z" fill="#f6cf62"/>' +
    '<g fill="#d1343a"><circle cx="60" cy="45" r="2.6"/><circle cx="46" cy="45" r="2"/><circle cx="74" cy="45" r="2"/><circle cx="60" cy="91" r="3"/><circle cx="40" cy="91" r="2.2"/><circle cx="80" cy="91" r="2.2"/></g>'],
  'ถ': ['#f6ead6', '<defs><radialGradient id="tgB" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ecc17e"/><stop offset="1" stop-color="#b37c3f"/></radialGradient></defs>' + P_SH +
    '<path d="M42 46c-16 16-18 50-2 54h40c16-4 14-38-2-54z" fill="url(#tgB)"/><path d="M46 48c4-4 24-4 28 0l-3-10c-6-3-16-3-22 0z" fill="#c99556"/>' +
    '<path d="M46 38c-3-10 4-15 8-10 2-8 10-8 12 0 4-5 11 0 8 10z" fill="#ddb06c"/>' +
    '<path d="M43 46c10 3 24 3 34 0" stroke="#d1343a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 48c-8 2-12 8-10 12c4-2 8-6 10-12zM60 48c8 2 12 8 10 12c-4-2-8-6-10-12z" fill="#d1343a"/>' +
    '<rect x="66" y="70" width="12" height="12" rx="2" fill="#a26c34" transform="rotate(8 72 76)"/><path d="M40 70c4 10 4 18 2 24" stroke="#fff" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/>'],
  'ธ': ['#e3ecf8', P_SH.replace('cx="60"', 'cx="40"').replace('rx="32"', 'rx="18"') +
    '<rect x="26" y="14" width="5" height="88" rx="2.5" fill="#8a5a2b"/><circle cx="28.5" cy="13" r="4.5" fill="#e0b13c"/>' +
    '<path d="M31 20C50 12 70 28 96 20V28C70 36 50 20 31 28Z" fill="#d6283a"/><path d="M31 28C50 20 70 36 96 28V36C70 44 50 28 31 36Z" fill="#fff"/><path d="M31 36C50 28 70 44 96 36V52C70 60 50 44 31 52Z" fill="#26346f"/><path d="M31 52C50 44 70 60 96 52V60C70 68 50 52 31 60Z" fill="#fff"/><path d="M31 60C50 52 70 68 96 60V68C70 76 50 60 31 68Z" fill="#d6283a"/>' +
    '<path d="M31 20C50 12 70 28 96 20V68C70 76 50 60 31 68Z" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="1"/>'],
  'บ': ['#e2f3d6', '<defs><linearGradient id="bmL" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#3f9a32"/><stop offset="1" stop-color="#8fdc6a"/></linearGradient></defs>' + P_SH +
    '<path d="M26 90C22 56 50 22 98 20C100 64 72 94 26 90Z" fill="url(#bmL)"/><path d="M26 90C46 70 70 44 96 22" stroke="#2f7d2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<g stroke="#2f7d2a" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"><path d="M40 76c-2-8 0-16 4-22M52 64c-2-9 0-17 5-24M64 52c-1-8 2-15 7-20M44 72c8 2 16 2 22-2M56 60c8 2 16 1 22-4M68 48c7 1 13-1 18-5"/></g>' +
    '<path d="M26 90L15 101" stroke="#2f7d2a" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="78" cy="58" rx="4" ry="5" fill="#dff6ff" opacity=".85"/><circle cx="77" cy="56.5" r="1.2" fill="#fff"/>'],
  'ฝ': ['#fbe2dc', '<defs><linearGradient id="faP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f8a82"/><stop offset=".45" stop-color="#3fbdb2"/><stop offset="1" stop-color="#16706a"/></linearGradient></defs>' + P_SH +
    '<rect x="17" y="66" width="12" height="7" rx="3.5" fill="#16706a"/><rect x="91" y="66" width="12" height="7" rx="3.5" fill="#16706a"/><path d="M26 62h68v24a12 12 0 0 1-12 12H38a12 12 0 0 1-12-12z" fill="url(#faP)"/><ellipse cx="60" cy="62" rx="34" ry="5" fill="#0f5753"/>' +
    '<g transform="rotate(-12 60 48)"><path d="M24 52c4-15 68-15 72 0z" fill="#e85a4f"/><rect x="22" y="50" width="76" height="5.5" rx="2.75" fill="#c94338"/><rect x="54" y="32" width="12" height="6" rx="3" fill="#c94338"/><path d="M36 46c4-5 12-7 18-7" stroke="#fff" stroke-width="2.6" opacity=".5" fill="none" stroke-linecap="round"/></g>' +
    '<g stroke="#b9c3cc" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"><path d="M86 40c-4-4 4-8 0-12M94 44c-4-4 4-8 0-12"/></g>'],
  'พ': ['#fde6dc', '<defs><linearGradient id="phG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a1e"/><stop offset=".5" stop-color="#f6cf62"/><stop offset="1" stop-color="#b8790c"/></linearGradient></defs>' + P_SH +
    '<path d="M38 96c2-9 10-13 22-13s20 4 22 13z" fill="url(#phG)"/><rect x="35" y="94" width="50" height="5" rx="2.5" fill="#b8790c"/><path d="M52 64h16l-3 20h-10z" fill="url(#phG)"/>' +
    '<path d="M22 54c4 10 18 14 38 14s34-4 38-14z" fill="url(#phG)"/><ellipse cx="60" cy="54" rx="38" ry="7" fill="#f6cf62"/>' +
    '<g fill="#d1343a"><circle cx="40" cy="61" r="1.8"/><circle cx="50" cy="63" r="1.8"/><circle cx="60" cy="64" r="1.8"/><circle cx="70" cy="63" r="1.8"/><circle cx="80" cy="61" r="1.8"/></g>' +
    '<path d="M30 52c6-8 16-8 20-2M90 52c-6-8-16-8-20-2" fill="#4fa64a"/><g fill="#f59a23"><circle cx="44" cy="45" r="8"/><circle cx="76" cy="45" r="8"/><circle cx="60" cy="40" r="9.5"/></g>' +
    '<g fill="#d9701a"><circle cx="42" cy="44" r="1.6"/><circle cx="47" cy="47" r="1.6"/><circle cx="74" cy="44" r="1.6"/><circle cx="79" cy="47" r="1.6"/><circle cx="57" cy="38" r="1.8"/><circle cx="63" cy="42" r="1.8"/><circle cx="60" cy="35" r="1.6"/></g>' +
    '<path d="M60 31c-4-8-1-14 0-16 1 2 4 8 0 16z" fill="#f27da0"/>'],
  'ฟ': ['#e0eef8', '<defs><linearGradient id="fnT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4dee9"/></linearGradient></defs>' + P_SH +
    '<path d="M36 30c9-7 17-3 24-1 7-2 15-6 24 1 11 9 8 28 4 38-3 8-4 21-8 29-3 6-8 4-9-2l-3-15c-1-6-15-6-16 0l-3 15c-1 6-6 8-9 2-4-8-5-21-8-29-4-10-7-29 4-38z" fill="url(#fnT)" stroke="#c3d0de" stroke-width="1.5"/>' +
    '<circle cx="50" cy="52" r="3.4" fill="#26344a"/><circle cx="70" cy="52" r="3.4" fill="#26344a"/><circle cx="51" cy="51" r="1.1" fill="#fff"/><circle cx="71" cy="51" r="1.1" fill="#fff"/>' +
    '<path d="M54 60c3 4 9 4 12 0" stroke="#26344a" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="59" rx="4" ry="2.4" fill="#f5a3b3" opacity=".7"/><ellipse cx="76" cy="59" rx="4" ry="2.4" fill="#f5a3b3" opacity=".7"/>' +
    '<path d="M42 36c3-3 7-4 10-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 26l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffd34d"/>'],
  'ภ': ['#dceefa', '<defs><clipPath id="spC"><circle cx="60" cy="60" r="58"/></clipPath><linearGradient id="spH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b06a35"/><stop offset="1" stop-color="#6d3a18"/></linearGradient></defs><g clip-path="url(#spC)">' +
    '<path d="M51 20v56M80 32v44" stroke="#6d3a18" stroke-width="3"/><path d="M36 22h28l-2 48H32z" fill="#d9483b"/><path d="M70 34h22l-2 36H67z" fill="#e86a3d"/>' +
    '<g stroke="#8f2a22" stroke-width="1.8"><path d="M35 32h28M34 42h29M33 52h30M33 62h30M69 44h22M68 54h23M68 62h23"/></g>' +
    '<path d="M14 72h88l6-12c2 6 0 14-4 18-6 12-16 18-28 18H40c-12 0-22-8-26-24z" fill="url(#spH)"/><path d="M14 72l-4-8 10 8z" fill="#6d3a18"/><path d="M18 80h84" stroke="#e0b13c" stroke-width="2"/><circle cx="26" cy="76" r="2.5" fill="#fff"/>' +
    '<path d="M0 92c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0 14 6 22 0 14 6 22 0v30H0z" fill="#4aa8de"/><path d="M0 100c8-5 14 5 22 0s14 5 22 0 14 5 22 0 14 5 22 0 14 5 22 0v22H0z" fill="#2f86c4"/></g>'],
  'ร': ['#dff0fb', '<defs><clipPath id="rhC"><circle cx="60" cy="60" r="58"/></clipPath><linearGradient id="rhB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88445"/><stop offset="1" stop-color="#7d4520"/></linearGradient></defs><g clip-path="url(#rhC)">' +
    '<path d="M40 30L58 88" stroke="#a26c34" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="94" rx="5" ry="10" fill="#a26c34" transform="rotate(-17 60 94)"/>' +
    '<path d="M10 62c12 10 24 16 50 16s40-6 48-16c-8 4-22 6-48 6S20 66 10 62z" fill="url(#rhB)"/><path d="M108 63c4-8 4-16 0-22-3 8-7 14-12 19z" fill="#7d4520"/><path d="M10 62c-2-5-1-9 2-12 1 5 3 8 7 11z" fill="#7d4520"/>' +
    '<path d="M16 66c14 6 30 8 44 8s30-2 44-8" stroke="#e0b13c" stroke-width="2" fill="none"/><path d="M104 46c-4 2-6 6-5 10" stroke="#e8418a" stroke-width="3" fill="none"/><circle cx="104" cy="47" r="2.6" fill="#ffd34d"/>' +
    '<path d="M0 80c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0 14 6 22 0 14 6 22 0v42H0z" fill="#4aa8de" opacity=".92"/><path d="M0 92c8-5 14 5 22 0s14 5 22 0 14 5 22 0 14 5 22 0 14 5 22 0v30H0z" fill="#2f86c4"/></g>'],
  'ว': ['#f3e6f6', '<defs><linearGradient id="wnG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe089"/><stop offset=".5" stop-color="#e0a52a"/><stop offset="1" stop-color="#b8790c"/></linearGradient></defs>' + P_SH +
    '<ellipse cx="60" cy="76" rx="28" ry="20" fill="none" stroke="url(#wnG)" stroke-width="8"/><path d="M50 56l4-6h12l4 6z" fill="#c98a1e"/>' +
    '<path d="M42 28h36l9 11-27 25-27-25z" fill="#bfe9ff"/><path d="M42 28l7 11h22l7-11M33 39h54M49 39l11 25 11-25" stroke="#6bb8e8" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M46 31l4 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M94 22l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM24 44l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#ffd34d"/>'],
  'ศ': ['#fbe6dc', P_SH.replace('rx="32"', 'rx="44"') +
    '<rect x="20" y="88" width="80" height="9" rx="2" fill="#c9b08a"/><rect x="26" y="83" width="68" height="6" rx="1.5" fill="#ddc8a2"/>' +
    '<g fill="#fff6e8" stroke="#d6c3a3" stroke-width="1"><rect x="31" y="58" width="6" height="26"/><rect x="51" y="58" width="6" height="26"/><rect x="63" y="58" width="6" height="26"/><rect x="83" y="58" width="6" height="26"/></g>' +
    '<path d="M14 60L32 40H88L106 60Z" fill="#c94338"/><path d="M14 60L32 40H88L106 60" stroke="#e8b84a" stroke-width="2" fill="none"/><rect x="24" y="58" width="72" height="4" fill="#e8b84a"/>' +
    '<path d="M28 44L50 18H70L92 44Z" fill="#2f6f5e"/><path d="M28 44L50 18H70L92 44" stroke="#e8b84a" stroke-width="2" fill="none"/><path d="M50 18L60 8L70 18Z" fill="#e8b84a"/>' +
    '<g stroke="#e8b84a" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M60 9c1-5 6-6 7-2M28 44c-4 0-6-3-5-6M92 44c4 0 6-3 5-6M14 60c-4 0-5-3-4-6M106 60c4 0 5-3 4-6"/></g>'],
  'ห': ['#f6e6d2', '<defs><linearGradient id="hbW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9864a"/><stop offset="1" stop-color="#8a5228"/></linearGradient></defs>' + P_SH +
    '<rect x="22" y="54" width="76" height="42" rx="4" fill="url(#hbW)"/><path d="M22 56V45c0-12 15-19 38-19s38 7 38 19v11z" fill="#b8743a"/>' +
    '<path d="M24 70h72M24 84h72M30 36c8-4 20-6 30-6" stroke="#7a4520" stroke-width="1.6" fill="none" opacity=".6"/>' +
    '<g fill="#e7b443"><rect x="32" y="29" width="7" height="67" rx="1.5"/><rect x="81" y="29" width="7" height="67" rx="1.5"/><rect x="20" y="53" width="80" height="5" rx="2"/></g>' +
    '<rect x="53" y="56" width="14" height="16" rx="2.5" fill="#f6cf62" stroke="#b8790c" stroke-width="1.4"/><path d="M60 61a2.5 2.5 0 1 1 0 .1zM59 63h2v5h-2z" fill="#5b3a1a"/>'],
  'ฬ': ['#dff0fb', '<path d="M60 68C70 88 88 96 108 104" stroke="#7d8896" stroke-width="1.6" fill="none"/>' +
    '<path d="M36 80c-4 8 0 16-6 22M80 80c4 8 0 16 6 22" stroke="#ffd34d" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M58 10L68 36.2L96.1 37.3L74.2 55L81.5 82.1L58 66.5L34.5 82.1L41.8 55L19.9 37.3L48 36.2Z" fill="#d6283a" stroke="#8a1520" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M58 22L64.6 40.6L84.3 41.3L69 53.5L74.1 72.4L58 61.6L41.9 72.4L47 53.5L31.7 41.3L51.4 40.6Z" fill="#ffd34d"/>' +
    '<path d="M58 30L62 43.5L74.8 44.2L64.4 52.4L68 65L58 58L48 65L51.6 52.4L41.2 44.2L54 43.5Z" fill="#2f6fb5"/>' +
    '<path d="M58 10V66M20 37L96 37" stroke="#8a5a2b" stroke-width="1.6" opacity=".6"/>'],
  'อ': ['#def0f8', '<defs><linearGradient id="aaB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f4a22"/><stop offset=".45" stop-color="#cf7d45"/><stop offset="1" stop-color="#7d3e1b"/></linearGradient></defs>' + P_SH +
    '<path d="M16 58h88c-2 24-16 40-44 40S18 82 16 58z" fill="url(#aaB)"/><path d="M22 72c10 6 66 6 76 0" stroke="#f3c955" stroke-width="2.4" fill="none"/><path d="M26 80c10 5 58 5 68 0" stroke="#7d3e1b" stroke-width="1.6" fill="none" opacity=".6"/>' +
    '<ellipse cx="60" cy="58" rx="45" ry="10.5" fill="#a85a2a"/><ellipse cx="60" cy="58" rx="38" ry="7.5" fill="#5fbde8"/>' +
    '<ellipse cx="44" cy="58" rx="10" ry="3.5" fill="#4fa64a"/><path d="M62 56c-10-2-14-10-12-16 6 2 10 8 12 16zM62 56c10-2 14-10 12-16-6 2-10 8-12 16zM62 56c-4-6-4-14 0-20 4 6 4 14 0 20z" fill="#f27da0"/><path d="M62 56c-6-1-9-6-8-10 4 1 7 5 8 10zM62 56c6-1 9-6 8-10-4 1-7 5-8 10z" fill="#f9b3c7"/>'],
});

const P_SKIN = '#f1c19a', P_EYE = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="2.4" fill="#2b1d14"/><circle cx="' + (x + .8) + '" cy="' + (y - .8) + '" r=".8" fill="#fff"/>';
const P_CHEEK = (x, y) => '<ellipse cx="' + x + '" cy="' + y + '" rx="3.6" ry="2.2" fill="#f08c8c" opacity=".5"/>';
const P_SMILE = (y) => '<path d="M55 ' + y + 'c3 3 7 3 10 0" stroke="#7a3b2a" stroke-width="2" fill="none" stroke-linecap="round"/>';
const P_FACE = (y) => P_EYE(54, y) + P_EYE(66, y) + P_CHEEK(49, y + 6) + P_CHEEK(71, y + 6) + P_SMILE(y + 6);
Object.assign(LETTER_SVG, {
  'ค': ['#e6e8ef', '<defs><linearGradient id="kwB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77717e"/><stop offset="1" stop-color="#46414c"/></linearGradient></defs>' + P_SH.replace('103', '101') +
    '<path d="M42 42C27 45 11 37 8 21c9 11 19 13 32 10zM78 42C93 45 109 37 112 21c-9 11-19 13-32 10z" fill="#e2d6bf"/><path d="M40 33c-9 2-18 0-24-6M80 33c9 2 18 0 24-6" stroke="#c4b69a" stroke-width="1.5" fill="none"/>' +
    '<ellipse cx="32" cy="54" rx="11" ry="6" transform="rotate(20 32 54)" fill="#5a5560"/><ellipse cx="88" cy="54" rx="11" ry="6" transform="rotate(-20 88 54)" fill="#5a5560"/><ellipse cx="33" cy="54" rx="6" ry="3" transform="rotate(20 33 54)" fill="#d99aa6"/><ellipse cx="87" cy="54" rx="6" ry="3" transform="rotate(-20 87 54)" fill="#d99aa6"/>' +
    '<path d="M40 44c0-10 8-14 20-14s20 4 20 14c0 14-4 22-6 30-2 8-6 14-14 14s-12-6-14-14c-2-8-6-16-6-30z" fill="url(#kwB)"/><path d="M52 32c2-6 6-8 8-4 2-4 6-2 8 4z" fill="#3a353f"/>' +
    '<circle cx="50" cy="54" r="3.8" fill="#fff"/><circle cx="70" cy="54" r="3.8" fill="#fff"/><circle cx="50.5" cy="54.5" r="2.4" fill="#1e1a22"/><circle cx="70.5" cy="54.5" r="2.4" fill="#1e1a22"/>' +
    '<ellipse cx="60" cy="80" rx="15" ry="10.5" fill="#958d98"/><ellipse cx="54" cy="80" rx="2.6" ry="3.4" fill="#3a353f"/><ellipse cx="66" cy="80" rx="2.6" ry="3.4" fill="#3a353f"/>'],
  'ฅ': ['#e2eef9', P_SH +
    '<rect x="50" y="80" width="8" height="21" rx="4" fill="#3b4b6b"/><rect x="62" y="80" width="8" height="21" rx="4" fill="#3b4b6b"/><g fill="#5b3a1a"><ellipse cx="53" cy="101" rx="6" ry="3"/><ellipse cx="67" cy="101" rx="6" ry="3"/></g>' +
    '<path d="M47 66l-7 15" stroke="' + P_SKIN + '" stroke-width="7" stroke-linecap="round"/><path d="M73 62l13-17" stroke="' + P_SKIN + '" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M43 86c0-18 7-30 17-30s17 12 17 30z" fill="#3fa0d8"/><path d="M47 64l-7 15M74 62l6-8" stroke="#3fa0d8" stroke-width="8" stroke-linecap="round"/>' +
    '<rect x="56" y="50" width="8" height="8" fill="' + P_SKIN + '"/><circle cx="60" cy="40" r="15" fill="' + P_SKIN + '"/><path d="M45 40c0-12 7-18 15-18s15 6 15 18c-3-6-9-9-15-9s-12 3-15 9z" fill="#2b1d14"/>' + P_FACE(40)],
  'ญ': ['#fbe4ee', P_SH +
    '<path d="M46 40c-6 14-6 34 0 46h28c6-12 6-32 0-46z" fill="#2b1d14"/>' +
    '<path d="M40 100c2-22 8-42 20-42s18 20 20 42z" fill="#e8558a"/><path d="M42 74h36" stroke="#f6cf62" stroke-width="3"/><path d="M52 58c2 6 14 6 16 0" fill="none" stroke="#f6cf62" stroke-width="2.5"/>' +
    '<rect x="56" y="50" width="8" height="9" fill="' + P_SKIN + '"/><circle cx="60" cy="40" r="15" fill="' + P_SKIN + '"/><path d="M45 42c-1-13 6-20 15-20s16 7 15 20c-4-8-9-10-15-10s-11 2-15 10z" fill="#2b1d14"/>' +
    '<circle cx="60" cy="21" r="7" fill="#2b1d14"/><g fill="#fff"><circle cx="70" cy="24" r="3"/><circle cx="74" cy="27" r="3"/><circle cx="70" cy="30" r="3"/><circle cx="66" cy="27" r="3"/></g><circle cx="70" cy="27" r="2" fill="#f6cf62"/>' + P_FACE(40)],
  'ฎ': ['#fdf0d4', '<defs><linearGradient id="cdG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a1e"/><stop offset=".5" stop-color="#f8d66e"/><stop offset="1" stop-color="#b8790c"/></linearGradient></defs>' + P_SH +
    '<path d="M36 84c-9 0-13 6-11 15 4-3 8-5 11-5zM84 84c9 0 13 6 11 15-4-3-8-5-11-5z" fill="#d99a1e"/>' +
    '<path d="M38 84L44 66H76L82 84Z" fill="url(#cdG)"/><path d="M46 66L50 54H70L74 66Z" fill="url(#cdG)"/><path d="M51 54L54 43H66L69 54Z" fill="url(#cdG)"/><path d="M55 43L57 33H63L65 43Z" fill="url(#cdG)"/><path d="M57 33L60 8L63 33Z" fill="url(#cdG)"/>' +
    '<g stroke="#b8790c" stroke-width="1.6"><path d="M44 66h32M50 54h20M54 43h12M57 33h6"/></g><rect x="33" y="82" width="54" height="12" rx="3" fill="url(#cdG)"/>' +
    '<g fill="#d1343a"><circle cx="60" cy="88" r="3.2"/><circle cx="46" cy="88" r="2.4"/><circle cx="74" cy="88" r="2.4"/><circle cx="60" cy="75" r="2.6"/><circle cx="60" cy="60" r="2"/></g><g fill="#3fa36b"><circle cx="50" cy="76" r="1.8"/><circle cx="70" cy="76" r="1.8"/><circle cx="60" cy="48" r="1.6"/></g>'],
  'ฑ': ['#f6e2ea', '<defs><linearGradient id="mtG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a1e"/><stop offset=".5" stop-color="#f8d66e"/><stop offset="1" stop-color="#b8790c"/></linearGradient></defs>' +
    '<path d="M28 108c2-24 14-38 32-38s30 14 32 38z" fill="#b8203a"/><path d="M40 78c8 10 32 10 40 0l-4-4c-8 6-24 6-32 0z" fill="url(#mtG)"/><g fill="#d1343a"><circle cx="60" cy="84" r="2.6"/></g>' +
    '<rect x="55" y="62" width="10" height="10" fill="' + P_SKIN + '"/><circle cx="60" cy="52" r="15" fill="' + P_SKIN + '"/><path d="M45 52c0-10 6-16 15-16s15 6 15 16c-3-5-9-7-15-7s-12 2-15 7z" fill="#2b1d14"/>' +
    '<path d="M45 46L50 33H70L75 46Z" fill="url(#mtG)"/><path d="M51 33L54 24H66L69 33Z" fill="url(#mtG)"/><path d="M55 24L60 8L65 24Z" fill="url(#mtG)"/><rect x="44" y="44" width="32" height="5" rx="2" fill="url(#mtG)"/><circle cx="60" cy="39" r="2.4" fill="#d1343a"/>' +
    '<circle cx="45" cy="58" r="2.6" fill="#f6cf62"/><circle cx="75" cy="58" r="2.6" fill="#f6cf62"/>' + P_FACE(53)],
  'ฒ': ['#ecebe4', P_SH +
    '<path d="M84 46v55" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M84 46c0-6 8-6 8 0" stroke="#8a5a2b" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<rect x="48" y="82" width="9" height="19" rx="4" fill="#6b5a46"/><rect x="62" y="82" width="9" height="19" rx="4" fill="#6b5a46"/>' +
    '<path d="M40 88c0-20 9-32 20-32s20 12 20 32z" fill="#8c7aa8"/><path d="M76 66l8 -6" stroke="#8c7aa8" stroke-width="8" stroke-linecap="round"/><circle cx="84" cy="58" r="4.5" fill="' + P_SKIN + '"/>' +
    '<rect x="55" y="50" width="10" height="8" fill="' + P_SKIN + '"/><circle cx="60" cy="40" r="15" fill="' + P_SKIN + '"/><path d="M45 40c0-6 3-12 6-13-1 5 0 8 2 9zM75 40c0-6-3-12-6-13 1 5 0 8-2 9z" fill="#e8e8e8"/>' +
    '<path d="M48 48c0 16 7 20 12 20s12-4 12-20c-4 4-8 5-12 5s-8-1-12-5z" fill="#f4f4f4" stroke="#d6d6d6" stroke-width="1"/>' +
    '<g fill="none" stroke="#5b4a3a" stroke-width="1.8"><circle cx="53.5" cy="40" r="4.5"/><circle cx="66.5" cy="40" r="4.5"/><path d="M58 40h4"/></g><circle cx="53.5" cy="40" r="1.8" fill="#2b1d14"/><circle cx="66.5" cy="40" r="1.8" fill="#2b1d14"/>' +
    '<path d="M51 33c2-2 5-2 7 0M62 33c2-2 5-2 7 0" stroke="#e0e0e0" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M55 50c3-2 7-2 10 0" stroke="#e8e8e8" stroke-width="3" fill="none" stroke-linecap="round"/>'],
  'ณ': ['#fdeedc', P_SH +
    '<path d="M40 100c0-24 8-44 20-44s20 20 20 44z" fill="#f08a24"/><path d="M60 56c-8 0-16 8-18 20l24 24h14c0-24-8-44-20-44z" fill="#e07514"/><path d="M48 62c8 10 20 30 32 38" stroke="#c8640f" stroke-width="2" fill="none"/>' +
    '<path d="M60 64l-4 16h8z" fill="' + P_SKIN + '"/><path d="M56 80c-4-6-4-12 4-16 8 4 8 10 4 16z" fill="' + P_SKIN + '"/>' +
    '<rect x="55" y="48" width="10" height="9" fill="' + P_SKIN + '"/><circle cx="60" cy="38" r="16" fill="' + P_SKIN + '"/><path d="M44 36c0-10 7-15 16-15s16 5 16 15c-4-4-10-6-16-6s-12 2-16 6z" fill="#d9b393"/>' +
    '<circle cx="44" cy="40" r="3.5" fill="' + P_SKIN + '"/><circle cx="76" cy="40" r="3.5" fill="' + P_SKIN + '"/>' +
    '<path d="M51 39c2 2 5 2 7 0M62 39c2 2 5 2 7 0" stroke="#2b1d14" stroke-width="2" fill="none" stroke-linecap="round"/>' + P_CHEEK(49, 45) + P_CHEEK(71, 45) + P_SMILE(45)],
  'ด': ['#fff0cf', P_SH +
    '<path d="M86 42v40" stroke="#9aa5b1" stroke-width="1.4"/><ellipse cx="86" cy="28" rx="12" ry="14" fill="#e2392f"/><path d="M80 22c2-4 5-6 8-6" stroke="#fff" stroke-width="2.6" opacity=".6" fill="none" stroke-linecap="round"/><path d="M84 41.5h4l-2 3z" fill="#c42a22"/>' +
    '<rect x="50" y="84" width="8" height="17" rx="4" fill="' + P_SKIN + '"/><rect x="62" y="84" width="8" height="17" rx="4" fill="' + P_SKIN + '"/><g fill="#3b4b6b"><ellipse cx="53" cy="101" rx="6" ry="3"/><ellipse cx="67" cy="101" rx="6" ry="3"/></g>' +
    '<path d="M46 86h28v-6H46z" fill="#2e5f9e"/><path d="M45 82c0-14 6-22 15-22s15 8 15 22z" fill="#f2a321"/><path d="M73 70l12 2" stroke="#f2a321" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="72" r="4" fill="' + P_SKIN + '"/><path d="M47 70l-6 10" stroke="#f2a321" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="82" r="4" fill="' + P_SKIN + '"/>' +
    '<circle cx="60" cy="44" r="17" fill="' + P_SKIN + '"/><path d="M43 44c0-12 8-19 17-19s17 7 17 19c-3-5-6-7-9-8 0 3-2 5-4 6 0-3-1-5-3-6-2 3-6 5-10 5-3 0-6 1-8 3z" fill="#4a2c18"/>' + P_FACE(46)],
  'ท': ['#e4efe2', P_SH +
    '<rect x="50" y="82" width="8" height="19" rx="3" fill="#3d5a35"/><rect x="62" y="82" width="8" height="19" rx="3" fill="#3d5a35"/><g fill="#2b2b2b"><ellipse cx="53" cy="101" rx="6" ry="3"/><ellipse cx="67" cy="101" rx="6" ry="3"/></g>' +
    '<path d="M44 86c0-18 7-30 16-30s16 12 16 30z" fill="#557a45"/><path d="M60 58v28" stroke="#3d5a35" stroke-width="1.6"/><g fill="#f3c955"><circle cx="60" cy="66" r="1.6"/><circle cx="60" cy="74" r="1.6"/></g>' +
    '<path d="M47 66l-5 15" stroke="#557a45" stroke-width="7.5" stroke-linecap="round"/><path d="M74 64l6-14l-10-8" stroke="#557a45" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="68" cy="40" r="4" fill="' + P_SKIN + '"/>' +
    '<rect x="55" y="50" width="10" height="8" fill="' + P_SKIN + '"/><circle cx="60" cy="42" r="14" fill="' + P_SKIN + '"/>' +
    '<path d="M44 34c0-10 7-14 16-14s16 4 16 14z" fill="#3d5a35"/><rect x="42" y="32" width="36" height="5" rx="2" fill="#2b2b2b"/><circle cx="60" cy="28" r="3" fill="#f3c955"/>' + P_FACE(44)],
  'น': ['#ecebf2', '<defs><radialGradient id="nuB" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#c8c6d0"/><stop offset="1" stop-color="#8f8c9a"/></radialGradient></defs>' + P_SH +
    '<path d="M76 92c14 2 22-6 18-16-2-6-10-6-10 0" stroke="#f0a4b4" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M42 98c-6-18 0-38 18-38s24 20 18 38z" fill="url(#nuB)"/><ellipse cx="60" cy="86" rx="10" ry="12" fill="#e7e5ec"/>' +
    '<circle cx="38" cy="36" r="14" fill="#a9a6b4"/><circle cx="82" cy="36" r="14" fill="#a9a6b4"/><circle cx="38" cy="36" r="8.5" fill="#f5b8c4"/><circle cx="82" cy="36" r="8.5" fill="#f5b8c4"/>' +
    '<circle cx="60" cy="54" r="19" fill="url(#nuB)"/><circle cx="52" cy="52" r="3.4" fill="#1e1a22"/><circle cx="68" cy="52" r="3.4" fill="#1e1a22"/><circle cx="53" cy="51" r="1.1" fill="#fff"/><circle cx="69" cy="51" r="1.1" fill="#fff"/>' +
    '<ellipse cx="60" cy="61" rx="3.6" ry="2.8" fill="#e8607a"/><g stroke="#6f6b7a" stroke-width="1.2" stroke-linecap="round"><path d="M50 62l-12-2M50 65l-11 3M70 62l12-2M70 65l11 3"/></g>' +
    '<g fill="#f0a4b4"><ellipse cx="50" cy="96" rx="5" ry="3"/><ellipse cx="70" cy="96" rx="5" ry="3"/></g>'],
  'ผ': ['#fff3cc', '<path d="M14 92c10 6 18-8 26-2s14 4 18-4" stroke="#b9a67a" stroke-width="1.8" stroke-dasharray="3 4" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="38" rx="14" ry="20" transform="rotate(-25 50 38)" fill="#d8f1ff" opacity=".9" stroke="#9fcfe8" stroke-width="1.5"/><ellipse cx="72" cy="36" rx="13" ry="19" transform="rotate(20 72 36)" fill="#d8f1ff" opacity=".9" stroke="#9fcfe8" stroke-width="1.5"/>' +
    '<path d="M94 70l10 2-10 4z" fill="#2b1d14"/><ellipse cx="66" cy="70" rx="30" ry="22" fill="#ffc928"/>' +
    '<g fill="#2b1d14"><path d="M58 49c-4 6-5 15-5 21s1 15 5 21c4-1 6-2 8-3-3-6-4-12-4-18s1-12 4-18c-2-1-4-2-8-3z"/><path d="M78 52c-3 5-4 12-4 18s1 13 4 18c3-1 5-3 6-5-2-4-3-8-3-13s1-9 3-13c-1-2-3-4-6-5z"/></g>' +
    '<circle cx="40" cy="66" r="16" fill="#2b1d14"/><circle cx="35" cy="63" r="4" fill="#fff"/><circle cx="34" cy="63" r="2.2" fill="#2b1d14"/><path d="M32 72c3 2 6 2 8 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '<path d="M44 52c2-8 6-12 10-14M36 52c-2-8-6-12-10-13" stroke="#2b1d14" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="54" cy="38" r="2.6" fill="#2b1d14"/><circle cx="26" cy="39" r="2.6" fill="#2b1d14"/>'],
  'ม': ['#f6e9d8', '<defs><linearGradient id="maB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87a45"/><stop offset="1" stop-color="#8a5228"/></linearGradient></defs>' + P_SH +
    '<path d="M30 58c-10 4-14 16-10 30 4-4 6-10 8-16" fill="#4a2c18"/>' +
    '<rect x="34" y="66" width="8" height="32" rx="3.5" fill="#7a4620"/><rect x="72" y="66" width="8" height="32" rx="3.5" fill="#7a4620"/>' +
    '<ellipse cx="56" cy="62" rx="28" ry="15" fill="url(#maB)"/>' +
    '<rect x="42" y="66" width="8" height="33" rx="3.5" fill="#9a6034"/><rect x="78" y="64" width="8" height="35" rx="3.5" fill="#9a6034"/><g fill="#3a2414"><rect x="41.5" y="96" width="9" height="5" rx="2"/><rect x="77.5" y="96" width="9" height="5" rx="2"/><rect x="33.5" y="95" width="9" height="5" rx="2"/><rect x="71.5" y="95" width="9" height="5" rx="2"/></g>' +
    '<path d="M70 56L80 26h14l-6 34z" fill="url(#maB)"/><path d="M80 22c4-6 14-6 18 0l8 16c2 5-2 9-7 7l-10-4c-6-2-9-5-9-11z" fill="#a86c3c"/><ellipse cx="102" cy="40" rx="5" ry="4" fill="#7a4620"/><circle cx="103" cy="39" r="1" fill="#3a2414"/>' +
    '<path d="M84 22l2-10 6 9z" fill="#8a5228"/><path d="M78 26c-2 8-6 20-10 30l4 2c4-10 8-20 10-30z" fill="#4a2c18"/><path d="M80 20c-4 2-6 6-6 10l6-2z" fill="#4a2c18"/>' + P_EYE(90, 28)],
  'ย': ['#e3f2e6', '<defs><radialGradient id="ykF" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#5fc77f"/><stop offset="1" stop-color="#2d8a4c"/></radialGradient><linearGradient id="ykG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a1e"/><stop offset=".5" stop-color="#f8d66e"/><stop offset="1" stop-color="#b8790c"/></linearGradient></defs>' +
    '<path d="M36 40L42 26H78L84 40Z" fill="url(#ykG)"/><path d="M44 26L48 16H72L76 26Z" fill="url(#ykG)"/><path d="M50 16L60 2L70 16Z" fill="url(#ykG)"/>' +
    '<path d="M24 58c-6 0-8 10-2 14 2-6 4-10 2-14zM96 58c6 0 8 10 2 14-2-6-4-10-2-14z" fill="#2d8a4c"/>' +
    '<path d="M28 60c0-18 14-24 32-24s32 6 32 24c0 22-12 40-32 40S28 82 28 60z" fill="url(#ykF)"/><rect x="32" y="38" width="56" height="7" rx="3" fill="url(#ykG)"/><g fill="#d1343a"><circle cx="60" cy="41.5" r="2.6"/><circle cx="44" cy="41.5" r="2"/><circle cx="76" cy="41.5" r="2"/></g>' +
    '<path d="M38 52l14 4M82 52l-14 4" stroke="#1d4f2c" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="47" cy="62" r="7.5" fill="#fff"/><circle cx="73" cy="62" r="7.5" fill="#fff"/><circle cx="48" cy="63" r="4" fill="#d1343a"/><circle cx="72" cy="63" r="4" fill="#d1343a"/><circle cx="48" cy="63" r="2" fill="#1e1a22"/><circle cx="72" cy="63" r="2" fill="#1e1a22"/>' +
    '<ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#1d6b38"/><path d="M42 82c8 8 28 8 36 0c-4 8-10 12-18 12s-14-4-18-12z" fill="#7a1e24"/><path d="M45 84l3-11 4 13zM75 84l-3-11-4 13z" fill="#fff"/>'],
  'ล': ['#f6ead6', '<defs><radialGradient id="liB" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#b07a48"/><stop offset="1" stop-color="#7a4c25"/></radialGradient></defs>' + P_SH +
    '<path d="M84 90c14-2 22-14 16-26-4-8-12-6-12 0" stroke="#7a4c25" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<path d="M42 100c-4-16 4-32 18-32s22 16 18 32z" fill="url(#liB)"/><ellipse cx="60" cy="88" rx="10" ry="10" fill="#e9c9a0"/>' +
    '<path d="M72 84c6-4 12-12 12-20" stroke="#7a4c25" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M80 52c8 4 10 14 6 20-2-8-6-14-12-16z" fill="#ffd34d"/><path d="M80 52c-2-2-1-5 1-5" stroke="#8a6a1a" stroke-width="2" fill="none"/>' +
    '<circle cx="34" cy="52" r="10" fill="#7a4c25"/><circle cx="86" cy="52" r="10" fill="#7a4c25"/><circle cx="34" cy="52" r="5.5" fill="#e9c9a0"/><circle cx="86" cy="52" r="5.5" fill="#e9c9a0"/>' +
    '<circle cx="60" cy="50" r="22" fill="url(#liB)"/><path d="M42 54c0-10 8-14 12-10 3-3 9-3 12 0 4-4 12 0 12 10 0 10-8 18-18 18s-18-8-18-18z" fill="#e9c9a0"/>' +
    P_EYE(53, 51) + P_EYE(67, 51) + '<ellipse cx="60" cy="58" rx="2.6" ry="1.8" fill="#5b3a1a"/><path d="M53 63c4 4 10 4 14 0" stroke="#5b3a1a" stroke-width="2" fill="none" stroke-linecap="round"/>'],
  'ษ': ['#efe6d8', P_SH +
    '<path d="M86 30v71" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><circle cx="86" cy="28" r="4" fill="#8a5a2b"/>' +
    '<path d="M38 100c0-26 9-44 22-44s22 18 22 44z" fill="#a0673a"/><path d="M48 60c6 14 8 28 6 40M72 60c-6 14-8 28-6 40" stroke="#7a4620" stroke-width="1.6" fill="none" opacity=".6"/>' +
    '<path d="M78 68l8-6" stroke="#a0673a" stroke-width="8" stroke-linecap="round"/><circle cx="86" cy="62" r="4.5" fill="' + P_SKIN + '"/>' +
    '<circle cx="60" cy="46" r="14" fill="' + P_SKIN + '"/>' +
    '<path d="M47 50c0 22 7 34 13 34s13-12 13-34c-4 4-9 6-13 6s-9-2-13-6z" fill="#f4f4f4" stroke="#d6d6d6" stroke-width="1"/><path d="M52 54c3-2 5-2 8 0 3-2 5-2 8 0" stroke="#e0e0e0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M44 42L52 12C54 8 66 8 68 12L76 42Z" fill="#f2b33d"/><g fill="#5b3a1a"><ellipse cx="54" cy="22" rx="2.2" ry="3"/><ellipse cx="64" cy="20" rx="2" ry="2.6"/><ellipse cx="60" cy="30" rx="2.4" ry="3"/><ellipse cx="50" cy="34" rx="2.2" ry="2.8"/><ellipse cx="70" cy="32" rx="2.2" ry="2.8"/></g>' +
    '<rect x="42" y="40" width="36" height="5" rx="2" fill="#d99a1e"/>' +
    '<path d="M51 48c2 2 5 2 7 0M62 48c2 2 5 2 7 0" stroke="#2b1d14" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M51 44c2-2 5-2 7 0M62 44c2-2 5-2 7 0" stroke="#e8e8e8" stroke-width="2.4" fill="none" stroke-linecap="round"/>'],
});

const letterSVG = (th) => { const e = LETTER_SVG[th]; if (!e) return ''; return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img"><circle cx="60" cy="60" r="58" fill="' + e[0] + '"/>' + e[1] + '</svg>'; };
