<p align="center">
  <img src="branding/Lattisage_icon.png" alt="Lattisage 로고" width="120">
</p>

<h1 align="center">Lattisage</h1>

<p align="center">
  차분한 녹음 속에서 지식이 서로 이어지는 <a href="https://www.bookstackapp.com/">BookStack</a> 테마
</p>

<p align="center">
  <b>한국어</b> | <a href="README.en.md">English</a>
</p>

---

Lattisage는 BookStack용 커스텀 테마입니다. BookStack v26.09.3에서 테스트했습니다.

이 테마는 한 가지 원칙을 따릅니다. **장식은 여백에만 두고, 글을 읽는 데 방해가 되지 않도록 합니다.**

## 스크린샷

| 라이트 모드 | 다크 모드 |
|:---:|:---:|
| ![홈 화면, 라이트 모드](docs/screenshots/home-light.webp) | ![홈 화면, 다크 모드](docs/screenshots/home-dark.webp) |
| ![책 목록, 라이트 모드](docs/screenshots/books-light.webp) | ![책 목록, 다크 모드](docs/screenshots/books-dark.webp) |
| ![문서 본문, 라이트 모드](docs/screenshots/page-light.webp) | ![문서 본문, 다크 모드](docs/screenshots/page-dark.webp) |

## 디자인 개요

이름은 격자를 뜻하는 **Lattice**와 **Sage**를 합쳐 지었습니다. Sage에는 '현자'와 허브 '세이지'라는 두 가지 뜻이 있고, 이 테마의 강조색인 세이지 그린도 여기서 왔습니다. 흩어진 지식이 서로 이어져 지혜의 격자를 이룬다는 뜻을 담았습니다.

- **차분한 녹음**
  - 강조색은 채도를 낮춘 세이지 그린(Muted Sage)입니다. 링크, 선택된 항목, 호버와 포커스 상태를 조용히 표시합니다.
  - 바탕은 차가운 흰색이나 검은색 대신 따뜻한 종이색(Warm Paper)과 따뜻한 숯빛(Warm Charcoal)을 써서, 오래 읽어도 눈이 편안하도록 했습니다.
  - 라이트 모드 배경에는 세이지와 모래빛이 숲 사이로 스며드는 햇빛처럼 모서리에서 은은하게 번집니다. 고요하게 머물도록 움직이지 않게 두었습니다.
- **지식의 연결**
  - 다크 모드 배경의 '조용한 성좌'는 흩어진 점들이 가까워지면 선으로 이어지는 모습입니다. 문서와 문서가 이어지며 하나의 지식이 되는 위키를 표현했습니다.
  - 점들은 아주 천천히 움직이고, 마우스를 가까이 대면 살짝 비켜납니다.
- **부드럽고 단정한 화면**
  - 카드와 목록은 둥근 모서리와 얇은 테두리로 정리했습니다.
  - 호버와 선택 상태는 강한 색 대신 옅은 세이지 배경으로 표시합니다.
  - 헤더는 반투명하게 두어, 스크롤할 때 아래 내용이 흐릿하게 비칩니다.

### 글꼴

모든 글꼴은 서버에 직접 두고 사용합니다(CDN 미사용).

| 용도 | 글꼴 | 고른 이유 |
|---|---|---|
| 본문·제목 | Pretendard Variable | 한글과 영문이 고르게 어울리고, 굵기를 자유롭게 조절할 수 있습니다. |
| 코드 | JetBrains Mono | 비슷한 글자(`0`과 `O`, `1`과 `l`)를 구분하기 쉬운 코드용 글꼴입니다. |
| 코드 속 한글 | D2Coding | JetBrains Mono에 없는 한글을 맡아, 코드 안의 한글 주석도 코딩용 글꼴로 깔끔하게 보입니다. |

## 주요 특징

- **배경은 가볍게 동작합니다.**
  - 라이트 모드의 빛은 CSS만으로 그립니다.
  - 다크 모드의 성좌는 canvas로 초당 30번만 그리며, 다른 탭을 보는 동안에는 멈춥니다.
  - 운영체제의 '동작 줄이기' 설정을 켜면 성좌는 움직이지 않는 한 장면만 보여 드립니다.
  - 관리자 설정 화면에서는 성좌를 그리지 않습니다.
- **화면 전반을 다듬었습니다.** 헤더, 홈, 책장·책·챕터 목록과 격자 카드, 문서 본문(제목, 코드, 인용구, 콜아웃, 표), 사이드바, 검색, 양식, Markdown·WYSIWYG 편집기, 정렬 화면 등이 포함됩니다.
- BookStack의 기본 반응형 구조를 그대로 유지합니다.

## 설치 방법

1. 이 저장소를 BookStack 설치 경로의 `themes/` 아래에 `Lattisage`라는 이름으로 두어 주십시오.
   ```
   themes/
   └── Lattisage/
       ├── layouts/parts/custom-head.blade.php
       └── public/
           ├── css/theme.css
           ├── js/theme.js
           └── fonts/
   ```
   `branding/`과 `docs/` 폴더는 함께 있어도 되고 없어도 됩니다. 테마는 이 두 폴더를 사용하지 않습니다.
2. BookStack의 `.env` 파일에 다음 설정을 추가하거나 수정해 주십시오.
   ```
   APP_THEME=Lattisage
   ```
3. 브라우저 캐시를 비운 뒤 사이트를 새로 고쳐 주십시오.
4. 관리자 설정에서 색상과 로고를 테마에 맞춰 주십시오. 자세한 값은 아래 [관리자 설정](#관리자-설정)에 있습니다.

> **폴더 이름에 관하여**
> BookStack은 테마의 `public/` 폴더를 `/theme/<테마 이름>/` 주소로 제공합니다. `custom-head.blade.php`가 이 주소로 CSS·JS·글꼴을 불러오므로, 폴더 이름은 대소문자까지 `Lattisage`와 같아야 합니다.
> 이름을 바꾸실 때는 `custom-head.blade.php` 안의 주소 다섯 곳도 함께 바꿔 주십시오.

## 관리자 설정

아래 항목은 모두 관리자 설정(Settings)의 어플리케이션 설정(Customization) 화면에 있습니다.

### 색상 설정

화면의 색은 테마 스타일시트가 정하지만, BookStack 설정에도 같은 값을 넣어 두시기를 권합니다. 설정 화면의 색 견본이 실제 화면과 일치하고, 나중에 테마를 끄더라도 비슷한 색이 유지됩니다.

색상 설정은 **밝은 테마**와 **어두운 테마** 탭으로 나뉘어 있습니다. 두 탭에 각각 아래 값을 넣어 주십시오.

| 항목 | 밝은 테마 | 어두운 테마 |
|---|---|---|
| 주 색상 (Primary Color) | `#2F6F5E` | `#5FA88E` |
| 기본 링크 색상 (Default Link Color) | `#2F6F5E` | `#5FA88E` |
| 책장 색상 (Shelf Color) | `#7A5C58` | `#B48A84` |
| 책 색상 (Book Color) | `#3D6B5E` | `#6EA896` |
| 챕터 색상 (Chapter Color) | `#8C6D46` | `#C4A276` |
| 페이지 색상 (Page Color) | `#4A6A7C` | `#7DA3B8` |
| 초안 문서 색상 (Page Draft Color) | `#7B678A` | `#A993BA` |

주 색상과 기본 링크 색상은 테마의 강조색인 세이지 그린입니다. 어두운 테마에서는 어두운 바탕에서도 잘 읽히도록 한 단계 밝은 값을 씁니다. 책장·책·챕터·페이지 색상은 서로 구분되면서도 튀지 않도록 채도를 낮춘 흙빛과 광물빛입니다.

### 로고·아이콘 (선택)

로고와 아이콘은 테마에 자동으로 적용되지 않습니다. 스크린샷과 같은 모습을 원하시면 다음과 같이 바꿔 주십시오.

| 항목 | 넣을 값 |
|---|---|
| Application Logo | `branding/Lattisage_logo.png` 업로드 |
| Application Icon | `branding/Lattisage_icon.png` 업로드 |

## 파일 구성

| 경로 | 설명 |
|---|---|
| `layouts/parts/custom-head.blade.php` | BookStack의 `<head>` 추가 영역을 대신하는 파일입니다. 글꼴, `theme.css`, `theme.js`를 불러옵니다. |
| `public/css/theme.css` | 테마의 핵심 스타일시트입니다. 맨 위의 목차와 작성 규칙(Conventions)을 함께 보아 주십시오. |
| `public/js/theme.js` | 다크 모드의 '조용한 성좌' 배경입니다. JS가 실행되지 않아도 사이트는 정상적으로 작동합니다. |
| `public/fonts/` | Pretendard Variable, JetBrains Mono, D2Coding 글꼴 파일과 각 라이선스입니다. |
| `branding/` | 로고(`Lattisage_logo.png`)와 아이콘(`Lattisage_icon.png`)입니다. 관리자 설정에서 직접 올려 사용합니다. |
| `docs/screenshots/` | 이 README에 쓰인 스크린샷입니다. |

## 사용자 설정

- **색상:** `theme.css` 1번 섹션의 `:root`(라이트)와 `html.dark-mode`(다크) 토큰을 바꾸시면 됩니다. 주 색상이나 책장·책·챕터·페이지 색을 바꾸셨다면, [관리자 설정](#관리자-설정)의 색상도 같은 값으로 맞춰 주십시오.
- **다크 모드 배경**
  - 점의 개수, 속도, 연결 거리, 마우스 반응: `theme.js` 위쪽의 `CFG`에서 조절하실 수 있습니다.
  - 색과 투명도: `theme.css`의 `--stars-*` 토큰에서 조절하실 수 있습니다.
  - 끄기: `theme.js`의 성좌 블록 전체를 삭제해 주십시오.

## 알아 두실 점

- **관리자 설정의 "사용자 지정 HTML 헤드"는 출력되지 않습니다.**
  - 이 테마의 `custom-head.blade.php`는 원본의 `forWeb()` 호출을 일부러 넣지 않았습니다. 그래서 관리자 설정에 적은 HTML·CSS·JS와 모듈의 `head/` 내용이 페이지에 나오지 않습니다.
  - 이 기능이 필요하시면 원본 BookStack의 `layouts/parts/custom-head.blade.php`를 참고해 해당 호출을 다시 넣어 주십시오. 이때 설정에 저장되어 있던 내용이 그대로 사이트에 적용되므로, 먼저 그 내용을 확인해 주십시오.
- **테스트한 환경:** BookStack v26.09.3, Chrome(데스크톱 및 화면 폭 360px 이상)에서 테스트했습니다. BookStack의 다른 버전이나 다른 브라우저에서는 일부 화면이 다르게 보일 수 있습니다.
- **`theme.css`의 `html.dark-mode ...` 선택자:** 일부 규칙은 BookStack 자체의 다크 모드 규칙을 이기기 위해 같은 선택자를 `html.dark-mode`와 함께 한 번 더 적어 두었습니다. 그런 줄에는 `Dark copy` 주석으로 이유를 적어 두었으니, 지우시기 전에 확인해 주십시오.

## 라이선스

- **테마 코드**(`theme.css`, `theme.js`, `custom-head.blade.php` 등)와 **로고·아이콘**(`branding/`): [MIT License](LICENSE)로 자유롭게 사용, 수정, 배포하실 수 있습니다.
- **글꼴**은 각자의 라이선스를 따르며, 세 글꼴 모두 [SIL Open Font License 1.1](https://openfontlicense.org)입니다.

| 글꼴 | 저작권 | 라이선스 파일 |
|---|---|---|
| [Pretendard](https://github.com/orioncactus/pretendard) | Kil Hyung-jin 외 | `public/fonts/pretendard/LICENSE` |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | The JetBrains Mono Project Authors | `public/fonts/jetbrains-mono/OFL.txt` |
| [D2Coding](https://github.com/naver/d2-coding-font) | NAVER Corporation | `public/fonts/d2coding/LICENSE.md` |

BookStack은 Dan Brown과 기여자들이 만든 MIT 라이선스 프로젝트이며, 이 테마는 BookStack 공식 프로젝트와 관련이 없습니다.