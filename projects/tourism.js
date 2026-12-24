// projects/tour.js
(() => {
  const head = (label, line1, line2) =>
    `<div class="ly-label">${label}</div><div class="ly-title">${line1}<br><strong>${line2}</strong></div>`;

  // 11번: 배경·문제 2단 + GOAL
  const background = (a, b, goal) =>
    `<div class="ly-cols c2">${[['CONTEXT', a], ['PROBLEM', b]].map(([k, [h, d]]) =>
      `<div class="ly-col"><small>${k}</small><h5>${h}</h5><span>${d}</span></div>`).join('')}</div>` +
    `<div class="ly-goal"><small>GOAL</small><b>${goal}</b></div>`;

  // 12번: 3단 텍스트
  const columns = items =>
    `<div class="ly-cols c3">${items.map(([h, d, ins], i) =>
      `<div class="ly-col"><small>0${i + 1}</small><h5>${h}</h5><span>${d}</span><div class="ly-ins"><small>INSIGHT</small><b>${ins}</b></div></div>`).join('')}</div>`;

  // 13번: 이미지 카드
  const cards = items =>
    `<div class="ly-cards">${items.map(([h, src, d], i) =>
      `<div class="ly-card"><small>0${i + 1}</small><h5>${h}</h5><img src="images/projects/tour/${src}" alt="${h}"><span>${d}</span></div>`).join('')}</div>`;

  const page = (h, ...parts) => ({ h, t: `<div class="ly">${parts.join('')}</div>` });

  (window.PROJECTS = window.PROJECTS || []).push({
    id: 'tour',
    category: 'data',
    title: "관광수지 적자 개선을 위한 데이터 분석",
    summary: '국민여행조사데이터 기반 문제점 진단과 해결방안 제시',
    period: '2025.11',
    role: '팀 프로젝트(3명) · 공공데이터 수집 및 전처리',
    stack: 'Python',
    links: [
      ['자료 보기', 'https://drive.google.com/drive/folders/1xVENA5c70DAi83Bmr8FEwqIdfh3CEYa8?usp=sharing', 'images/googledrive.svg'],
      ['발표 자료', 'https://drive.google.com/file/d/1r0v5uQSxuy3CWcPAffhY-Vk9WOx8dB9w/view?usp=sharing', 'images/pdf.svg']
    ],
    sections: [],
    img: 'images/projects/tourism/main.png',
    pages: [
      page('',
        head('Background', '관광수지 적자에서 출발해 저평가된 지역을 찾았습니다.', '국내 여행 행태 및 수요를 심층적으로 파악하고 이를 기반으로 국내 여행을 효과적으로 증진시킬 수 있는 활성화 방안을 세웠습니다.'),
        background(
          ['시작하게 된 배경', '외국인 관광객이 한국을 찾은 데에 비해 한국인이 해외에서 쓰는 돈이 훨씬 크다는 점을 주목해 단순히 관광객 수를 증가시키는 것 말고 관광 자체의 구조적 문제가 있을 것이라고 판단했습니다.'],
          ['집중해서 해결할 문제', '사람들의 정보 획득경로와 참고한 인터넷 사이트 빈도를 확인하며 어떤 해결방안을 중점으로 둘 지 결정했습니다.'],
          '잠재력에 비해 관광객이 적은 지역을 찾아 OTT · SNS를 사용한 홍보 사례를 참고해 개선 방안 제안'
        )),
      page('',
        head('Data', '흩어진 공공데이터를 분석 가능한 형태로 정리했습니다.', '관광 관련된 중요 요소를 꼽아 문화적, 환경, 관광 측면에 대한 데이터를 수집했습니다.'),
        columns([
          ['추출', '문화적 측면(국가 유산 현황, 지역 축제 현황, 박물관 미술관 수, 총 관광지 수), 환경적 측면(4성급 이상 숙박시설 합, 대중교통 만족도 평균), 관광적 측면(녹지환경 만족도, 미세먼지 연평균 농도, 국립공원 현황, 전체 면적)', ''],
          ['병합', '원본 852개에서 중복된 광광지 52개를 정리해 최종 관광지 800개의 데이터 사용, 세종특별 자치시의 관광지수에 대한 결측치 0으로 처리(관광진흥법에 따라)', '○○'],
          ['결측치 처리', '○○', '○○']
        ])),
      page('',
        head('Analysis', '엔트로피 가중치(EWM)로', '관광 잠재력 지수를 산출했습니다.'),
        cards([
          ['항목별 가중치', 'weight.png', '○○'],
          ['EWM 검증', 'check.png', '○○'],
          ['최종 지수 순위', 'rank.png', '○○']
        ])),
      page('',
        head('Insight', '지수와 실적을 비교해 개선할 지역을 골랐습니다. ', '팀 분석에서는 잠재력 지수에 비해 관광객 실적이 낮은 지역으로 전라남도를 선정했습니다.'),
        cards([
          ['지수와 실적 비교', 'compare.png', '○○'],
          ['개선 방안', 'plan.png', '○○']
        ]))
    ]
  });
})();