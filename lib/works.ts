export const TBD = '[확인 필요]'

/** 제출용 주소에서는 false. [확인 필요]가 붙은 줄과 칸을 숨긴다. (PRD C-3) */
export const showPending = process.env.NEXT_PUBLIC_SUBMIT !== '1'

export type Media = {
  label: string
  ratio: 'video' | 'square' | 'portrait' | 'landscape' | 'wide' | 'story' | 'cards'
  title?: string
  duration?: string
  tbd?: boolean
  /** public 폴더 기준 경로. .mp4면 영상으로, 나머지는 이미지로 표시된다. */
  src?: string
  poster?: string
  alt?: string
  /** 브랜드형에서 가로를 꽉 채울 사진 */
  span?: boolean
  /** 누르면 새 탭으로 여는 주소 */
  href?: string
  /** 이어진 카드뉴스 표지를 같은 너비로 나눠 왼쪽부터 연결할 게시물 주소 */
  hrefs?: string[]
}

export type Outcome = {
  headline: string
  caption?: string
  notes?: string[]
}

export type OrgLogo = {
  src: string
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
  summary: string
  /** 작업표시줄에 쓰는 짧은 이름 */
  short: string
  /** 한 줄이 배열 한 칸. [확인 필요]가 든 줄은 제출할 때 숨는다. */
  task?: string[]
  role?: string[]
  intent?: string[]
  /** 결과물 설명 한 줄 */
  resultNote?: string
  media: Media[]
  outcome?: Outcome
  links?: { label: string; href: string }[]
}

export const works: Work[] = [
  {
    slug: 'hansol',
    short: '한솔',
    org: '한솔그룹',
    logo: { src: '/works/logo-hansol.jpg', alt: '한솔그룹' },
    title: '한솔그룹 AI숏폼 공모전',
    kind: '개인 · AI 영상',
    period: '2026.09',
    award: '우수상(3위)',
    summary: '「한솔이 사라진다면?」 일상에서 한솔 제품이 하나씩 사라지는 설정의 AI 영상이다.',
    role: ['개인 작업이다.', `세부 작업 범위 ${TBD}`],
    media: [{ label: '영상', ratio: 'story', duration: '1:01', src: '/works/hansol.mp4', poster: '/works/hansol.jpg' }],
    outcome: { headline: '우수상(3위)' },
  },
  {
    slug: 'lsmtron',
    short: 'LS엠트론',
    org: 'LS엠트론',
    logo: { src: '/works/logo-lsmtron.svg', alt: 'LS엠트론' },
    title: 'LS엠트론 AI영상 공모전',
    kind: '개인 · AI 영상',
    period: '2026.06',
    award: 'AI 우수상',
    summary: '「행복한 순간들」 트랙터와 함께한 가족의 순간을 담은 19초 AI 영상이다.',
    task: ['LS트랙터와 함께하는 UGC 공모전에 낼 AI영상을 만드는 일이었다.'],
    role: ['개인 작업이다.', `세부 작업 범위 ${TBD}`],
    intent: [`누구에게, 왜 이렇게 만들었는지 ${TBD}`],
    resultNote: 'AI 영상 「행복한 순간들」. 세 장면을 필름 화면으로 보여주고 즉석사진 세 장으로 마무리한다.',
    media: [{ label: '영상 16:9', ratio: 'video', duration: '0:19', src: '/works/lsmtron.mp4', poster: '/works/lsmtron.jpg' }],
    outcome: {
      headline: '26 / 233',
      caption: '접수작 233점 중 수상작 26편에 선정',
      notes: ['LS엠트론 공식 인스타그램에 게시'],
    },
    links: [{ label: '인스타그램에서 보기', href: 'https://www.instagram.com/p/DZmP_2GEil3/?img_index=6' }],
  },
  {
    slug: 'gochujang',
    short: '주안말 고추장',
    org: '조원2동',
    logo: { src: '/works/gochujang-logo.jpg', alt: '주안말 고추장' },
    title: '조원2동 특화 고추장 브랜드 디자인',
    kind: '개인 · 브랜드 디자인',
    period: '2026.10',
    award: '수원시장상(1위)',
    summary: "'주안말 고추장'의 로고와 라벨 스티커를 디자인했다. 실제 제품과 축제 부스에 쓰였다.",
    task: ['조원2동 특화 고추장의 브랜드를 디자인하는 일이었다.'],
    role: ['개인 작업이다.', '브랜드 로고와 용기 라벨 스티커를 디자인했다.'],
    intent: ['주민들이 직접 고추장을 담그고 나누는 정성을 장독대, 기와, 구름, 붓글씨로 단순하게 보여주려 했다.'],
    resultNote: '로고와 용기 라벨 스티커. 슬로건은 ‘조원2동 주민들의 햇살 담은 마음’이다.',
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
      notes: ['실제 제품 라벨과 축제 부스에 적용'],
    },
  },
  {
    slug: 'acentia',
    short: 'ACENTIA',
    org: '아주대학교',
    logo: { src: '/works/acentia-logo.png', alt: 'ACENTIA' },
    title: '아주대 강의페어링 공모전',
    kind: '개인 · 브랜드 디자인',
    period: '2026.03~06',
    award: '최우수상(1위)',
    summary:
      '축제 브랜드 ACENTIA의 플렉서블 아이덴티티를 만들고, 설문을 바탕으로 디자인 가이드라인을 정리했다.',
    role: ['개인 작업이다.', `세부 작업 범위 ${TBD}`],
    media: [
      { label: '로고', ratio: 'square', src: '/works/acentia-logo.png', alt: 'ACENTIA 로고' },
      { label: '디자인', ratio: 'square', tbd: true },
      { label: '실제 적용 사진', ratio: 'wide', tbd: true, span: true },
      { label: '현장 사진 (세로)', ratio: 'portrait', tbd: true },
      { label: '현장 사진 (가로)', ratio: 'landscape', tbd: true },
      { label: '현장 사진 (가로)', ratio: 'landscape', tbd: true },
    ],
    outcome: { headline: '최우수상(1위)' },
  },
  {
    slug: 'dreamkium',
    short: '꿈키움',
    org: '현대건설',
    logo: { src: '/works/logo-dreamkium-full.png', alt: '꿈키움' },
    title: '현대건설 꿈키움 멘토링 서포터즈',
    kind: '서포터즈 팀(3인) · SNS 콘텐츠',
    period: '2026.03~11',
    summary: '서포터즈 팀에서 활동 소식을 SNS 콘텐츠로 만들었다.',
    role: ['팀이 한 일: 활동 소식을 SNS 콘텐츠로 만들었다.', `내가 맡은 일: ${TBD}`],
    media: [
      { label: 'SNS 콘텐츠', ratio: 'cards', title: '12기 발대식 카드뉴스', src: '/works/dreamkium-card-1.jpg', alt: '12기 발대식 카드뉴스 표지' },
      { label: 'SNS 콘텐츠', ratio: 'cards', title: '5월의 진로 멘토링 카드뉴스', src: '/works/dreamkium-card-2.jpg', alt: '5월의 진로 멘토링 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DZmw_YfE90E/', 'https://www.instagram.com/p/DZmwlmqE2Ev/', 'https://www.instagram.com/p/DZmwb7RkyFD/'] },
      { label: 'SNS 콘텐츠', ratio: 'cards', title: '함께 꿈키움 day 카드뉴스', src: '/works/dreamkium-card-3.jpg', alt: '함께 꿈키움 day 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DeN8UEWE16L/', 'https://www.instagram.com/p/DeN8PGLkyKl/', 'https://www.instagram.com/p/DeN78OMEwZ3/'] },
      { label: 'SNS 콘텐츠', ratio: 'cards', title: '12기 수료식 카드뉴스', src: '/works/dreamkium-card-4.jpg', alt: '12기 수료식 카드뉴스 표지', hrefs: ['https://www.instagram.com/p/DgtlR21EtHM/', 'https://www.instagram.com/p/DgtlJGvkoxo/', 'https://www.instagram.com/p/DgtlAuGklx0/'] },
      { label: '영상', ratio: 'story', title: '꿈키움 빌드업데이', duration: '2:44', src: '/works/dreamkium-buildup.mp4', poster: '/works/dreamkium-buildup.jpg' },
      { label: '영상', ratio: 'story', title: '대학생 멘토 MT', duration: '1:47', src: '/works/dreamkium-mt.mp4', poster: '/works/dreamkium-mt.jpg' },
    ],
    links: [
      { label: '발대식·오리엔테이션 게시물 1', href: 'https://www.instagram.com/p/DXQwZqcAFpC/' },
      { label: '발대식·오리엔테이션 게시물 2', href: 'https://www.instagram.com/p/DXQv9j5gL6P/' },
      { label: '릴스: 디에이치 갤러리 탐방', href: 'https://www.instagram.com/reel/Db2XoVUTtKJ/' },
      { label: '릴스: 대학생 멘토 MT', href: 'https://www.instagram.com/reel/DdQbKHwzFgH/' },
      { label: '블로그: 5월 진로 멘토링', href: 'https://blog.naver.com/dreammentoring/224311779113' },
      { label: '블로그: 10월 학습&진로 멘토링', href: 'https://blog.naver.com/dreammentoring/224477010285' },
      { label: '인스타그램 @dream_mentoring', href: 'https://www.instagram.com/dream_mentoring/' },
    ],
  },
  {
    slug: 'jobcenter',
    short: '일자리플러스센터',
    org: '아주대 대학일자리플러스센터',
    logo: { src: '/works/logo-jobcenter.png', alt: '아주대학교 대학일자리플러스센터' },
    title: '아주대 대학일자리플러스센터 서포터즈',
    kind: '서포터즈 · 롱폼 영상',
    period: '2026.03~06',
    summary: '센터 소식을 롱폼 영상으로 만들고, 행사 부스를 기획해 실행했다.',
    role: ['롱폼 영상 4편을 만들었다.', '행사 부스를 기획해 실행했다.'],
    media: [
      { label: '영상 16:9', ratio: 'video', title: '새로워진 학이통 U-chance 활용법', duration: '4:03', src: '/works/jobcenter-1.jpg', href: 'https://www.youtube.com/watch?v=K70oLJCboM4' },
      { label: '영상 16:9', ratio: 'video', title: '졸업생 특화 프로그램 소개', duration: '2:41', src: '/works/jobcenter-2.jpg', href: 'https://www.youtube.com/watch?v=E9xO6siv8eM' },
      { label: '영상 16:9', ratio: 'video', title: '비교과 필 무렵 현장 스케치', duration: '2:37', src: '/works/jobcenter-3.jpg', href: 'https://www.youtube.com/watch?v=8QBJoTjT3vc' },
      { label: '영상 16:9', ratio: 'video', title: '취뽀할 수 있도록 기도해드려요', duration: '1:54', src: '/works/jobcenter-4.jpg', href: 'https://www.youtube.com/watch?v=1XaIqZ_rKwc' },
    ],
    outcome: { headline: '센터 공식 유튜브에 게시' },
  },
  {
    slug: 'academy',
    short: '이안학원',
    org: '학원',
    logo: { src: '/works/logo-ian.png', alt: '이안학원', dark: true },
    title: '학원 디자이너',
    kind: '아르바이트 · 홍보물 디자인',
    period: '2025.08~현재',
    summary: '학원의 온·오프라인 홍보물 비주얼 콘텐츠 전반을 담당하고 있다.',
    role: ['학원의 온·오프라인 홍보물 비주얼 콘텐츠 전반을 맡고 있다.'],
    media: [
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-1.jpg', alt: '학원 출입문에 붙인 강좌 홍보 배너 3종' },
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-2.jpg', alt: '중등국어 커리큘럼 현수막과 수능영어 배너' },
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-3.jpg', alt: '약식논술·인문수리논술 홍보 포스터' },
      { label: '홍보물 이미지', ratio: 'landscape', src: '/works/academy-4.jpg', alt: '실전 수능반 모집 배너' },
    ],
  },
]

export const profile = {
  name: '원서진',
  school: '아주대 경영학과',
  year: '4학년',
  intro: null as string | null,
  email: null as string | null,
  tools: null as string | null,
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
