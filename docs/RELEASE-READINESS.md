# Release readiness summary

Type this in the center editor as `release-readiness-summary.md`. Save with File, then Save. Export it with File, then Export to PDF, and save it as `deliverables-live/final output 2.pdf`.

Release readiness

Defect versus flake. The tax failure is a real defect. Tax used the first item quantity, so the fixture returned 0.2 instead of 12. orderService now sets tax to the full subtotal times taxRate. Subtotal 120 at 10 percent is tax 12 and total 132. The order-id mismatch is a flake from Date.now and Math.random. now and random are injected so the test can freeze the clock. The test was kept.

Environment. Zod validates boot config. Development and test use safe defaults, so CI boots without a local env file. Production refuses to start when API_KEY is missing.

Acceptance budget. ci.yml runs typecheck and tests, then a Docker image build. Each job times out at 10 minutes. The image is Node 20 slim, multi-stage, and runs as a non-root user. The budget is a green GitHub Actions run under 10 minutes.
