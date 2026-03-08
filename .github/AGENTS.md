<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-03-09 | Updated: 2026-03-09 -->

# .github

## Purpose
GitHub Actions CI/CD 파이프라인 및 관련 설정을 담는 디렉토리.

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `workflows/` | GitHub Actions 워크플로우 정의 |

## For AI Agents

### Working In This Directory
- `deploy.yml`이 유일한 워크플로우이며, `main` 브랜치 push 시 OCI 서버에 SSH로 접속하여 Docker Compose 빌드 & 배포를 수행한다
- 시크릿: `OCI_HOST`, `OCI_USER`, `OCI_SSH_KEY` — GitHub repository secrets에 저장됨
- 배포 흐름: git pull → `docker compose build --no-cache` → `docker compose up -d` → `docker image prune -f`

### Key Files

| File | Description |
|------|-------------|
| `workflows/deploy.yml` | main push 시 OCI 서버 자동 배포 워크플로우 |

<!-- MANUAL: -->
