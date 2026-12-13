// projects/job-a-yo.js
(window.PROJECTS = window.PROJECTS || []).push({
  id: 'jobayo',
  category: 'web',
  logo: 'images/projects/jobayo/jobayologo.png',
  title: 'JOB-A-YO',
  summary: '데이터 기반 맞춤형 상권 분석',
  period: '2025.11 - 2025.12',
  role: ' 팀 프로젝트(3명) · 상권 통계 페이지, 로그인 CRUD, 디자인 통일',
  stack: 'Python · scikit-learn · FastAPI · Chart.js · Spring Boot · MySQL ',
  img: 'images/projects/jobayo/jobayo_main.png',
  links: [['GitHub', 'https://github.com/rombird/JOB-A-YO', 'images/github.svg'],
  ['발표 자료', 'https://drive.google.com/file/d/1TnwoK1Md_NeJZCt6hCb_5tfvQRLeaT2Y/view?usp=sharing', 'images/pdf.svg']],
  sections: [
    ['배경', '서울에는 상권 분석 서비스가 있지만 비수도권 청년층·중장년층을 위한 서비스는 없었습니다. 비수도권은 데이터가 부족해 서울시 데이터로 만들었고, 이 방식이 통하는지 먼저 확인하는 시연용으로 활용했습니다. 구·동·업종을 선택하면 근거와 함께 전망을 판단해 주어, 사전 조사를 줄이는 것을 목표로 했습니다.'],
    ['과정', '서울시 상권분석서비스(점포·영역·유동인구)와 행정구역별 통계를 사용했고, 분기별 데이터는 중복을 막기 위해 4분기만 활용했습니다. 업종 면적 밀도, 점포 증감률, 경쟁도 지수, 점포당 유동인구 4개 지표를 만들어 규칙에 따라 전망 등급(전망 좋음·주의·보통)을 판단했습니다. 선택한 동의 분석 결과는 카카오 지도와 리포트로 보여주도록 구현했습니다.'],
    ['결과', '카카오 지도와 리포트로 동·업종별 전망을 보여주는 상권 통계 페이지를 완성했습니다. 다만 처음 만드는 웹사이트라 AI의 도움을 많이 받았고, 지표와 판단 기준의 근거를 충분히 검증하지 못했습니다. 이후 과거 데이터로 등급을 다시 검증해 구분력이 없음을 확인했고, 폐업률 기준의 새 등급을 설계했습니다.']
  ],
  pages: [
    {
      h: '메인 기능',
      t: `
      <b>메인페이지</b>
      · 검색창에서 원하는 동·업종 종류 검색 ▶ 동네 리포트에서 검색 결과 조회
      · 트렌드리포트 ▶ 원하는 구와 분기 선택시 매출액과 점포수 chart.js로 구현
      <b>AI예측리포트 페이지</b>
      ML모델 구축해 예상 점포당 월 매출, AI 예측 창업 성공확률, 상권 특징에 대한 설명을 보여줌 
      <b>상권 통계 페이지</b>
      24년도 데이터로 파생변수(점포 증감률, 경쟁도 지수, 업종 면적 밀도, 점포당 유동인구, 예상 전망 등급)를 만들어 기준에 맞는지 분석해서 알려줌
      `,
      imgs: [
        { src: 'images/projects/jobayo/main.png', cap: '' },
        { src: 'images/projects/jobayo/검색결과.png', cap: '' },
        { src: 'images/projects/jobayo/ai예측리포트.png', cap: '' },
        { src: 'images/projects/jobayo/page.png', cap: '' }
      ]
    },
    {
      h: '기본 기능',
      t: `
      <b>로그인·Community·공지사항 CRUD</b>
      회원 관리와 게시판의 기본 기능(생성·조회·수정·삭제)을 구현했습니다.
      `,
      imgs: [
        { src: 'images/projects/jobayo/signup.png', cap:'<b>로그인 CRUD</b><br>회원가입, 로그인, 마이페이지(연락처·비밀번호 수정)' },
        { src: 'images/projects/jobayo/community.png', cap:'<b>Community CRUD</b><br>회원만 글 생성·수정·삭제, 첨부파일 다운로드, 사진 드래그 첨부, 댓글'},
        { src: 'images/projects/jobayo/', cap:'<b>공지사항 CRUD</b><br>관리자(ADMIN)만 공지 생성·수정·삭제' }
      ]

    },
    {
      h: '한계와 AI 활용 경험',
      t: `
      한계
      · 팀 작업을 처음 해보는 거라 다른 팀원이 한 작업에 대한 검토 X
      · 데이터 분석이 메인 기능으로 잡은 만큼 정확한 결과를 보여줘야 하는데 직접 검토를 하지 X
      · 결과를 보여주기 급급해 데이터 처리에 대한 부분도 미흡 예를 들면 상권분석에 쓰이는 여러 데이터 중 몇 개의 데이터만 선택했는데 그에 대한 한계나 데이터셋설명이 부족했다는 것을 뒤늦게 인지
      도소매 집적 상권(신당동 의류, 노량진 수산시장 등)은 일반 창업 상권과 성격이 다름
      · 서울 데이터로 만든 모델이라 비수도권에 그대로 적용할 수 없음

      AI 활용 경험
      · 처음 등급과 파생변수는 AI가 제안한 것을 거의 그대로 사용했고 왜 그 기준인지 설명하지 못한 채 웹에 적용했다.
      · 이후 AI의 결과물을 믿기 전에 검증해야 한다는 필요를 느꼈다. AI와 함께 진행하되 수치를 직접 확인하며 해석했어야 했다.
      · AI는 빠르게 초안을 만들어 주지만 맞는지 확인하는 일은 사용하는 사람의 몫임을 깨달았다.`,
      imgs: [
        { src: 'images/projects/jobayo/page.png', cap: 'Before: 근거와 한계 없이 "보통"만 표시' },
        { src: 'images/projects/jobayo/page_after.png', cap: 'After (개선 시안, Figma 제작·미적용): 폐업 위험 "높음"과 실제 폐업률, 한계 안내 표시' }
      ],
      table: {
        head: ['', 'Before (현재 웹)', 'After (개선 시안)'],
        rows: [
          ['표시 내용', '예상 전망 등급: 보통', '다음 해 폐업 위험 등급: 높음 (같은 등급 조합의 다음 해 평균 폐업률 약 28.7%)'],
          ['등급 기준', '점포 증감률 등 4개 지표, 검증 없음', '폐업률 기준 변수 검증 후 설계'],
          ['검증', '없음', '2022→2023 학습, 2023→2024 평가'],
          ['한계 표시', '없음', '참고용 안내 박스 (구분력이 크지 않음, 서울 데이터)']
        ]
      }
    }
  ]
});