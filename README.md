# dawn-order-api (INPUT / brownfield)

Intentionally messy starting snapshot for Project Dawn Task 7kxbfa51.

Known issues:
- Coupled route/service logic in src/server.ts
- Raw process.env reads (no boot validation)
- Real tax calculation defect
- Flaky order-id test (Date.now / Math.random)
- Loose TypeScript settings
- Single-stage Dockerfile
- Incomplete CI workflow

Record from a fresh copy. Fix everything ON CAMERA.
