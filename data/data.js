/* ==========================================================================






   포트폴리오 내용 파일  (이 파일만 수정하면 사이트 내용이 바뀝니다)













   - 글자는 따옴표 "" 안에 적습니다. 항목 사이에는 쉼표(,)를 꼭 넣어주세요.






   - [대괄호]로 적힌 글은 "아직 입력하지 않음"을 뜻하는 자리표시입니다.






     실제 내용으로 바꾸면 자동으로 정상 표시됩니다.






   - 이미지 파일은 assets/works/작품id/ 폴더에 넣고, 아래에는 파일 이름만 적으면 됩니다.






   - 올려주신 이미지와 영상은 원본 그대로 표시됩니다 (사이트가 파일을 변형하지 않습니다).






   ========================================================================== */













window.SITE_DATA = {













  /* ---------- 기본 정보 ---------- */






  name: { ko: "이민환", en: "Lee Min Hwan" },













  hero: {






    eyebrow: "3D ARTIST PORTFOLIO",






    tagline: "3D Character · Environment · Props",






    image: "",            // 홈 화면 대표 작품. 예: "assets/hero.jpg"  (비워두면 시계 장식만 표시)






    workId: "old-clock-workshop"   // '대표 작품 보기' 버튼이 열 작품의 id






  },













  /* ---------- ABOUT ME ---------- */






  about: {






    intro: [






      "[자기소개를 입력하세요. 문단을 나누려면 따옴표로 묶어 쉼표로 구분합니다.]"






    ],






    software: [



      { name: "Maya", icon: "assets/software/maya.png" },



      { name: "Unity", icon: "assets/software/unity.png" },



      { name: "Substance 3D Painter", icon: "assets/software/substance-painter.png" },



      { name: "Photoshop", icon: "assets/software/photoshop.png" },



      { name: "ZBrush", icon: "assets/software/zbrush.png" },



      { name: "After Effects", icon: "assets/software/after-effects.png" }



    ],






    timeline: [






      // 학력·경력이 있다면 아래 형식으로 추가하세요. 비워두면 표시되지 않습니다.






      // { period: "2021 – 2025", title: "학교 또는 회사 이름", desc: "전공 / 역할" },






    ]






  },













  resume: "assets/resume.pdf",   // 이력서 PDF를 assets 폴더에 resume.pdf 이름으로 넣으세요













  /* ---------- CONTACT ---------- */






  contact: {






    email: "min78030@gmail.com",






    phone: "[연락처를 입력하세요]",






    links: [






      // 예: { label: "ArtStation", url: "https://www.artstation.com/아이디" },






    ]






  },













  /* ---------- 카테고리 (순서·이름 변경 가능, id는 바꾸지 마세요) ---------- */






  categories: [






    { id: "graduation", title: "GRADUATION PROJECT", ratio: "16/9", layout: "feature" },






    { id: "character",   title: "CHARACTER",        ratio: "4/5"  },






    { id: "environment", title: "ENVIRONMENT",      ratio: "16/10" },






    { id: "props",       title: "WEAPON & PROPS",   ratio: "1/1"  }






  ],













  /* ---------- 작품 목록 ----------






     새 작품을 추가하려면 아래 템플릿을 복사해서 works 안에 붙여넣고 값을 바꾸세요.













     {






       id: "my-work-01",              // 영문 소문자·숫자·하이픈만. 폴더 이름과 같게 (assets/works/my-work-01/)






       category: "character",         // graduation / character / environment / props 중 하나






       title: "작품 제목",






       subtitle: "한 줄 설명 (선택)",






       year: "2025",                  // 선택






       tools: ["Maya", "ZBrush"],     // 선택






       description: "작품 설명",       // 선택. 여러 문단은 ["문단1", "문단2"]






       cover: "final-01.jpg",         // 목록에 보일 대표 이미지 (비우면 final의 첫 이미지)






       images: {






         final:     ["final-01.jpg", "final-02.jpg"],      // 최종 렌더링






         wireframe: ["wire-01.jpg"],                       // 와이어프레임






         uv:        ["uv-01.jpg"],                         // UV






         texture:   ["tex-01.jpg"]                         // 텍스처






         // 설명을 붙이려면: { src: "final-01.jpg", caption: "정면 샷" }






       },






       videos: ["https://www.youtube.com/watch?v=영상ID"],  // 유튜브 링크 (선택)






       sketchfab: ""                  // (선택) Sketchfab 3D 모델 링크를 넣으면 '3D 뷰어' 탭이 생깁니다






     },






  */






  works: [






    {






      id: "old-clock-workshop",






      category: "graduation",






      title: "낡은 시계공방",






      subtitle: "졸업작품 · Graduation Project",






      year: "",






      tools: [],






      description: "숲속을 걷던 소녀는 우연히 낡은 시계공방을 발견한다. 공방 곳곳을 탐험하며 오래된 시계들을 하나씩 작동시킨다. 모든 시계가 함께 울리는 순간, 공방 가득 따뜻한 종소리가 퍼진다.",






      cover: "assets/graduation-thumbnail.png",






      comparisons: [{"title": "창가 작업대", "final": "1.png", "wireframe": "wire-01.png"}, {"title": "작업실 책상", "final": "2.png", "wireframe": "wire-02-revised.png"}, {"title": "시계방 전경", "final": "3.png", "wireframe": "wire-03.png"}, {"title": "탁상시계 상세", "final": "4.png", "wireframe": "wire-04.png"}, {"title": "벽시계 전경", "final": "5.png", "wireframe": "wire-05.png"}],
      images: {






        final: ["1.png", "2.png", "3.png", "4.png", "5.png", "6.png"],






        wireframe: [{"src": "wire-01.png", "caption": "창가 작업대 · 와이어프레임"}, {"src": "wire-02-revised.png", "caption": "작업실 책상 · 와이어프레임"}, {"src": "wire-03.png", "caption": "시계방 전경 · 와이어프레임"}, {"src": "wire-04.png", "caption": "탁상시계 상세 · 와이어프레임"}, {"src": "wire-05.png", "caption": "벽시계 전경 · 와이어프레임"}],






        uv: [],






        texture: []






      },






      videos: [{ url: "https://www.youtube.com/watch?v=kRs-MbcIc2E", title: "낡은 시계공방 — 졸업작품 영상" }]






    }






  ]






};






