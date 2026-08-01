# Hanajichou

일본어 한자를 탐색하고 학습하기 위한 개인용 웹 애플리케이션입니다.

한자 학습 데이터는 Python 생성 스크립트로 준비하며, 생성된 데이터는 프론트엔드에 포함되어 별도의 데이터베이스 없이 사용할 수 있습니다.

## 주요 구성

- React 19
- TypeScript
- TanStack Router / TanStack Start
- Tailwind CSS
- Bun
- Python 한자 데이터 생성 스크립트
- Docker Compose
- PWA 지원

## 실행 방법

### Docker Compose

```bash
docker compose up -d --build
````

브라우저:

```text
http://SERVER_IP:8003
```

중지:

```bash
docker compose down
```

## 로컬 개발

```bash
bun install
bun run dev
```

빌드 및 코드 검사:

```bash
bun run build
bun run lint
```

## 한자 데이터

실제 애플리케이션 데이터:

```text
src/data/kanji.ts
```

생성 스크립트:

```text
scripts/generate_kanji.py
```

생성기 환경 준비:

```bash
python3 -m venv .venv-generator
source .venv-generator/bin/activate
pip install -r scripts/requirements-kanji-generator.txt
python scripts/generate_kanji.py
```

`data/kanji-generation.checkpoint.json`은 생성 작업의 진행 상태를 저장하는 런타임 파일이므로 Git 저장소에는 포함되지 않습니다.

## PWA

Web App Manifest, Service Worker, 홈 화면 아이콘 및 favicon을 포함합니다.

## 프로젝트 구조

```text
.
├── data/
├── public/
├── scripts/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── routes/
├── docker-compose.yml
└── Dockerfile
```

## 포트

기본 외부 포트는 `8003`이며 컨테이너 내부의 `3000`번 포트로 연결됩니다.
