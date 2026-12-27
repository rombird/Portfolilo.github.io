// projects/ly.js : 상세 페이지 공통 레이아웃 + 이미지 확대 (프로젝트 파일보다 먼저 불러오기)
(() => {
  const head = (label, ...title) =>
    `<div class="ly-label">${label}</div><div class="ly-title">${title.join(' <br>')}</div>`;

  const col = ([tag, h, d], extra = '') =>
    `<div class="ly-col"><small>${tag}</small><h5>${h}</h5><span>${d}</span>${extra}</div>`;

  // 2단: [작은 라벨, 소제목, 설명]
  const two = (a, b) => `<div class="ly-cols c2">${col(a)}${col(b)}</div>`;

  // 2단 + GOAL: [소제목, 설명]
  const background = (a, b, goal) =>
    two(['CONTEXT', ...a], ['PROBLEM', ...b]) +
    `<div class="ly-goal"><small>GOAL</small><b>${goal}</b></div>`;

  // 3단: [소제목, 설명, 인사이트]
  const columns = items =>
    `<div class="ly-cols c3">${items.map(([h, d, ins], i) =>
      col([`0${i + 1}`, h, d], `<div class="ly-ins"><small>INSIGHT</small><b>${ins}</b></div>`)).join('')}</div>`;

  // 이미지 카드: [제목, 파일명, 설명] (파일명이 ''이면 이미지 없음)
  const cards = (folder, items, start = 1) =>
    `<div class="ly-cards">${items.map(([h, src, d], i) =>
      `<div class="ly-card"><small>0${start + i}</small><h5>${h}</h5>` +
      (src ? `<img src="images/projects/${folder}/${src}" alt="${h}">` : '') +
      `<span>${d}</span></div>`).join('')}</div>`;

  const page = (h, ...parts) => ({ h, t: `<div class="ly">${parts.join('')}</div>` });

  window.LY = { head, two, background, columns, cards, page };

  // 이미지 클릭 확대 (다시 클릭하거나 Esc로 닫기)
  const box = document.createElement('dialog');
  box.className = 'zoom';
  const big = document.createElement('img');
  box.append(big);

  // window에서 가장 먼저 받아, 다른 클릭 코드보다 앞서 처리
  window.addEventListener('click', e => {
    if (box.open) {
      e.preventDefault();
      e.stopImmediatePropagation();
      box.close();
      return;
    }
    const img = e.target.closest('.ly-card img, .pg-body img');
    if (!img || img.closest('a')) return;
    e.preventDefault();
    e.stopPropagation();
    big.src = img.src;
    big.alt = img.alt;
    if (!box.isConnected) document.body.append(box);
    box.showModal();
  }, true);
})();