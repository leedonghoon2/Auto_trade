# Mai Spa Bohol — 홍보 웹사이트

Google 지도의 **Mai Spa Bohol** 업체 정보, 리뷰, 사진을 바탕으로 만든 정적 HTML 홍보 사이트입니다.
빌드 도구나 서버 없이 `index.html`을 브라우저로 열면 바로 동작합니다.

## 여는 방법

1. `mai-spa-bohol` 폴더를 통째로 내려받습니다(사진이 `assets/photos`에 들어 있어야 합니다).
2. `index.html`을 더블클릭하거나 브라우저 창으로 끌어다 놓습니다.

오프라인에서도 열립니다. 인터넷이 연결되어 있으면 웹폰트와 Google 지도 임베드가 함께 표시되고,
오프라인이면 기본 서체가 쓰이고 지도 자리에는 배경 사진이 보입니다.

## 구성

```
mai-spa-bohol/
├── index.html              페이지 본문 (기본 언어: 한국어)
├── assets/css/style.css    디자인과 모션
├── assets/js/main.js       인터랙션, 다국어(KO/EN/中文), 갤러리, 리뷰 렌더링
├── assets/js/data.js       업체 정보·리뷰·키워드·갤러리 데이터 (자동 생성)
├── assets/photos/          Google 지도에서 수집한 사진
└── data/mai-spa-data.json  data.js와 같은 내용의 원본 JSON
```

## 섹션

- **Hero**: 켄번스 효과가 들어간 슬라이드, 평점 5.0 / 리뷰 126개, WhatsApp·전화 버튼
- **Story**: 패럴랙스 이미지와 리뷰 인용
- **Stats**: 숫자가 올라가는 카운터
- **Signature Program**: 매장 메뉴판에 있는 3 Step Wellness Spa Program(140분). 스크롤하면 이미지가 바뀜
- **The Mai Ritual**: 리뷰 내용으로 구성한 방문 흐름. 데스크톱에서는 가로 스크롤로 고정, 모바일에서는 스와이프
- **Details / Spaces**: 편의 사항 목록과 카테고리 필터가 있는 갤러리(라이트박스, 키보드·스와이프 지원)
- **Guest Voices**: 키워드 언급 수 막대그래프, 리뷰 원문 카드(언어 필터, 업주 답글 펼치기)
- **Visit**: 지도, 주소, 영업시간, 연락처

`prefers-reduced-motion` 설정을 켠 사용자에게는 애니메이션을 끕니다.

## 데이터 출처와 한계 (2026-12-02 수집)

- 출처: Google 지도 "Mai Spa Bohol" (Alona Town Center, Panglao). 평점 5.0, 리뷰 126개, 사진 264장
- 로그인하지 않은 상태의 Google 지도는 리뷰와 사진 일부만 보여줍니다. 그래서 여러 언어 화면에서 노출되는 리뷰를 모아
  **원문 기준으로 중복을 제거한 리뷰**와, 갤러리·리뷰에 첨부된 사진만 실었습니다. 126개 전부가 아닙니다.
- 리뷰 주제별 언급 수는 Google이 집계한 수치를 그대로 썼습니다.
- 손님 얼굴·신체가 나온 사진, 직원 사진, QR 카드 이미지는 사이트에서 뺐습니다.
- 요금 정보는 공개된 곳이 없어 "문의" 안내로 대신했습니다.
- WhatsApp 링크는 Google 지도에 등록된 전화번호(+63 956 240 0384)로 만들었습니다.

사진과 리뷰의 저작권은 각 작성자에게 있습니다. 외부에 공개하기 전에 업체(그리고 필요하면 사진 작성자)의 동의를 받으세요.

## 리뷰·사진 추가하기

`assets/js/data.js`의 `reviews` 배열에 같은 형식으로 항목을 추가하면 리뷰 카드가 자동으로 늘어납니다.
갤러리 사진은 `assets/photos`에 파일을 넣고 `gallery` 배열에 `{ "src": "파일명.jpg", "cat": "garden|lounge|rooms|bath|ritual" }`
항목을 추가하면 됩니다.
