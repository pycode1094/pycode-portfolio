# PyCode Portfolio

노진혁(파이코드)의 개인 브랜딩 사이트 — 부산인력개발원 AI 정교수.
유기적·수학적·암시적 무드의 3D 인터랙티브 포트폴리오.

## Stack

- **Framework**: Next.js 16 (App Router) + TypeScript (strict)
- **3D**: Three.js, @react-three/fiber, @react-three/drei, @react-three/postprocessing
- **Motion**: GSAP + ScrollTrigger, Lenis (smooth scroll), Framer Motion (UI)
- **Styling**: Tailwind CSS v4 (CSS-first `@theme`)
- **State**: Zustand
- **Fonts**: Pretendard (variable, local) / Inter / Cormorant Garamond / JetBrains Mono — via `next/font`

> PRD에는 Next.js 15가 명시되어 있으나 `create-next-app@latest`가 16을 설치했습니다.
> App Router 사용 패턴은 동일하므로 그대로 진행 중입니다. 15로 다운그레이드가 필요하면 알려주세요.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run start        # serve production build
npm run lint         # eslint
```

## Directory Layout

```
src/
├── app/                    # Next.js App Router (layout, pages, globals.css)
├── components/
│   ├── three/              # R3F 씬, 메쉬, 카메라 등 3D 컴포넌트
│   ├── ui/                 # 버튼, 카드 등 일반 UI
│   ├── layout/             # Header, Footer, Section wrappers
│   └── providers/          # LenisProvider 등 클라이언트 Provider
├── lib/
│   ├── fonts.ts            # next/font 정의 (Pretendard variable + Google fonts)
│   ├── fonts/              # 로컬 폰트 파일 (PretendardVariable.woff2)
│   └── gsap.ts             # GSAP + ScrollTrigger 등록
├── stores/                 # Zustand 스토어
├── hooks/                  # 커스텀 훅
├── shaders/                # GLSL 셰이더 (vert/frag)
├── types/                  # 공용 타입 정의
docs/
└── pycode_portfolio_PRD.docx
```

## Theming

PRD 컬러 팔레트는 `src/app/globals.css`의 `@theme` 블록에 CSS 변수로 정의되어 있습니다.

| Token              | Hex       | Tailwind class                 |
| ------------------ | --------- | ------------------------------ |
| Deep Indigo        | `#0A0A1F` | `bg-deep-indigo`               |
| Midnight           | `#13132B` | `bg-midnight`                  |
| Iris               | `#7C7CF5` | `text-iris`                    |
| Amber Glow         | `#F5A65B` | `text-amber-glow`              |
| Cyan Mist          | `#5BE3F5` | `text-cyan-mist`               |
| Soft White         | `#E8E8F0` | `text-soft-white`              |
| Lavender Gray      | `#9C9CB8` | `text-lavender-gray`           |

폰트 패밀리는 `font-sans` (Pretendard → Inter), `font-display` (Cormorant Garamond),
`font-mono` (JetBrains Mono)로 매핑되어 있습니다.

`tailwind.config.ts`는 위 CSS 변수를 JS 측에서 미러링합니다 — 컬러/폰트 추가 시 양쪽을 함께 갱신하세요.

## Conventions

- TypeScript strict 모드 통과 필수.
- `'use client'`는 브라우저 API(Three.js, GSAP, Lenis 등)를 쓰는 컴포넌트에만.
- 한 파일 = 한 책임. 컴포넌트/훅/스토어 단위로 분리하세요.
