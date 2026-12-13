/* 모든 페이지 공통 머리글·바닥글 */
(function () {
  var menu = [['index.html', '처음으로'], ['about.html', '사업회 소개'], ['person.html', '운석 장면'],
    ['news.html', '자료·소식'], ['disclosure.html', '기부금 공개'], ['support.html', '후원 안내']];
  var here = location.pathname.split('/').pop() || 'index.html';
  if (here.indexOf('.') < 0) here += '.html';

  var links = menu.map(function (m) {
    return '<a href="' + m[0] + '"' + (m[0] === 'support.html' ? ' class="support"' : '') +
      (m[0] === here ? ' aria-current="page"' : '') + '>' + m[1] + '</a>';
  }).join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<header class="site-header"><div class="wrap">' +
    '<a class="logo" href="index.html">운석장면기념사업회<small>사단법인</small></a>' +
    '<button class="menu-btn" type="button" aria-expanded="false">메뉴</button>' +
    '<nav class="nav">' + links + '</nav></div></header>');

  document.body.insertAdjacentHTML('beforeend',
    '<footer class="site-footer"><div class="wrap">사단법인 운석장면기념사업회<br>' +
    '이사장 한홍순 · 사업자등록번호 101-82-07073<br>' +
    '서울특별시 종로구 혜화로5길 49, 3층 302호 (명륜1가, 대보아파트)<br>' +
    '전화 02-733-3066<br>© 운석장면기념사업회</div></footer>');

  var btn = document.querySelector('.menu-btn');
  btn.addEventListener('click', function () {
    var open = document.querySelector('.nav').classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
})();

/* 공통 도우미 */
function won(n) { return n === null ? '명세서 참고' : n.toLocaleString('ko-KR'); }
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}
function postsByDate() {
  return POSTS.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
}
/* 주소에 #이 있으면, 머리글·목록이 들어간 뒤 그 위치로 다시 이동 */
window.addEventListener('load', function () {
  var el = location.hash && document.getElementById(location.hash.slice(1));
  if (el) el.scrollIntoView();
});
