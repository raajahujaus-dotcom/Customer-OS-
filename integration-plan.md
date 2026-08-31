# Integration Plan

## Adapter approach

The product depends on capabilities, not vendors: company enrichment, contact enrichment, research search, document retrieval, spreadsheet export, presentation publishing, voice input, frontend access, CRM synchronization, and webhooks. Each provider adapter declares its authorization method, capabilities, limits, provenance behavior, and health status.

## Initial integrations

- **Google Sheets:** structured account output through the official API, an authorized connector, or MCP.
- **Apollo:** licensed company and professional-contact enrichment; API key stays server-side.
- **ZoomInfo:** optional licensed enrichment adapter; no restricted scraping.
- **Research providers:** authorized search and document retrieval with source metadata.
- **Gamma:** creates a presentation from an approved intelligence brief when an authorized interface is available.
- **Lovable:** optional frontend client consuming documented HTTPS endpoints.
- **Wispr Flow:** voice-to-text input at the operating-system or browser layer; no dependency on a private API is assumed.
- **CRM:** optional Salesforce, HubSpot, or generic webhook adapters, initially read-only.

## Safe demo behavior

The deployed portfolio demo uses representative sample data and clearly labels connectors as demo or adapter-ready. Live connections require explicit credentials and user authorization. Secrets are never exposed to the browser or committed.
