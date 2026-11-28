BiteVoyage BADUK Premium V1.0.0 | 배포 가이드 (2026-11-29)

1. GitHub: yesafrica-byte/bitevoyage-baduk, Public, main branch.
   https://github.com/new
   이 폴더의 파일을 repo 루트에 그대로 업로드. 폴더 자체를 한 단계 중첩하지 마세요.
   https://github.com/yesafrica-byte/bitevoyage-baduk/upload/main
   icons/ 4개 PNG는 반드시 icons/ 폴더에 업로드.
   https://github.com/yesafrica-byte/bitevoyage-baduk/upload/main/icons
   icons/가 없다면 새 파일 icons/.gitkeep을 생성하고 커밋하세요.
   .nojekyll이 모바일에서 숨겨져 있으면 새 파일로 생성 가능.
   Settings > Pages > Deploy from a branch > main / (root) > Save.
   https://github.com/yesafrica-byte/bitevoyage-baduk/settings/pages

2. Pages 배포 성공 후 아래 링크를 직접 확인하세요.
   https://yesafrica-byte.github.io/bitevoyage-baduk/index.html
   https://yesafrica-byte.github.io/bitevoyage-baduk/install.html
   https://yesafrica-byte.github.io/bitevoyage-baduk/baduk-style.css
   https://yesafrica-byte.github.io/bitevoyage-baduk/baduk-engine.js
   https://yesafrica-byte.github.io/bitevoyage-baduk/baduk-ai-worker.js
   https://yesafrica-byte.github.io/bitevoyage-baduk/manifest.webmanifest
   https://yesafrica-byte.github.io/bitevoyage-baduk/icons/icon-192.png
   https://yesafrica-byte.github.io/bitevoyage-baduk/thumbnail.png

3. Blogger 새 게시물: HTML 보기에서 Blogger_FULL.txt 전체 붙여넣기.
   제목: 무료 온라인 바둑 게임｜AI 대국·2인용·9줄·13줄·19줄·접바둑·기보 복기
   맞춤 퍼머링크: online-baduk-go-game-free-ai-2player
   기본 예정 URL: https://www.bitevoyage.com/2026/11/online-baduk-go-game-free-ai-2player.html
   실제 발행 날짜/퍼머링크가 다르면 GitHub의 site-config.js blogUrl 값을 실제 URL로 수정.
   이미 설치한 PWA는 서비스 워커 캐시 버전을 올려 재배포하거나 사이트 데이터 갱신 필요.
   기본 대표 이미지 포함: thumbnail.png (1200x630). 썸네일을 Blogger에 직접 업로드할 경우
   THUMBNAIL SLOT 주석 바로 아래 img의 src만 업로드 URL로 변경 (이미지 중복 삽입 금지).
   Blogger 편집기에 글쓰기 모드와 HTML 모드를 반복 전환하지 않는 것을 권장.

4. 광고: 기존 ca-pub-9524179834302691 / slot 1443087299 사용, 본문 수동 4개.
   A 히어로 뒤 / B 대국실 뒤 / C 학습 문제 뒤 / D FAQ 뒤, 게임 허브 앞.
   광고는 대국판/착수/조작 영역과 분리, margin 12px/16px + 구획 자체 여백.
   빈 광고에 고정 높이를 두지 않음. 실광고 송출, 자동 광고 수량, 정책 적합성은 운영자가 확인.
   독립 실행판은 광고 없음. 기존 Blogger 자동 광고는 별도로 적용될 수 있음.

5. PWA: 설치 페이지에서 앱 설치 버튼은 지원 브라우저 이벤트가 올 때만 표시.
   지원되지 않으면 메뉴 > 홈 화면에 추가 안내. SNS 앱 내 브라우저는 외부 브라우저 권장.
   앱 실행 시 launch.html -> blogUrl#bb-play. 오프라인 감지 시 독립 실행판으로 이동.
   Blogger와 GitHub 독립 실행판의 localStorage는 별개. 오프라인/실기기 설치는 실배포 후 확인.

6. 게임 안내: 한국식 집계가(간편) / 중국식 면적계가(간편), 9/13/19줄,
   패, 자충수, 따내기, 접바둑, 2회 넘김, 수동 사석/공배/빅 확인, 무르기, 초읽기,
   2인 동일 기기, AI 휴리스틱 4단계, SGF 내보내기, 현재 대국 복기, 자동 저장, 실제 대국 승률.
   19줄 2~9점, 9/13줄 2~4점. 접바둑 기본 덤 0.5, 호선 집계가 6.5, 면적계가 7.5 (변경 가능).
   AI는 검증된 급/단이 아니며 신경망 승률이나 완전한 자동 사활 판정 없음.
   오늘의 문제는 7개 검증된 기초 따내기 순환. 원격 매칭과 SGF 가져오기는 지원하지 않음.
   특수 동형반복/빅/사활은 공식 대회 판정과 다를 수 있음. 한국식 간편 규칙은 3회 반복 무효.
   https://www.baduk.or.kr/story/badukRule.asp

7. 검증: Node 규칙 10개 테스트 그룹 통과, Chromium 로컬 모의 화면 280/320/390/768/1024/1440px.
   실제 GitHub/Blogger 연결은 접근 제한으로 테스트하지 못함. Chromium에서는 원본 HTML/CSS/JS를
   직접 로딩하고 localStorage/광고/Worker 실패를 모의하여 UI와 fallback AI를 검증함.
   실배포 후 대국, 설치, 광고, 실제 Worker 연산, PWA 서비스워커, 외부 링크를 재확인.
