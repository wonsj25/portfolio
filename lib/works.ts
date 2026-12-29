export const TBD = '[확인 필요]'

/** 제출용 주소에서는 false. [확인 필요]가 붙은 줄과 칸을 숨긴다. (PRD C-3) */
export const showPending = process.env.NEXT_PUBLIC_SUBMIT !== '1'

/** 활용툴 로고. 받은 파일을 색과 모양 그대로 쓴다. */
export const TOOLS = {
  higgsfield: { name: '힉스필드', src: '/works/tool-higgsfield.png' },
  capcut: { name: '캡컷', src: '/works/tool-capcut.png' },
  premiere: { name: '프리미어 프로', src: '/works/tool-premiere.png' },
  photoshop: { name: '포토샵', src: '/works/tool-photoshop.png' },
  illustrator: { name: '일러스트레이터', src: '/works/tool-illustrator.png' },
  miricanvas: { name: '미리캔버스', src: '/works/tool-miricanvas.png' },
} as const
export type ToolId = keyof typeof TOOLS

export type Media = {
  /** 결과물을 나눠 보여줄 구역 이름. 적은 순서대로 나온다. 없으면 나누지 않는다 */
  section?: string
  label: string
  ratio: 'video' | 'square' | 'portrait' | 'landscape' | 'wide' | 'story' | 'cards'
  title?: string
  duration?: string
  tbd?: boolean
  /** public 폴더 기준 경로. .mp4면 영상으로, 나머지는 이미지로 표시된다. */
  src?: string
  poster?: string
  /** 재생 버튼의 세로 위치(%). 대표 화면의 글자를 가릴 때만 쓴다. 없으면 한가운데 */
  playAt?: number
  alt?: string
  /** 브랜드형에서 가로를 꽉 채울 사진 */
  span?: boolean
  /** 누르면 새 탭으로 여는 주소. 영상(.mp4)이면 화면 위의 ↗ 버튼에 연결된다 */
  href?: string
  /** 카드뉴스 표지를 나눌 칸 수. 없으면 3칸 */
  parts?: number
  /** 나눈 칸에 왼쪽부터 연결할 게시물 주소 */
  hrefs?: string[]
  /** 글마다 표지가 따로 있는 블로그. 정사각형 칸으로 보여준다 */
  covers?: { title: string; src: string; href: string }[]
}

export type Outcome = {
  headline: string
  caption?: string
  notes?: string[]
}

export type OrgLogo = {
  /** 없으면 alt를 글자로 보여준다 */
  src?: string
  alt: string
  /** 흰색 로고처럼 어두운 배경이 필요할 때 */
  dark?: boolean
}

export type Work = {
  slug: string
  org: string
  logo: OrgLogo
  title: string
  kind: string
  period: string
  award?: string
  /** 이 활동에서 쓴 프로그램 */
  tools: ToolId[]
  summary: string
  /** 하단 버튼과 경로에 쓸 이름. 없으면 title을 그대로 쓴다 */
  navName?: string
  /** 한 줄이 배열 한 칸. [확인 필요]가 든 줄은 제출할 때 숨는다. */
  task?: string[]
  role?: string[]
  intent?: string[]
  /** 결과물 설명 한 줄 */
  resultNote?: string
  media: Media[]
  /** null이면 성과 칸을 숨긴다 */
  outcome?: Outcome | null
  links?: { label: string; href: string }[]
}

export const works: Work[] = [
  {
    slug: 'hansol',
    org: '한솔그룹',
    logo: { src: '/works/logo-hansol.jpg', alt: '한솔그룹' },
    title: '한솔그룹 AI숏폼 공모전',
    kind: '개인 · AI 영상',
    period: '2026.09',
    award: '우수상(3위)',
    tools: ['higgsfield', 'capcut'],
    summary: '「한솔이 사라진다면?」 일상에서 한솔 제품이 하나씩 사라지는 상황을 그린 AI 숏폼 광고입니다. 기획부터 편집까지 혼자 완성했습니다.',
    task: [
      '한솔그룹의 브랜드 가치를 전하는 AI 숏폼을 만드는 과제였습니다.',
    ],
    role: [
      '기획, 대본, AI 이미지와 영상 제작, 내레이션, 편집을 모두 맡았습니다.',
      '캐릭터 모델 시트를 먼저 만들어 모든 장면에서 같은 인물로 보이게 했습니다.',
      '장면 이미지 22컷을 먼저 확정하고 영상으로 옮겨, 장면당 평균 2~3번 만에 원하는 컷을 얻었습니다.',
    ],
    intent: [
      '한솔 제품은 일상 곳곳에 있지만 의식하기 어렵습니다. 그래서 사라진 상황을 보여줘 필요성을 유쾌하게 전했습니다.',
      'AI 영상 특유의 어색함을 줄이려고 친근한 3D 클레이 화풍으로 통일했습니다.',
    ],
    media: [{ label: '영상', ratio: 'story', duration: '1:01', src: '/works/hansol.mp4', poster: '/works/hansol-title.jpg', playAt: 78.5 }],
    outcome: {
      headline: '우수상(3위)',
      caption: '아이디어와 AI 활용 능력을 함께 인정받았습니다.',
    },
  },
  {
    slug: 'lsmtron',
    org: 'LS엠트론',
    logo: { src: '/works/logo-lsmtron.svg', alt: 'LS엠트론' },
    title: 'LS트랙터 UGC 공모전',
    kind: '개인 · AI 영상',
    period: '2026.06',
    award: 'AI 우수상',
    tools: ['higgsfield', 'capcut'],
    summary: '「행복한 순간들」 트랙터와 함께한 가족의 순간을 담은 19초 AI 영상입니다.',
    task: [
      '‘LS트랙터와 함께하는 소중한 순간’을 주제로 한 UGC 공모전이었습니다.',
    ],
    role: [
      '기획부터 AI 이미지와 영상 제작, 편집까지 혼자 맡았습니다.',
    ],
    intent: [
      '트랙터를 농기계가 아니라 가족의 추억 속 한 장면으로 보여주고자 했습니다.',
    ],
    media: [{ label: '영상 16:9', ratio: 'video', duration: '0:19', src: '/works/lsmtron.mp4', poster: '/works/lsmtron.jpg' }],
    outcome: {
      headline: 'AI 우수상',
      caption: '접수작 233점 중 수상작 26편에 선정되었습니다.',
      notes: ['LS엠트론 공식 인스타그램에 게시되었습니다.'],
    },
    links: [{ label: '인스타그램에서 보기', href: 'https://www.instagram.com/p/DZmP_2GEil3/?img_index=6' }],
  },
  {
    slug: 'gochujang',
    org: '조원2동',
    logo: { src: '/works/gochujang-logo.jpg', alt: '주안말 고추장' },
    title: '조원2동 특화 고추장 브랜드 디자인',
    kind: '개인 · 브랜드 디자인',
    period: '2026.10',
    award: '수원시장상(1위)',
    tools: ['illustrator'],
    summary: '지역 특산품 ‘주안말 고추장’의 슬로건, 로고, 라벨을 만들었습니다. 실제 제품과 축제 부스에 쓰였습니다.',
    task: [
      '조원2동 특산품의 정체성과 전통을 현대적으로 보여줄 브랜드 디자인을 제안하는 과제였습니다.',
    ],
    role: [
      '슬로건 ‘조원2동 주민들의 햇살 담은 마음’을 기획했습니다.',
      '브랜드 로고와 용기 라벨 스티커를 디자인했습니다.',
    ],
    intent: [
      '주민들이 직접 담그고 나누는 정성을 장독대, 기와, 구름, 붓글씨로 단순하게 담았습니다.',
      '제품군이 늘어나도 이어 쓸 수 있도록 일관된 디자인 방향을 함께 제안했습니다.',
    ],
    media: [
      { label: '로고', ratio: 'square', src: '/works/gochujang-logo.jpg', alt: '주안말 고추장 로고' },
      { label: '라벨 스티커 디자인', ratio: 'square', src: '/works/gochujang-label.jpg', alt: '주안말 고추장 용기 라벨 스티커 디자인' },
      { label: '실제 제품 적용 사진', ratio: 'landscape', src: '/works/gochujang-product.jpg', alt: '라벨을 붙인 주안말 고추장 용기를 쌓아 둔 모습', span: true },
      { label: '축제 부스 현장 사진 (세로)', ratio: 'portrait', src: '/works/gochujang-booth-1.jpg', alt: '축제 부스에 세운 마을특화 고추장 프로젝트 배너' },
      { label: '축제 부스 현장 사진 (가로)', ratio: 'landscape', src: '/works/gochujang-booth-2.jpg', alt: '고추장 담그기 축제 부스 전경' },
      { label: '축제 부스 현장 사진 (가로)', ratio: 'landscape', src: '/works/gochujang-booth-3.jpg', alt: '주안말 고추장 현수막을 건 부스에서 체험하는 주민들' },
    ],
    outcome: {
      headline: '수원시장상(1위)',
      caption: '실제 제품 라벨과 지역 축제 홍보 부스에 적용되었습니다.',
    },
  },
  {
    slug: 'acentia',
    org: '아주대학교',
    logo: { src: '/works/acentia-logo.png', alt: 'ACENTIA' },
    title: '아주대 강의페어링 공모전',
    kind: '개인 · 브랜드 디자인',
    period: '2026.03~06',
    award: '최우수상(1위)',
    tools: ['higgsfield'],
    summary: '축제 브랜드 ACENTIA의 로고를 상황에 맞게 바꿔 쓰는 ‘플렉서블 아이덴티티’를 만들고, 설문으로 디자인 기준을 세웠습니다.',
    task: [
      '새 축제 브랜드 ACENTIA가 생겼지만, 축제만의 시각 정체성은 부족했습니다.',
    ],
    role: [
      '소비자행동론과 ‘생각의 예술적 표현’ 두 과목을 결합해 과제를 기획했습니다.',
      'AI로 심볼 시안 3종을 만들고, 재학생 38명 설문으로 어디까지 바꿔도 되는지 수치로 확인했습니다.',
    ],
    intent: [
      '학교 고유의 횃불 모양은 지키고, 글자와 바깥 요소는 축제에 맞게 바꿀 수 있게 했습니다.',
    ],
    resultNote: '심볼 시안 3종과 변형 예시, 굿즈 시안입니다. 시안과 굿즈 이미지는 생성형 AI로 만들었습니다.',
    media: [
      { label: '로고', ratio: 'square', src: '/works/acentia-logo.png', alt: 'ACENTIA 로고' },
      { label: '색 변형 예시', ratio: 'landscape', src: '/works/acentia-color.jpg', alt: 'ACENTIA 로고 색 변형 예시' },
      { label: '로고 시안 3종', ratio: 'wide', src: '/works/acentia-concepts.jpg', alt: '불꽃, 하트, 혜성 모양의 ACENTIA 로고 시안 3종', span: true },
      { label: '위치·글꼴 변형 예시', ratio: 'wide', src: '/works/acentia-type.jpg', alt: '심볼과 글자의 위치, 글꼴을 바꾼 ACENTIA 로고 예시', span: true },
      { label: '굿즈 시안', ratio: 'wide', src: '/works/acentia-goods.jpg', alt: 'ACENTIA 로고를 넣은 유니폼, 슬로건 타월, 응원봉 시안', span: true },
    ],
    outcome: {
      headline: '최우수상(1위)',
      caption: '설문 응답자의 86.8%가 로고를 상황에 맞게 바꾸는 데 찬성했습니다.',
      notes: ['52.6%는 불꽃 시안이 축제에 ‘매우 잘 어울린다’고 답했습니다.'],
    },
  },
  {
    slug: 'dreamkium',
    org: '현대건설',
    logo: { src: '/works/logo-dreamkium-full.png', alt: '꿈키움' },
    title: '현대건설 꿈키움 멘토링 서포터즈',
    kind: '서포터즈 팀(3인) · SNS 콘텐츠',
    period: '2026.03~11',
    tools: ['capcut', 'premiere', 'photoshop', 'miricanvas', 'illustrator'],
    summary: '현대건설 꿈키움 멘토링 12기의 활동 소식을 카드뉴스, 릴스, 블로그, 영상으로 만들어 공식 채널에 전했습니다.',
    task: [
      '꿈키움 멘토링의 활동 내용과 소식을 SNS로 알리는 일이었습니다.',
    ],
    role: [
      '3인 서포터즈 팀에서 카드뉴스 5세트, 릴스 2편, 블로그 글을 제작했습니다.',
      '수료식용 성과보고영상을 기획했습니다.',
    ],
    intent: [
      '릴스는 모이는 순간부터 활동, 인터뷰까지 순서대로 담아 현장을 따라가듯 볼 수 있게 했습니다.',
      '성과보고영상은 강의 예능 형식을 빌려, 멘토들이 칠판 앞에서 멘토링 경험을 강의하듯 들려주는 구성으로 만들었습니다.',
    ],
    media: [
      { section: '인스타그램 카드뉴스', label: 'SNS 콘텐츠', ratio: 'cards', title: '12기 오리엔테이션 카드뉴스', src: '/works/dreamkium-card-5.jpg', alt: '12기 오리엔테이션 카드뉴스 표지', parts: 2, hrefs: ['https://www.instagram.com/p/DXQwZqcAFpC/', 'https://www.instagram.com/p/DXQv9j5gL6P/'] },
      // 첫 칸 게시물 주소. 가운데와 오른쪽 칸의 주소를 받으면 두 번째, 세 번째를 바꾼다
      { section: '인스타그램 카드뉴스', label: 'SNS 콘텐츠', ratio: 'cards', title: '12기 발대식 카드뉴스', src: '/works/dreamkium-card-1.jpg', alt: '12기 발대식 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DXTgPH1gAaa/', 'https://www.instagram.com/p/DXTgPH1gAaa/', 'https://www.instagram.com/p/DXTgPH1gAaa/'] },
      { section: '인스타그램 카드뉴스', label: 'SNS 콘텐츠', ratio: 'cards', title: '5월의 진로 멘토링 카드뉴스', src: '/works/dreamkium-card-2.jpg', alt: '5월의 진로 멘토링 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DZmw_YfE90E/', 'https://www.instagram.com/p/DZmwlmqE2Ev/', 'https://www.instagram.com/p/DZmwb7RkyFD/'] },
      { section: '인스타그램 카드뉴스', label: 'SNS 콘텐츠', ratio: 'cards', title: '함께 꿈키움 day 카드뉴스', src: '/works/dreamkium-card-3.jpg', alt: '함께 꿈키움 day 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DeN8UEWE16L/', 'https://www.instagram.com/p/DeN8PGLkyKl/', 'https://www.instagram.com/p/DeN78OMEwZ3/'] },
      { section: '인스타그램 카드뉴스', label: 'SNS 콘텐츠', ratio: 'cards', title: '12기 수료식 카드뉴스', src: '/works/dreamkium-card-4.jpg', alt: '12기 수료식 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DgtlR21EtHM/', 'https://www.instagram.com/p/DgtlJGvkoxo/', 'https://www.instagram.com/p/DgtlAuGklx0/'] },
      { section: '인스타그램 릴스', label: '영상', ratio: 'story', title: '꿈키움 빌드업데이', duration: '2:44', src: '/works/dreamkium-buildup.mp4', poster: '/works/dreamkium-buildup.jpg', href: 'https://www.instagram.com/reel/Db2XoVUTtKJ/' },
      { section: '인스타그램 릴스', label: '영상', ratio: 'story', title: '대학생 멘토 MT', duration: '1:47', src: '/works/dreamkium-mt.mp4', poster: '/works/dreamkium-mt.jpg', href: 'https://www.instagram.com/reel/DdQbKHwzFgH/' },
      { section: '성과보고영상', label: '성과보고영상', ratio: 'video', title: '12기 성과보고영상(수료식용)', duration: '8:40', src: '/works/dreamkium-report.jpg', href: 'https://youtu.be/vyPN-oLm_pA' },
      {
        section: '블로그',
        label: '블로그',
        ratio: 'cards',
        covers: [
          { title: '연합활동 1차 꿈키움 미니 운동회', src: '/works/dreamkium-blog-2.jpg', href: 'https://blog.naver.com/dreammentoring/224292237849' },
          { title: '10월 학습&진로 멘토링', src: '/works/dreamkium-blog-8.jpg', href: 'https://blog.naver.com/dreammentoring/224477010285' },
        ],
      },
    ],
    outcome: null,
  },
  {
    slug: 'jobcenter',
    org: '아주대 대학일자리플러스센터',
    logo: { src: '/works/logo-jobcenter.png', alt: '아주대학교 대학일자리플러스센터' },
    title: '아주대 대학일자리플러스센터 서포터즈',
    kind: '서포터즈 · 롱폼 영상',
    period: '2026.03~06',
    tools: ['higgsfield', 'capcut', 'miricanvas'],
    summary: '센터의 취업 지원 제도를 롱폼 영상 4편으로 알리고, 행사 부스를 기획해 운영했습니다.',
    task: [
      '학생들이 잘 모르는 센터의 취업 지원 제도와 행사를 알리는 일이었습니다.',
    ],
    role: [
      '롱폼 영상 4편을 기획부터 AI 이미지와 음성 제작, 편집, 자막까지 맡았습니다.',
      '평면 캐릭터를 3D로 바꿔, 장면마다 모습이 달라지던 문제를 해결했습니다.',
      '행사 부스를 기획하고 운영했습니다.',
    ],
    intent: [
      '딱딱해지기 쉬운 제도 소개를 센터 캐릭터와 학교 마스코트의 대화, 유행하는 밈으로 쉽고 가볍게 풀었습니다.',
    ],
    media: [
      { label: '영상 16:9', ratio: 'video', title: '새로워진 학이통 U-chance 활용법', duration: '4:03', src: '/works/jobcenter-1.jpg', href: 'https://www.youtube.com/watch?v=K70oLJCboM4' },
      { label: '영상 16:9', ratio: 'video', title: '졸업생 특화 프로그램 소개', duration: '2:41', src: '/works/jobcenter-2.jpg', href: 'https://www.youtube.com/watch?v=E9xO6siv8eM' },
      { label: '영상 16:9', ratio: 'video', title: '비교과 필 무렵 현장 스케치', duration: '2:37', src: '/works/jobcenter-3.jpg', href: 'https://www.youtube.com/watch?v=8QBJoTjT3vc' },
      { label: '영상 16:9', ratio: 'video', title: '취뽀할 수 있도록 기도해드려요', duration: '1:54', src: '/works/jobcenter-4.jpg', href: 'https://www.youtube.com/watch?v=1XaIqZ_rKwc' },
    ],
    outcome: null,
  },
  {
    slug: 'academy',
    navName: '이안학원 디자이너',
    org: '학원',
    logo: { src: '/works/logo-ian-blue.png', alt: '이안학원' },
    title: '학원 디자이너',
    kind: '아르바이트 · 홍보물 디자인',
    period: '2025.08~현재',
    tools: ['illustrator', 'miricanvas'],
    summary: '학원의 온·오프라인 홍보물 디자인을 2025년 8월부터 맡고 있습니다.',
    task: [
      '학원의 강좌와 모집 소식을 배너, 현수막, 포스터로 알리는 일입니다.',
    ],
    role: [
      '온·오프라인 홍보물의 비주얼 콘텐츠 전반을 담당합니다.',
    ],
    intent: [
      '요청에 맞춰 눈에 띄게 디자인하되, 가독성과 정보 전달을 가장 먼저 고려했습니다.',
    ],
    media: [
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-1.jpg', alt: '학원 출입문에 붙인 강좌 홍보 배너 3종' },
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-2.jpg', alt: '중등국어 커리큘럼 현수막과 수능영어 배너' },
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-3.jpg', alt: '약식논술·인문수리논술 홍보 포스터' },
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-4.jpg', alt: '실전 수능반 모집 배너' },
    ],
    outcome: null,
  },
  {
    slug: 'library',
    org: '아주대학교 중앙도서관',
    logo: { src: '/works/logo-library.png', alt: '아주대학교 중앙도서관' },
    title: '중앙도서관 미디어아트 영상공모전',
    kind: '공모전 출품 · AI 영상',
    period: '2026.07',
    tools: ['higgsfield', 'premiere'],
    summary: '책 한 권이 펼쳐지며 바다와 우주, 구름 위 도서관으로 이어지는 43초 미디어월 영상입니다.',
    task: [
      '아주대학교 중앙도서관 미디어월을 위한 미디어아트 영상을 만드는 과제였습니다.',
    ],
    role: [
      '이야기 구성부터 AI 영상 제작, 편집까지 맡았습니다.',
    ],
    intent: [
      '‘책은 모든 것을 경험하게 해준다’는 메시지를 한 번의 여행으로 풀었습니다.',
      '책이 열리며 시작해 다시 책으로 끝나게 하고, 천천히 떠다니는 움직임으로 장면을 이었습니다.',
    ],
    media: [{ label: '영상', ratio: 'video', duration: '0:43', src: '/works/library.mp4', poster: '/works/library.jpg' }],
    outcome: null,
  },
]

export const profile = {
  name: '원서진',
  school: '아주대학교 경영학과',
  intro: 'AI 영상과 브랜드 디자인을 직접 기획하고 만듭니다.',
  tools: ['higgsfield', 'capcut', 'premiere', 'photoshop', 'illustrator', 'miricanvas'] as ToolId[],
}

export function getWork(slug: string) {
  const index = works.findIndex((w) => w.slug === slug)
  if (index === -1) return null
  return {
    work: works[index],
    index,
    prev: index > 0 ? works[index - 1] : null,
    next: index < works.length - 1 ? works[index + 1] : null,
  }
}

export const awardedWorks = works.filter((w) => w.award)
export const otherWorks = works.filter((w) => !w.award)

export const navNameOf = (w: Work) => w.navName ?? w.title
