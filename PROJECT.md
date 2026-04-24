# 이수홍 포트폴리오 웹사이트

## 프로젝트 개요
- **경로**: `/Users/suhong/Desktop/portfolio-leesuhong/`
- **스택**: React 18 + Vite 6 + CSS Modules
- **빌드 결과물**: `dist/index.html` (단일 파일, 더블클릭으로 바로 열기 가능)

---

## 디자인 스펙
| 항목 | 값 |
|------|-----|
| 배경색 | `#181818` |
| 포인트 컬러(레드) | `#e84040` |
| 텍스트 | `#ffffff` |
| 보조 텍스트 | `#aaaaaa` |
| 폰트 | Noto Sans KR (Google Fonts) |

---

## 파일 구조
```
portfolio-leesuhong/
├── dist/                    ← 빌드 결과물 (더블클릭으로 열기)
│   └── index.html           ← 배포용 단일 파일
├── public/
│   └── images/              ← (더 이상 사용 안 함, src/assets/images/ 사용)
├── src/
│   ├── assets/
│   │   └── images/          ← 이미지 파일 여기에 넣기
│   │       ├── 이수홍.jpg
│   │       ├── 지니어스1.png
│   │       ├── 지니어스2.png
│   │       └── 지니어스3.jpg
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── About.jsx / .module.css
│   │   ├── WorkExperience.jsx / .module.css
│   │   ├── Projects.jsx / .module.css
│   │   ├── Copywriting.jsx / .module.css
│   │   ├── Contact.jsx / .module.css
│   │   ├── Toast.jsx / .module.css
│   │   └── ImagePlaceholder.jsx / .module.css
│   ├── hooks/
│   │   ├── useFadeIn.js        ← Intersection Observer fade-in
│   │   └── useActiveSection.js ← 네비 활성 섹션 감지
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## 섹션 구성
1. **Hero** — "광이 날때까지 고민하다" (광/고 레드, 타이핑 효과)
2. **About** — 프로필 카드 + 교육/자격/수상/핵심역량
3. **Work Experience** — 지니어스코리아 / 맥스베이프 / 좌수영 바게트버거
4. **Projects** — 아코디언 카드 (클릭 시 상세 펼침)
5. **Copywriting** — 개인 카피라이팅 3개
6. **Contact** — 이메일(클릭 시 클립보드 복사) + 전화번호
7. **Thank You** — 마무리 레드 타이포

---

## 인터랙션
- **Hero**: 타이핑 효과 + 커서 깜빡임
- **Navbar**: 스크롤 시 배경 블러, 현재 섹션 하이라이트(빨간 밑줄)
- **Projects**: 클릭 시 max-height 아코디언 펼침, 각 항목 IntersectionObserver fade-in
- **Copywriting**: hover 시 배경 반투명 레드 전환 + 좌측 레드 보더
- **Contact**: 이메일 버튼 클릭 시 클립보드 복사 → "복사됨!" 토스트 메시지
- **스크롤 fade-in**: 섹션 진입 시 opacity 0→1 + translateY 슬라이드업

---

## 이미지 관리 방법
> **중요**: 이미지는 반드시 `src/assets/images/` 폴더에 넣어야 함  
> (public/images/ 사용 시 한글 파일명 인코딩 문제로 표시 안 됨)

이미지 추가 절차:
1. `src/assets/images/` 폴더에 파일 복사
2. 해당 컴포넌트에 import 추가
3. `npm run build` 실행
4. `dist/index.html` 확인

현재 등록된 이미지:
| 파일명 | 사용 위치 |
|--------|----------|
| `이수홍.jpg` | About 섹션 프로필 사진 |
| `지니어스1.png` | Projects - 지니어스코리아 |
| `지니어스2.png` | Projects - 지니어스코리아 |
| `지니어스3.jpg` | Projects - 지니어스코리아 |

맥스베이프 이미지 추가 시 Projects.jsx에 아래 추가:
```js
import maxvape from '../assets/images/맥스베이프.jpg'
// images 배열에:
{ src: maxvape, file: '맥스베이프.jpg' }
```

---

## 빌드 및 실행 명령어
```bash
# 개발 서버 (http://localhost:5173)
npm run dev

# 배포용 빌드 → dist/index.html 생성
npm run build
```

---

## 주요 기술 결정 사항
- **vite-plugin-singlefile**: JS/CSS/이미지를 index.html 하나에 인라인 → 서버 없이 더블클릭으로 열기 가능
- **assetsInlineLimit: 100000000**: import된 이미지를 base64로 인라인 처리
- **src/assets/images/**: 한글 파일명 NFC/NFD 인코딩 문제 회피를 위해 public/ 대신 사용
- **CSS Modules**: 컴포넌트별 스타일 격리
