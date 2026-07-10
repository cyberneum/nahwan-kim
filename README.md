# nahwan.kim

Interactive personal portfolio for Nahwan Kim, built around two ways to explore:

- **Village mode** — a Three.js world where portfolio content lives inside interactive spaces.
- **CLI mode** — a terminal-style interface for navigating experience, projects, and skills.

## Stack

- Next.js 16 and React 19
- TypeScript and Tailwind CSS 4
- Three.js, React Three Fiber, and Drei
- Docker Compose and Nginx

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npm run build
```

## Deployment

The application is packaged as a standalone Next.js server and deployed to OCI with Docker Compose behind the host Nginx reverse proxy. Pushes that change application or deployment files trigger the GitHub Actions deployment workflow.
