# shin-h-s.github.io

신현수의 이력서 · 포트폴리오 페이지입니다.

- 라이브: https://shin-h-s.github.io
- 대표 프로젝트: [AIM — AI Quality Monitor](https://github.com/Shin-H-S/AIM) · https://qaaimsync.com

## 구성

빌드 과정이 없는 정적 사이트입니다. `main` 브랜치의 파일이 그대로 GitHub Pages로 나갑니다.

- `index.html` — 홈
- `devlog.html` — AIM 개발일지
- `assets/site.css`, `assets/site.js` — 직접 쓴 스타일과 스크립트. 프레임워크와 라이브러리는 쓰지 않습니다.
- `fonts/`, `assets/*.woff2` — Pretendard에서 쓰는 글자만 추린 글꼴
- `resume.pdf` — 이력서

`site.css`나 `site.js`를 고치면 두 HTML에 있는 `?v=N`의 숫자를 올립니다. 올리지 않으면 방문자의 브라우저가 예전 파일을 계속 씁니다.

링크 미리보기 그림 `img/og-image.png`를 바꿀 때도 두 HTML의 `og:image` 주소에 붙은 `?v=N`을 올립니다. 메신저는 그림을 주소별로 오래 기억해서, 주소가 같으면 예전 그림을 계속 보여 줍니다.

## 출처

- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License 1.1)
- 2026년 12월 8일 이전의 사이트는 [Colorlib "Ronin"](https://colorlib.com) 템플릿(CC BY 3.0, 원본 배포 [congchu/portfolio-collection](https://github.com/congchu/portfolio-collection))을 기반으로 했습니다. 그 버전은 커밋 `6eb0e14`까지의 기록에 남아 있고, 지금 사이트는 템플릿의 코드와 이미지를 쓰지 않습니다.
