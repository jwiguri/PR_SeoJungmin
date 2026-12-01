# 서정민 Game Designer Portfolio

게임 기획자로서의 자기소개와 기획 포트폴리오, 프로젝트 및 대외활동 경험을 한곳에 정리한 인터랙티브 자기 PR 웹페이지입니다. 페이지를 직접 기획·구성하고 AI를 활용해 웹으로 구현했으며, 각 메뉴에서 기획서 원문과 프로젝트별 담당 업무 및 제작 과정을 확인할 수 있습니다.

## 웹페이지 미리 보기

전체 파일을 내려받은 뒤 [`index.html`](./index.html) 파일을 클릭하면 웹페이지를 미리 볼 수 있습니다.

## 포트폴리오 바로 보기

웹페이지 또는 HTML 파일이 열리지 않는 경우 아래 링크에서 기획 포트폴리오를 직접 확인할 수 있습니다.

- [최애의 요리](./portfolio/portfolio-cooking.pdf)
- [안드로이드 저택](./portfolio/portfolio-android-house.pdf)
- [오퍼레이터 장비 프리셋](./portfolio/portfolio-equipment-preset.pdf)
- [프란시스와 가위바위보](./portfolio/portfolio-minigame.pdf)

## 이미지 관리

화면에 표시하는 이미지는 `assets/optimized/`의 크기별 WebP를 사용합니다. Activity 상세 화면과 사진 확대 보기는 큰 이미지를 사용하며, 기존 원본 파일은 보존합니다.

이미지를 추가하거나 교체한 뒤 Python과 Pillow가 설치된 환경에서 다음 명령으로 압축본과 `assets/image-variants.js` 목록을 갱신합니다.

```sh
python3 scripts/optimize-images.py
```

압축본, 목록 파일, 이미지를 참조하는 코드 변경을 함께 배포해야 합니다. 배포 시 `index.html`에서 변경된 JS/CSS의 버전 쿼리도 갱신합니다.
