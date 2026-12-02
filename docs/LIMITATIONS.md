# Honest Limitations & Future Scope

1. **Simulated SOAR Actions**: Host isolation, firewall null-routing, and token revocation are simulated via API callbacks rather than live kernel EDR/firewall integrations.
2. **Static Export vs. Dynamic API Routes**: GitHub Pages hosts the static export; full API routes (`/api/*`) require a Node.js runtime (`npm run dev` or `npm start`).
3. **Synthetic Telemetry**: Seeded events are synthetic demo data; live feeds are pulled from public CISA KEV and Abuse.ch endpoints.
4. **Future Scope**: Apache Kafka ingestion buffer, eBPF Linux sensor, and local LLM integration.
