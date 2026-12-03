# 이민환 Lee Min Hwan — 3D 아트 포트폴리오

정적 웹사이트입니다. 설치나 빌드 없이 GitHub Pages에 올리면 바로 공개됩니다.
**내용을 바꿀 때는 `data/data.js` 하나만 수정**하면 됩니다.

## 폴더 구조
```
index.html        화면 뼈대 (수정 불필요)
css/style.css     디자인 (수정 불필요)
js/main.js        동작 (수정 불필요)
data/data.js      ★ 이름·소개·연락처·작품 목록 (여기만 수정)
assets/
  resume.pdf      이력서 (직접 넣기)
  hero.jpg        홈 대표 이미지 (선택)
  works/작품id/    작품 이미지 폴더
```

## 1. 처음 공개하기 (프로그램 설치 불필요)
1. github.com 에서 무료 가입
2. 오른쪽 위 `+` → `New repository` → 이름 `portfolio`, **Public** 선택 → `Create repository`
3. `uploading an existing file` 클릭 → 이 폴더 안의 **파일과 폴더 전체**를 끌어다 놓기 → `Commit changes`
   (`.nojekyll` 파일은 보이지 않을 수 있으나 같이 올라가면 좋습니다. 없어도 동작합니다.)
4. `Settings` → `Pages` → Source: `Deploy from a branch`, Branch: `main` / `/(root)` → `Save`
5. 1~3분 뒤 `https://내아이디.github.io/portfolio/` 주소가 표시됩니다. 이 링크만 전달하면 됩니다.
   로그인 없이 누구나 열 수 있고, 내 컴퓨터가 꺼져 있어도 접속됩니다.

## 2. 작품 추가하기
1. `assets/works/` 안에 새 폴더 생성 (예: `my-character-01`) 후 이미지 업로드
   - GitHub 저장소에서 `Add file` → `Upload files` 로 올립니다. 폴더 안에 올리려면 해당 폴더를 먼저 연 상태에서 업로드하세요.
2. `data/data.js` 를 열고 연필 아이콘(Edit) 클릭
3. `works: [ ... ]` 안에 `data.js` 안의 **템플릿**을 복사해 붙여넣고 값을 수정
   - `category`: `graduation` / `character` / `environment` / `props`
   - `images` 에는 **파일 이름만** 적으면 됩니다. (`final` 최종 렌더링, `wireframe`, `uv`, `texture`)
   - 해당 이미지가 없는 종류는 비워 두세요. 탭이 자동으로 숨겨집니다.
4. `Commit changes` → 1~3분 뒤 반영 (안 보이면 Ctrl+F5)

## 3. 게임 플레이 영상 (유튜브)
1. 유튜브에 업로드 (공개 또는 **일부 공개**)
2. 영상 링크를 작품의 `videos` 에 추가: `videos: ["https://www.youtu.be/...."]`
3. 제목을 붙이려면 `{ url: "링크", title: "플레이 영상" }` 형식 사용

### 3-1. 3D 뷰어 (선택)
Sketchfab에 모델을 올리고 모델 링크를 `sketchfab: "링크"` 에 넣으면 상세 페이지에 `3D 뷰어` 탭이 생기고, 방문자가 모델을 돌려 볼 수 있습니다.

## 4. 이력서 PDF
`assets/resume.pdf` 이름으로 올리면 ABOUT, CONTACT의 버튼이 활성화됩니다. (없으면 "준비 중"으로 표시)
교체할 때는 같은 이름으로 다시 업로드하세요.

## 5. 자주 묻는 문제
- **수정했는데 안 바뀜**: 1~3분 기다린 뒤 Ctrl+F5. 저장소 `Actions` 탭에서 배포 상태도 확인할 수 있습니다.
- **사이트가 하얗게/비어 있음**: `data.js` 에서 쉼표(,)·따옴표(")·괄호가 빠졌을 가능성이 큽니다. 직전에 수정한 부분을 확인하세요.
- **이미지가 안 나옴**: 파일 이름의 대소문자와 확장자(.jpg / .JPG)가 `data.js` 와 정확히 같은지 확인하세요. 폴더 이름은 작품 `id` 와 같아야 합니다.
- **용량**: GitHub 파일 1개당 100MB 이하, 저장소 전체 1GB 권장. 영상은 유튜브를 쓰므로 문제 없습니다.
- **원본 유지**: 사이트는 이미지·영상을 변형하지 않고 그대로 보여줍니다. (목록 썸네일은 화면에서만 잘라서 보이며 파일은 그대로입니다.)

## 6. 나중에 (선택)
개인 도메인(`이름.com`)을 쓰고 싶다면 Settings → Pages → Custom domain 에서 연결할 수 있고, 이때 Cloudflare를 DNS로 쓸 수 있습니다. 지금은 필요 없습니다.
