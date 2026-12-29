# 원서진 포트폴리오 사이트 수정 PRD

콘텐츠 마케팅 인턴 지원용 사이트다. 인사담당자가 1분 안에 무엇을 만들었고, 어떤 역할을 했고, 결과가 어땠는지 알게 한다.

- 이 폴더의 지금 코드(Next.js)를 고친다. 디자인과 동작은 유지하고 아래에 적힌 것만 바꾼다.
- 4번의 문장은 글자 그대로 쓴다. 새로 지어내거나 덧붙이지 않는다.
- 예전 PRD와 다르면 이 문서를 따른다.

## 1. 바꿀 것

1. **문장:** 모든 활동 문장을 4번의 `~합니다`체 문장으로 바꾼다.
2. **연락처:** 연락처 칸을 완전히 없앤다. 이메일도 화면에서 뺀다.
3. **미디어월:** 연락처가 있던 자리에 중앙도서관 미디어아트 영상공모전 카드를 넣는다. 활동은 모두 8개가 된다.
4. **신분증 카드:** 이름, 소속, 활용툴 6개(로고와 이름)만 넣는다. 학년과 활동·수상 개수는 뺀다.
5. **상세 창:** 한 줄 요약 바로 아래에 `활용툴 :`과 그 활동에서 쓴 프로그램 로고를 보여준다. 활동 8개 모두 같은 자리다.
6. **꿈키움:** 결과물에 수료식용 성과보고영상을 넣는다.
7. **창 제목:** 개수 없이 `수상`, `활동·경력`으로 적는다.

## 2. 파일별 작업

| 파일 | 할 일 |
| --- | --- |
| `lib/works.ts` | 4번 문장으로 교체. `TOOLS`와 활동별 `tools` 추가. `library` 활동을 맨 뒤에 추가. `profile`에서 `year`, `email`을 빼고 `school`은 `아주대학교 경영학과`, `intro`는 3번 문장으로 |
| `app/page.tsx` | `ContactCard`와 창 제목의 개수를 뺀다 |
| `components/aero/contact-card.tsx` | 삭제. `globals.css`의 `.contact` 스타일도 삭제 |
| `components/aero/parts.tsx` | `ToolList` 추가. 로고 파일이 없으면 `LogoBox`가 이름을 글자(`.logo-text`)로 보여준다 |
| `components/aero/pass.tsx` | 학년과 수록 줄을 빼고 활용툴을 넣는다. 맨 아래 영문 띠는 한 줄로 줄인다 |
| `app/work/[slug]/page.tsx` | `info-summary` 바로 아래에 `ToolList`를 넣는다 |
| `components/aero/results.tsx` | `outcome`이 `null`이면 성과 칸을 숨긴다 |
| `app/layout.tsx` | 설명 문구의 `작업 7개`를 `작업 8개`로 |

## 3. 화면 문구

- 이름: 원서진
- 한 줄 소개: AI 영상과 브랜드 디자인을 직접 기획하고 만듭니다.
- 소속: 아주대학교 경영학과
- 활용툴: 힉스필드, 캡컷, 프리미어 프로, 포토샵, 일러스트레이터, 미리캔버스

## 4. 활동 8개 (사이트 순서)

1~4번은 `수상` 창, 5~8번은 `활동·경력` 창에 넣는다. 결과물 이미지, 영상, 링크는 지금 코드에 있는 것을 그대로 쓴다.

### 1. 한솔그룹 AI숏폼 공모전 (`hansol`)

- 표기: 개인 · AI 영상 / 2026.09 / 우수상(3위)
- 활용툴: 힉스필드, 캡컷
- 한 줄 요약: 「한솔이 사라진다면?」 일상에서 한솔 제품이 하나씩 사라지는 상황을 그린 AI 숏폼 광고입니다. 기획부터 편집까지 혼자 완성했습니다.
- 과제
  - 한솔그룹의 브랜드 가치를 전하는 AI 숏폼을 만드는 과제였습니다.
- 내 역할
  - 기획, 대본, AI 이미지와 영상 제작, 내레이션, 편집을 모두 맡았습니다.
  - 캐릭터 모델 시트를 먼저 만들어 모든 장면에서 같은 인물로 보이게 했습니다.
  - 장면 이미지 22컷을 먼저 확정하고 영상으로 옮겨, 장면당 평균 2~3번 만에 원하는 컷을 얻었습니다.
- 의도
  - 한솔 제품은 일상 곳곳에 있지만 의식하기 어렵습니다. 그래서 사라진 상황을 보여줘 필요성을 유쾌하게 전했습니다.
  - AI 영상 특유의 어색함을 줄이려고 친근한 3D 클레이 화풍으로 통일했습니다.
- 성과: 우수상(3위) / 아이디어와 AI 활용 능력을 함께 인정받았습니다.

### 2. LS트랙터 UGC 공모전 (`lsmtron`)

- 표기: 개인 · AI 영상 / 2026.06 / AI 우수상
- 활용툴: 힉스필드, 캡컷
- 한 줄 요약: 「행복한 순간들」 트랙터와 함께한 가족의 순간을 담은 19초 AI 영상입니다.
- 과제
  - ‘LS트랙터와 함께하는 소중한 순간’을 주제로 한 UGC 공모전이었습니다.
- 내 역할
  - 기획부터 AI 이미지와 영상 제작, 편집까지 혼자 맡았습니다.
- 의도
  - 트랙터를 농기계가 아니라 가족의 추억 속 한 장면으로 보여주고자 했습니다.
- 결과물 설명: 세 장면을 필름 화면으로 보여주고, 즉석사진 세 장으로 마무리했습니다.
- 성과: AI 우수상 / 접수작 233점 중 수상작 26편에 선정되었습니다. / LS엠트론 공식 인스타그램에 게시되었습니다.

### 3. 조원2동 특화 고추장 브랜드 디자인 (`gochujang`)

- 표기: 개인 · 브랜드 디자인 / 2026.10 / 수원시장상(1위)
- 활용툴: 일러스트레이터
- 한 줄 요약: 지역 특산품 ‘주안말 고추장’의 슬로건, 로고, 라벨을 만들었습니다. 실제 제품과 축제 부스에 쓰였습니다.
- 과제
  - 조원2동 특산품의 정체성과 전통을 현대적으로 보여줄 브랜드 디자인을 제안하는 과제였습니다.
- 내 역할
  - 슬로건 ‘조원2동 주민들의 햇살 담은 마음’을 기획했습니다.
  - 브랜드 로고와 용기 라벨 스티커를 디자인했습니다.
- 의도
  - 주민들이 직접 담그고 나누는 정성을 장독대, 기와, 구름, 붓글씨로 단순하게 담았습니다.
  - 제품군이 늘어나도 이어 쓸 수 있도록 일관된 디자인 방향을 함께 제안했습니다.
- 성과: 수원시장상(1위) / 실제 제품 라벨과 지역 축제 홍보 부스에 적용되었습니다.

### 4. 아주대 강의페어링 공모전 (`acentia`)

- 표기: 개인 · 브랜드 디자인 / 2026.03~06 / 최우수상(1위)
- 활용툴: 힉스필드
- 한 줄 요약: 축제 브랜드 ACENTIA의 로고를 상황에 맞게 바꿔 쓰는 ‘플렉서블 아이덴티티’를 만들고, 설문으로 디자인 기준을 세웠습니다.
- 과제
  - 새 축제 브랜드 ACENTIA가 생겼지만, 축제만의 시각 정체성은 부족했습니다.
- 내 역할
  - 소비자행동론과 ‘생각의 예술적 표현’ 두 과목을 결합해 과제를 기획했습니다.
  - AI로 심볼 시안 3종을 만들고, 재학생 38명 설문으로 어디까지 바꿔도 되는지 수치로 확인했습니다.
- 의도
  - 학교 고유의 횃불 모양은 지키고, 글자와 바깥 요소는 축제에 맞게 바꿀 수 있게 했습니다.
- 결과물 설명: 심볼 시안 3종과 변형 예시, 굿즈 시안입니다. 시안과 굿즈 이미지는 생성형 AI로 만들었습니다.
- 성과: 최우수상(1위) / 설문 응답자의 86.8%가 로고를 상황에 맞게 바꾸는 데 찬성했습니다. / 52.6%는 불꽃 시안이 축제에 ‘매우 잘 어울린다’고 답했습니다.

### 5. 현대건설 꿈키움 멘토링 서포터즈 (`dreamkium`)

- 표기: 서포터즈 팀(3인) · SNS 콘텐츠 / 2026.03~11
- 활용툴: 캡컷, 프리미어 프로, 포토샵, 미리캔버스, 일러스트레이터
- 한 줄 요약: 현대건설 꿈키움 멘토링 12기의 활동 소식을 카드뉴스, 릴스, 블로그, 영상으로 만들어 공식 채널에 전했습니다.
- 과제
  - 꿈키움 멘토링의 활동 내용과 소식을 SNS로 알리는 일이었습니다.
- 내 역할
  - 3인 서포터즈 팀에서 카드뉴스 5세트, 릴스 2편, 블로그 글을 제작했습니다.
  - 수료식용 성과보고영상을 기획했습니다.
- 의도
  - 릴스는 모이는 순간부터 활동, 인터뷰까지 순서대로 담아 현장을 따라가듯 볼 수 있게 했습니다.
  - 성과보고영상은 강의 예능 형식을 빌려, 멘토들이 칠판 앞에서 멘토링 경험을 강의하듯 들려주는 구성으로 만들었습니다.
- 성과: 공식 인스타그램·블로그에 게시

### 6. 아주대 대학일자리플러스센터 서포터즈 (`jobcenter`)

- 표기: 서포터즈 · 롱폼 영상 / 2026.03~06
- 활용툴: 힉스필드, 캡컷, 미리캔버스
- 한 줄 요약: 센터의 취업 지원 제도를 롱폼 영상 4편으로 알리고, 행사 부스를 기획해 운영했습니다.
- 과제
  - 학생들이 잘 모르는 센터의 취업 지원 제도와 행사를 알리는 일이었습니다.
- 내 역할
  - 롱폼 영상 4편을 기획부터 AI 이미지와 음성 제작, 편집, 자막까지 맡았습니다.
  - 평면 캐릭터를 3D로 바꿔, 장면마다 모습이 달라지던 문제를 해결했습니다.
  - 행사 부스를 기획하고 운영했습니다.
- 의도
  - 딱딱해지기 쉬운 제도 소개를 센터 캐릭터와 학교 마스코트의 대화, 유행하는 밈으로 쉽고 가볍게 풀었습니다.
- 성과: 센터 공식 유튜브에 4편 게시

### 7. 학원 디자이너 (`academy`)

- 표기: 아르바이트 · 홍보물 디자인 / 2025.08~현재
- 활용툴: 일러스트레이터, 미리캔버스
- 한 줄 요약: 학원의 온·오프라인 홍보물 디자인을 2025년 8월부터 맡고 있습니다.
- 과제
  - 학원의 강좌와 모집 소식을 배너, 현수막, 포스터로 알리는 일입니다.
- 내 역할
  - 온·오프라인 홍보물의 비주얼 콘텐츠 전반을 담당합니다.
- 의도
  - [확인 필요]
- 성과: 학원 현장 홍보물로 실제 사용

### 8. 중앙도서관 미디어아트 영상공모전 (`library`)

- 표기: 공모전 출품 · AI 영상 / 2026.07
- 활용툴: 힉스필드, 프리미어 프로
- 한 줄 요약: 책 한 권이 펼쳐지며 바다와 우주, 구름 위 도서관으로 이어지는 43초 미디어월 영상입니다.
- 과제
  - 아주대학교 중앙도서관 미디어월을 위한 미디어아트 영상을 만드는 과제였습니다.
- 내 역할
  - 이야기 구성부터 AI 영상 제작, 편집까지 맡았습니다.
- 의도
  - ‘책은 모든 것을 경험하게 해준다’는 메시지를 한 번의 여행으로 풀었습니다.
  - 책이 열리며 시작해 다시 책으로 끝나게 하고, 천천히 떠다니는 움직임으로 장면을 이었습니다.
- 성과: 칸을 숨긴다

8번은 수상 표시를 붙이지 않는다. `미수상`이라는 말도 쓰지 않는다. 작업표시줄 이름은 `미디어월`이다.

## 5. 새로 넣을 결과물

```ts
// library (8번)
logo: { alt: '아주대학교 중앙도서관' }, // 로고 파일을 받으면 src를 넣는다
media: [{ label: '영상', ratio: 'video', duration: '0:43', src: '/works/library.mp4', poster: '/works/library.jpg' }],
outcome: null,

// dreamkium (5번) media 맨 뒤
{ label: '성과보고영상', ratio: 'video', title: '12기 성과보고영상(수료식용)', duration: '8:40', src: '/works/dreamkium-report.jpg', href: 'https://youtu.be/vyPN-oLm_pA' },
```

- 성과보고영상 원본은 4.9GB라 사이트에 직접 넣지 않는다. 유튜브에 일부 공개로 올린 영상을 새 탭으로 연다.
- `library.mp4`는 원본 390MB를 9.6MB로 줄인 파일이다. 원본은 배포하지 않는다.

## 6. 활용툴 코드

로고는 받은 파일만 쓰고 색과 모양을 바꾸지 않는다. `public`의 새 폴더는 `.gitignore` 때문에 배포되지 않으므로 반드시 `public/works`에 둔다.

```tsx
// lib/works.ts
export const TOOLS = {
  higgsfield: { name: '힉스필드', src: '/works/tool-higgsfield.png' },
  capcut: { name: '캡컷', src: '/works/tool-capcut.png' },
  premiere: { name: '프리미어 프로', src: '/works/tool-premiere.png' },
  photoshop: { name: '포토샵', src: '/works/tool-photoshop.png' },
  illustrator: { name: '일러스트레이터', src: '/works/tool-illustrator.png' },
  miricanvas: { name: '미리캔버스', src: '/works/tool-miricanvas.png' },
} as const
export type ToolId = keyof typeof TOOLS

// components/aero/parts.tsx
export function ToolList({ tools, className }: { tools: readonly ToolId[]; className?: string }) {
  return (
    <div className={cn('tools', className)}>
      <span className="tools-label">활용툴 :</span>
      <ul>
        {tools.map((id) => (
          <li key={id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={TOOLS[id].src} alt="" draggable={false} />
            <span>{TOOLS[id].name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// app/work/[slug]/page.tsx
<ToolList tools={work.tools} className="info-tools" />

// components/aero/pass.tsx, </dl> 바로 아래
<ToolList tools={profile.tools} className="pass-tools" />
```

```css
/* 활용툴 */
.logo-text {
  font-size: 17px;
  font-weight: 800;
  line-height: 1.35;
  text-align: center;
  color: var(--deep);
}
.tools ul {
  display: flex;
  flex-wrap: wrap;
}
.tools li {
  display: flex;
  align-items: center;
  white-space: nowrap;
}
.tools img {
  flex: none;
  object-fit: contain;
}
.tools-label {
  white-space: nowrap;
}
.info-tools {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  margin-top: 14px;
  border: 1px solid #b4d0e6;
  border-radius: 9px;
  background: #fff;
  padding: 11px 13px;
  font-size: 14px;
  font-weight: 700;
  line-height: 26px;
}
.info-tools .tools-label {
  color: var(--deep);
}
.info-tools ul {
  gap: 8px 14px;
}
.info-tools li {
  gap: 6px;
}
.info-tools img {
  width: 26px;
  height: 26px;
}

/* 신분증 모양 카드의 활용툴: 로고와 이름을 두 칸씩 세 줄로 */
.pass-tools {
  position: absolute;
  top: 45%;
  left: 35%;
  right: 4%;
  font-size: max(3cqw, 11px);
  line-height: 1.35;
}
.pass-tools .tools-label {
  color: #3a4f68;
}
.pass-tools ul {
  display: grid;
  grid-template-columns: auto auto;
  justify-content: start;
  gap: 0.8cqw 4cqw;
  margin-top: 0.6cqw;
}
.pass-tools li {
  gap: 1.6cqw;
  font-weight: 800;
}
.pass-tools img {
  width: 5cqw;
  height: 5cqw;
}
@container (max-width: 380px) {
  .pass-tools ul {
    grid-template-columns: repeat(6, auto);
    gap: 2cqw;
    margin-top: 2cqw;
  }
  .pass-tools img {
    width: 8.6cqw;
    height: 8.6cqw;
  }
  /* 좁은 화면에서는 로고만 보이고 이름은 화면 낭독기가 읽는다 */
  .pass-tools li span {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

/* 아래 셋은 기존 규칙에 더한다 */
.result { grid-template-columns: minmax(0, 1fr); }
.shot-empty.shot-video { aspect-ratio: 16 / 9; }
@media (max-width: 1023px) { .intro-pill { font-size: 14px; } }
```

## 7. 지킬 것

- 확인된 수치만 쓴다. `[확인 필요]`는 지어내서 채우지 않고, 제출용 배포에서는 숨긴다.
- `열정적인`, `창의적인` 같은 표현은 쓰지 않는다.
- 로고와 작업물 위에 광택이나 필터를 덮지 않는다.
- 영상은 누르기 전에 내려받지 않는다.

## 8. 완료 확인

- [ ] 화면 어디에도 연락처와 이메일이 없다
- [ ] 활동·경력 창의 네 번째 카드가 중앙도서관 미디어아트 영상공모전이다
- [ ] 신분증 카드에 활용툴 6개의 로고가 보이고, 학년과 개수가 없다
- [ ] 활동 8개를 열면 한 줄 요약 아래에 `활용툴 :`과 맞는 로고가 나온다
- [ ] 활동 문장이 4번과 글자까지 같다
- [ ] 1440×780px에서 첫 화면이 스크롤 없이 다 보인다
- [ ] 폭 360px에서 가로 스크롤이 없고 로고와 글자가 겹치지 않는다
- [ ] `NEXT_PUBLIC_SUBMIT=1`로 빌드하면 `[확인 필요]`가 보이지 않는다

## 9. 넣을 자료

- [ ] `public/works`에 툴 로고 6개, `library.mp4`, `library.jpg`
- [x] 꿈키움 성과보고영상 유튜브 주소, 길이, 대표 화면
- [ ] 중앙도서관 또는 아주대학교 로고
- [ ] 이안학원 홍보물을 만들 때의 의도
