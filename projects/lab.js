(window.PROJECTS = window.PROJECTS || []).push({
    id:'lab',
    category: 'mini',
    title:'AI & Data Engineering Lab',
    summary:'LangChain 기반 LLM 개발과 대용량 데이터 정제·자동화 학습 기록 · 계속 업데이트 중',
    parts: [
    {
      name: 'LLM',
      summary: 'LangChain + OpenAI API + Streamlit을 활용한 실습 프로젝트 모음',
      period: '2025.04 - 2025.10',
      stack: 'LangChain, OpenAI API, Streamlit',
      // video: 'assets/llm-demo.mp4',
      // img: 'assets/llm-poster.png', 
      links: [['GitHub','https://github.com/rombird/LLM-Langchain-Practice', 'images/github.svg']],
      sections: [
        ['배경', 'LLM을 단순 질의응답이 아니라 실제 업무 흐름에 적용하는 방법을 익히기 위해 LangChain 기반 실습을 진행했습니다. 프롬프트 설계, 체인 구성, 외부 API 연동, Streamlit 화면 구현까지 LLM 서비스를 만드는 전 과정을 직접 구현해 보는 것을 목표로 했습니다.'],
        ['과정', 'LangChain과 OpenAI API를 활용해 주제별로 실습을 진행했습니다. 분석 파이프라인 등을 구현했고 Streamlit으로 화면까지 구성했습니다.'],
        ['결과', '실습마다 프롬프트와 체인을 분리해 설계하는 방식을 익혔고, 여러 단계를 하나의 파이프라인으로 연결해 입력 한 번으로 전체 과정을 실행할 수 있게 구현했습니다.']
      ]
    },
    {
      name: '데이터 엔지니어링',
      summary: '대용량 데이터 정제와 자동화 파이프라인 학습 기록',
      period: '2026.00 - 진행 중',
      stack: 'Python, Pandas',
      img: '',
      links: [['GitHub','https://github.com/rombird/2026-bdai-class/tree/main/data-analysis-automation', 'images/github.svg']],
      sections: [
        ['학습 내용', '...']
      ]
    }
    ]

});