export type NavItem = { label: string; href: `#${string}` }
export type Strength = { number: string; title: string }
export type ProfileRow = { number: string; label: string; lines: string[] }
export type Project = {
  number: string
  category: string
  title: string
  summary: string
  role: string
  outcome?: string
  note?: string
  story?: Array<{ label: string; text: string }>
  href?: string
  cta?: string
  theme: 'blue' | 'green' | 'red' | 'violet' | 'amber'
  mediaFit?: 'contain' | 'cover'
  mediaLayout?: 'landscape'
  images: Array<{ src: string; alt: string }>
}
export type Experience = {
  title: string
  context: string
  highlights: string[]
  link?: { href: string; label: string }
}

export const navItems: NavItem[] = [
  { label: '이력서', href: '#experience' },
  { label: '소개', href: '#about' },
  { label: '제작 역량', href: '#profile' },
  { label: '프로젝트', href: '#projects' },
]

export const strengths: Strength[] = [
  { number: '01', title: '사용자의 필요에서 시작하는 기획' },
  { number: '02', title: '그래픽 도구로 완성하는 이미지' },
  { number: '03', title: 'Figma에서 웹으로 이어지는 화면 설계' },
  { number: '04', title: '배우고 수정하며 끝까지 만드는 실행력' },
]

export const profileRows: ProfileRow[] = [
  {
    number: '01', label: '그래픽 디자인',
    lines: ['Photoshop / Illustrator', '콘텐츠 관련 교육과 자격 취득 과정에서 이미지 제작 도구 활용', '컴퓨터그래픽스운용기능사 / GTQ 일러스트 2급'],
  },
  {
    number: '02', label: '화면 설계',
    lines: ['Figma / 웹 UI 디자인', '교육 서비스 프로토타입 기획과 화면 설계', '카페 탐색 웹사이트의 UI 디자인과 구현'],
  },
  {
    number: '03', label: 'AI 활용과 구현',
    lines: ['ChatGPT / Codex', '생성형 모델을 활용한 이미지 제작', '프롬프트를 구체화하고 결과를 확인하며 웹 프로토타입 수정'],
  },
  {
    number: '04', label: '기획과 전달',
    lines: ['PowerPoint / Excel', '기획 내용의 문서화와 발표 자료 구성', '팀 프로젝트의 자료 조사와 수익 시나리오 계산'],
  },
]

export const projects: Project[] = [
  {
    number: '01', category: 'WEB DESIGN / AI PROTOTYPING', title: 'KINGO SPOT',
    summary: '카페에 도착하기 전, 내 목적에 맞는 공간을 찾을 수 있도록.',
    role: '서비스 기획 / UI 디자인 / AI를 활용한 웹 구현과 수정',
    outcome: '주변 7개 카페와 스터디카페를 탐색하는 웹 프로토타입 제작 및 배포',
    note: '혼잡도와 추천 점수는 기능 시연용 예시 데이터입니다.',
    href: 'https://kingospot-rnwr.vercel.app/#intro', cta: '프로토타입 보기', theme: 'green', mediaFit: 'contain',
    images: [
      { src: '/assets/kingo/intro.png', alt: 'KINGO SPOT 웹 프로토타입 첫 화면' },
      { src: '/assets/kingo/purpose.png', alt: 'KINGO SPOT 방문 목적 선택 화면' },
      { src: '/assets/kingo/recommendation.png', alt: 'KINGO SPOT 예시 데이터 기반 추천 결과 화면' },
    ],
    story: [
      { label: '왜 만들었는가', text: '주변에 카페는 많지만 막상 방문하면 자리가 꽉 차 있는 경우가 많았습니다. 방문 전에 공간 정보를 비교하고, 공부나 팀플 등 목적에 맞게 선택하도록 돕고 싶었습니다.' },
      { label: '어떻게 풀었는가', text: '방문 목적을 선택하면 공간을 추천하는 흐름을 기획하고 UI를 직접 디자인했습니다. 처음에는 프롬프트 작성과 수정 요청이 어려웠지만, 독학과 온라인 강의를 통해 요청을 구체화하며 화면을 완성했습니다.' },
      { label: '무엇을 만들었는가', text: '목적 선택부터 추천 결과 확인까지 체험할 수 있는 웹 프로토타입을 배포했습니다. 아이디어를 설명하는 데서 나아가 직접 조작할 수 있는 화면으로 구현한 작업입니다.' },
    ],
  },
  {
    number: '02', category: 'UX/UI / EDUCATION SERVICE', title: 'HAND IN HAND',
    summary: '고령층이 디지털 환경에서 배우고, 사람과 연결될 수 있도록.',
    role: '팀장 / 서비스 기획 / UX/UI 설계 / Figma 프로토타입 / 발표',
    outcome: '제8회 글로벌 미래교육디자인 공모전 예비결선 진출',
    note: '아래 이미지는 한국 예선전 입선 증빙입니다.',
    theme: 'blue', mediaFit: 'contain',
    images: [{ src: '/assets/hand-in-hand/korea-award.jpg', alt: 'HAND IN HAND 팀의 글로벌 미래 교육 디자인 대회 한국 예선전 입선 증빙' }],
    story: [
      { label: '사용자의 필요', text: '고령층의 디지털 소외와 사회적 고립 문제에 주목했습니다. 디지털 기기 사용을 배우는 경험과 정서적 연결을 하나의 서비스에서 지원하고자 했습니다.' },
      { label: '나의 기여', text: '팀장으로 서비스 기획과 UX/UI 설계에 참여하고 Figma로 프로토타입을 구성했습니다. 1:1 연결, 커뮤니티, AI 소통 기능을 중심으로 아이디어를 화면에 구체화하고 발표했습니다.' },
      { label: '작업의 의미', text: '누가 사용하는지에 따라 필요한 정보와 화면의 구성이 달라진다는 점을 고민한 작업입니다. 팀의 아이디어를 시각적인 결과물로 정리하는 경험을 쌓았습니다.' },
    ],
  },
  {
    number: '03', category: 'BRAND CONTENT / STRATEGY PROPOSAL', title: 'BALLON DE PARIS',
    summary: '하이엔드 스피커의 매력을 소비자가 공유하고 싶은 장면으로.',
    role: '중국 시장 조사 / 제품 포지셔닝 제안 / 브랜드 메시지와 콘텐츠 전략 기획',
    outcome: '중국 소비자를 대상으로 한 제품 포지셔닝과 샤오홍슈 콘텐츠 전략 제안',
    note: '수업에서 진행한 브랜드 전략 제안 프로젝트입니다.',
    theme: 'violet', images: [],
    story: [
      { label: '어떤 고민을 했는가', text: '하이엔드 스피커를 중국 소비자에게 어떤 장면과 메시지로 소개할지 고민했습니다. 제품이 사용되는 상황과 소비자가 공유하고 싶은 경험에 주목했습니다.' },
      { label: '나의 기여', text: '중국 시장의 소비 맥락을 조사하고, 스피커를 소셜 모임을 연출하는 오브제로 포지셔닝하는 방향을 제안했습니다. 사용 장면을 바탕으로 브랜드 메시지와 참여 방식을 기획했습니다.' },
      { label: '무엇으로 정리했는가', text: '조사 내용을 제품 포지셔닝과 샤오홍슈 콘텐츠 전략으로 구체화했습니다. 제품의 매력을 소비자가 이해하고 공유할 수 있는 콘텐츠 방향으로 연결한 기획입니다.' },
    ],
  },
  {
    number: '04', category: 'RESEARCH / EXPERIENCE PLANNING', title: 'STARFIELD SUWON',
    summary: '방문자의 동선과 참여를 연결하는 팝업 공간 기획.',
    role: '팀 프로젝트 자료 조사 / 수익 계산 모델 / 기획 고도화',
    outcome: '고객 동선과 참여 전환을 고려한 팝업 클러스터 전략 제안',
    note: '팀 기획안의 전략 화면입니다. 수익 계산은 가정에 따른 시나리오로 진행했습니다.',
    theme: 'red', mediaFit: 'contain', mediaLayout: 'landscape',
    images: [
      { src: '/assets/starfield/strategy.png', alt: '스타필드 수원 팀 기획안의 팝업 클러스터 전략' },
    ],
    story: [
      { label: '기획의 질문', text: '팝업 공간을 방문하는 경험이 참여와 구매로 이어지려면 무엇이 필요할지 고민했습니다. 고객의 이동과 참여 과정을 중심으로 기획 방향을 정리했습니다.' },
      { label: '나의 기여', text: '관련 자료를 조사하고 방문객과 참여율 등 가정을 바탕으로 수익을 계산했습니다. 팀원들과 함께 근거를 검토하며 기획안을 구체화했습니다.' },
      { label: '콘텐츠로의 연결', text: '사용자가 어떤 맥락에서 정보를 만나고 행동하는지 생각하는 연습이었습니다. 기획의 근거를 정리하고 전달하는 역량을 보여주는 보조 프로젝트입니다.' },
    ],
  },
  {
    number: '05', category: '1학년 공동 기말 과제 / 영상 제작', title: '학교 홍보영상',
    summary: '서울과 수원 두 캠퍼스를 담은 1학년 공동 기말 과제.',
    role: '팀장 / 스토리라인 기획 / 촬영 / 역할 분담과 제작 일정 조율 / 발표',
    outcome: '1학년 공동 기말 과제 1위',
    theme: 'amber', images: [],
    story: [
      { label: '과제의 방향', text: '학교를 소개하는 1학년 공동 기말 과제로 팀원들과 홍보영상을 제작했습니다. 학교의 모습을 더 폭넓게 담기 위해 서울과 수원 두 캠퍼스를 함께 촬영하기로 했습니다.' },
      { label: '나의 기여', text: '팀장으로서 두 캠퍼스의 장면을 연결하는 스토리라인을 기획하고, 팀원들의 촬영과 편집 역할 및 제작 일정을 조율했습니다. 수원캠퍼스에 직접 방문해 촬영하고 팀원들과 영상을 완성했습니다.' },
      { label: '과제 결과', text: '최종 발표에서 영상의 기획 의도와 제작 과정을 설명했고, 1학년 공동 기말 과제에서 1위를 했습니다. 팀원들과 하나의 콘텐츠를 완성하는 과정에서 협업과 일정 조율을 경험했습니다.' },
    ],
  },
]

export const experiences: Experience[] = [
  {
    title: '인스타그램 성경극장 기획 및 운영',
    context: '개인 채널 / 2026년 10월 14일 첫 게시',
    highlights: [
      '팔로워 0명에서 7,655명까지 성장',
      '최근 30일 조회수 120만 4천 회 (2026년 11월 29일 기준)',
      '한국어 숏폼 주제 선정, 대본 작성, 음성 제작, 편집 및 게시 전담',
      '게시물 68개의 조회, 공유, 팔로우 데이터를 비교해 후속 주제와 성과 지표 정리',
      '시행착오를 GitHub 문서로 기록하고 대본과 프롬프트를 개선해 반복 제작 과정 자동화',
    ],
    link: { href: 'https://www.instagram.com/dabin.0810/', label: '성경극장 채널 보기' },
  },
  {
    title: '제8회 한국어교육 크리에이터 공모전 대상',
    context: '경희사이버대학교 한국어문화학부 / 2026년 11월',
    highlights: [
      '대상 수상작 받침은 어디로 갔을까? (영상 5편 출품)',
      '전체 응모자 57명, 출품작 98편',
      '글자는 그대로 두고 소리 그림자만 움직여 받침의 연음을 보여 주는 한국어 교육 영상 기획',
      '대본, Three.js 기반 3D 애니메이션, 한영 자막 및 음향 제작',
    ],
  },
  {
    title: '한중 청년 AI 숏폼 영상 공모전 우수상 2편',
    context: '주한중국대사관 및 아주미디어그룹 / 2026년 11월',
    highlights: [
      '800여 편이 출품된 공모전에서 서복의 임무와 월세 외에로 우수상 수상',
      '개인작 서복의 임무 기획 및 AI 영상 제작',
      '팀작 월세 외에 아이디어 제안, 기획, 대본 및 AI 영상 제작 전담 (2인 팀, 팀원은 편집 담당)',
    ],
  },
  {
    title: '송도 중식당 실크로드 온라인 마케팅',
    context: '가족 운영 매장 / 2025년 11월 본인 명의 사업자 등록',
    highlights: [
      '네이버 플레이스, 배달 플랫폼, SNS 운영 및 외부 협력사 소통',
      '전체 메뉴의 배달용 음식 이미지를 생성형 AI로 제작',
      '분기별 홍보 포스터 제작 및 매장 배너 약 10종 디자인',
    ],
  },
  {
    title: '한국 웹소설 중국어 현지화',
    context: '하이브마인드 / 오로라 번역 서포터즈 1기 / 진행 중',
    highlights: [
      '한국어 원문 10만 자 이상 분량의 웹소설 1편 중국어 현지화',
      'AI 초벌 번역 비교 및 검수, 중국 웹소설 독자에 맞춘 인물별 말투와 호칭 정리',
      '주요 수정 사항과 표현 선택 근거를 한국어로 기록',
    ],
  },
  {
    title: 'BALLON DE PARIS 중국 시장 전략',
    context: '성균관대학교 수업 프로젝트 / 2025년',
    highlights: [
      '샤오홍슈에서 스피커 경쟁 제품 관련 사례 약 50건 조사',
      '모임 공간을 꾸미는 프리미엄 스피커로 제품 포지셔닝 제안',
      '쇼룸과 인플루언서 콘텐츠를 연계한 샤오홍슈 홍보 전략 기획',
    ],
  },
  {
    title: '스타필드 수원 팝업 클러스터 기획',
    context: '성균관대학교 캡스톤 팀 프로젝트 / 2026년',
    highlights: [
      '팀 조사에서 입점 점주 10명과 지인 20명 인터뷰',
      '이동 동선에 있는 체험에는 참여 의향이 높고 대기와 우회 동선은 참여를 낮춘다는 점 파악',
      '팝업 방문 후 QR 코드로 관련 상품과 기존 매장을 추천하는 방식 제안',
    ],
  },
  {
    title: '글로벌 AI 문화유산 환수 홍보대사 1기',
    context: '사이버외교사절단 반크 / 2026년 11월부터',
    highlights: ['홍보대사 1기 선발 및 활동 중'],
  },
]

export const portfolio = {
  identity: {
    nameKo: '손다빈', nameEn: 'SUN DUOBIN',
    positioning: '사용자의 필요를 읽고, 화면과 콘텐츠로 만듭니다.',
    status: 'GRAPHIC DESIGN / UX/UI / AI PROTOTYPING',
    about: '안녕하세요. 필요한 정보를 이해하기 쉬운 화면과 이미지로 만드는 손다빈입니다. Photoshop과 Illustrator로 이미지 제작의 기초를 익히고, Figma와 생성형 AI를 활용해 아이디어를 프로토타입으로 발전시켜 왔습니다. 어떤 사람이 무엇을 필요로 하는지 먼저 고민하고, 낯선 도구도 배우고 수정하며 결과물을 완성합니다.',
  },
  navItems, strengths, profileRows, projects, experiences,
}
