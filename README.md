# my-arcade 🌱

코드를 몰라도 Claude Code와 대화하며 만든 **브라우저 게임·3D 작품 모음**이에요.
설치할 것 없이 HTML 파일을 브라우저로 열면 바로 실행돼요.

## 시작하기

1. 이 저장소를 내려받아요. (초록색 **Code** 버튼 → **Download ZIP**)
2. 압축을 풀고 `index.html`을 더블클릭해요.
3. 포트폴리오 페이지에서 작품 카드를 누르면 작품이 열려요.

> 3D 작품은 인터넷에서 3D 라이브러리(three.js)를 불러오기 때문에 인터넷 연결이 필요해요.

## 작품

### 포트폴리오에 소개된 작품

| 작품 | 종류 | 파일 | 조작 |
| --- | --- | --- | --- |
| 테니스 풍선 팡 | 2D 게임 | [`my-arcade/game.html`](my-arcade/game.html) | ← → 이동 · Space 서브·강타 · P 일시정지 |
| 우리 집 3D 투어 | 3D 공간 | [`my-arcade/home-3d.html`](my-arcade/home-3d.html) | 마우스 드래그로 회전·이동 · 방 이름 클릭으로 이동 |
| 웹스윙 히어로 — 타임스퀘어 | 3D 게임 | [`3d실습/world.html`](3d실습/world.html) | ← → 방향 · Shift 거미줄 · R 처음으로 |

- **테니스 풍선 팡:** 라켓으로 공을 쳐서 풍선을 모두 터트리는 게임이에요. 3스테이지, 스테이지마다 3분 제한, 최고 점수 저장 기능이 있어요. 자세한 규칙은 [`my-arcade/NOTES.md`](my-arcade/NOTES.md)에 있어요.
- **우리 집 3D 투어:** 우리 집 구조를 3D로 옮겨 놓은 집 구경이에요.
- **웹스윙 히어로:** 밤의 빌딩 숲에서 거미줄을 걸고 스윙하며 파란 링 6개를 통과하는 3인칭 3D 미니 게임이에요. 기획 과정은 [`3d실습/PLAN.md`](3d실습/PLAN.md)에 있어요.

### 그 밖의 작품

| 작품 | 파일 | 설명 |
| --- | --- | --- |
| STRAND: Midtown swing | [`manhattan/index.html`](manhattan/index.html) | 맨해튼 빌딩 사이를 거미줄로 스윙하는 3D 게임. WASD·방향키 이동, Shift 거미줄, Space 점프, N 낮/밤, R 처음으로 |
| 크리스마스 카드 | [`크리스마스카드/christmas-card.html`](크리스마스카드/christmas-card.html) | 성탄 인사 카드. 인터넷이 없을 때는 `christmas-card-offline.html`을 열어요 |
| 첫 연습 페이지 | [`first-test/`](first-test/) | Claude Code로 처음 만들어 본 인사 페이지와 자기소개 페이지 |

## 폴더 구조

```
├── index.html        포트폴리오 첫 화면
├── style.css         포트폴리오 전용 스타일
├── script.js         방명록 기능 (브라우저에 저장)
├── site.css          모든 페이지가 함께 쓰는 상단 메뉴
├── my-arcade/        테니스 풍선 팡, 우리 집 3D 투어
├── 3d실습/            웹스윙 히어로
├── manhattan/        STRAND: Midtown swing (3D 캐릭터 .glb 포함)
├── 크리스마스카드/     크리스마스 카드
└── first-test/       첫 연습 페이지
```

## 참고

- 방명록 글과 게임 최고 점수는 서버가 아니라 **각자의 브라우저에 저장**돼요. 같은 컴퓨터·같은 브라우저에서만 보여요.
- 모든 작품은 Claude Code와 함께 만들었어요.
