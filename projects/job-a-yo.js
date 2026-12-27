// projects/job-a-yo.js
(() => {
  const { head, two, background, cards, page } = window.LY;
  const F = 'jobayo';

(window.PROJECTS = window.PROJECTS || []).push({
  id: 'jobayo',
  category: 'web',
  logo: 'images/projects/jobayo/jobayologo.png',
  title: '맞춤형 상권 분석 웹사이트 JOB-A-YO',
  summary: '데이터 기반 상권 분석',
  period: '2025.11 - 2025.12',
  role: ' 팀 프로젝트(3명) · 상권 통계 페이지, 로그인 CRUD, 디자인 통일',
  stack: 'Python · scikit-learn · FastAPI · Chart.js · Spring Boot · MySQL ',
  img: 'images/projects/jobayo/jobayo_main.png',
  links: [['GitHub', 'https://github.com/rombird/JOB-A-YO', 'images/github.svg'],
  ['발표 자료', 'https://drive.google.com/file/d/1TnwoK1Md_NeJZCt6hCb_5tfvQRLeaT2Y/view?usp=sharing', 'images/pdf.svg']],
  sections: [],
  pages: [
    page('',
      head('Background', '-', '-'),
      background(
          ['시작하게 된 배경', '서울에는 상권 분석 서비스가 있지만 비수도권 청년층·중장년층을 위한 서비스는 없었습니다. 비수도권은 데이터가 부족해 서울시 데이터로 만들었고, 이 방식이 통하는지 먼저 확인하는 시연용으로 활용했습니다. 구·동·업종을 선택하면 근거와 함께 전망을 판단해 주어, 사전 조사를 줄이는 것을 목표로 했습니다.'],
          ['집중해서 해결할 문제', '서울시 상권분석서비스(점포·영역·유동인구)와 행정구역별 통계를 사용해 비수도권 상권에 필요한 데이터 확보를 위한 과정을 진행하기로 했습니다.'],
          '----'
        )),
    page('',
      head('Main Feature', '검색부터 예측까지,', '<b>상권을 확인하는 메인 기능</b>'),
      cards(F, [
        ['메인페이지', 'main.png', '원하는 동·업종을 검색하고, 구와 분기를 선택하면 매출액과 점포수를 Chart.js로 확인'],
        ['동네 리포트', '검색결과.png', '검색한 동·업종의 결과를 지도와 목록으로 조회']
      ])),
    page('',
      head('Main Feature', '매출 예측부터,', '<b>상권 전망 확인까지</b>'),
      cards(F, [
        ['AI 예측 리포트', 'ai예측리포트.png', 'ML 모델로 예상 점포당 월 매출, 창업 성공확률, 상권 특징 설명을 제공'],
        ['상권 통계', 'page.png', '24년도 데이터로 점포 증감률, 경쟁도 지수, 업종 면적 밀도, 점포당 유동인구를 만들어 전망 등급을 안내']
      ], 3)),
    page('',
      head('Basic Feature', '회원 관리와 게시판의', '<b>생성·조회·수정·삭제 구현</b>'),
      cards(F, [
        ['로그인 CRUD', 'signup.png', '회원가입, 로그인, 마이페이지(연락처·비밀번호 수정)'],
        ['Community CRUD', 'community.png', '회원만 글 생성·수정·삭제, 첨부파일 다운로드, 사진 드래그 첨부, 댓글'],
        ['공지사항 CRUD', '', '관리자(ADMIN)만 공지 생성·수정·삭제']  // '' 자리에 이미지 파일명
      ])),
    {
      ...page('',
        head('Insight', '프로젝트의 한계에서 배운 점,', '<b>AI 결과물은 검증 후 사용하기</b>'),
        two(
          ['LIMIT', '한계', [
            '팀 작업이 처음이라 다른 팀원의 작업을 검토하지 못함',
            '데이터 분석이 메인 기능인 만큼 정확한 결과가 필요했지만 직접 검토하지 못함',
            '여러 데이터 중 일부만 선택하고도 그 한계와 데이터셋 설명이 부족했음을 뒤늦게 인지',
            '도소매 집적 상권(신당동 의류, 노량진 수산시장 등)은 일반 창업 상권과 성격이 다름',
            '서울 데이터로 만든 모델이라 비수도권에 그대로 적용할 수 없음'
          ].map(s => '· ' + s).join('<br>')],
          ['AI', 'AI 활용 경험', [
            '처음 등급과 파생변수는 AI의 제안을 거의 그대로 사용했고, 기준의 이유를 설명하지 못한 채 웹에 적용',
            'AI의 결과물은 믿기 전에 검증해야 하며, 수치를 직접 확인하며 해석했어야 함',
            'AI는 빠르게 초안을 만들지만 맞는지 확인하는 일은 사용하는 사람의 몫임을 깨달음'
          ].map(s => '· ' + s).join('<br>')]
        ))
      
    }
  ]
});
})();