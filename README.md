# Feature Flag Platform (MVP)

A serverless feature flag platform for A/B testing with edge delivery.

## Local Setup

1. `cd packages/api && npm install && npm run build`
2. `docker-compose up -d`
3. `cd packages/edge && npm install -g wrangler && wrangler dev`
4. `cd packages/admin && npm install && npm run dev`

- Admin: http://localhost:5173
- API: http://localhost:3000
- Edge: http://127.0.0.1:8787?user_id=123
