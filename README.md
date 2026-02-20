![Banner](https://raw.githubusercontent.com/ktmcp-cli/brex/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Brex KYC CLI

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with Brex.

Retrieve company data, monitor business registers, and perform KYC/compliance checks from the command line using the Brex KYC API (powered by Kompany).

## Installation
```bash
npm install -g @ktmcp-cli/brex
```

## Quick Start
```bash
brex config set --api-key YOUR_API_KEY
brex search name US "Acme Corp"
brex company <company-id>
```

## Commands

### Configuration
```bash
brex config set --api-key KEY
brex config show
```

### Search Companies
```bash
brex search name <country> <name>     # Search by name
brex search number <country> <number>  # Search by registration number
```

### Deep Search
```bash
brex deepsearch name <country> <name>  # Deep search by name
brex deepsearch number <country> <number>  # Deep search by number
brex deepsearch lei <lei>              # Search by LEI (Legal Entity Identifier)
brex deepsearch isin <isin>            # Search by ISIN
```

### Company Details
```bash
brex company <companyId>           # Get company details
brex announcement <companyId>      # Get company announcements
```

### Monitoring
```bash
brex monitor list                  # List monitored companies
brex monitor register <companyId>  # Register for monitoring
brex monitor unregister <companyId>  # Unregister
brex monitor change-types          # List available change types
```

### Notifications
```bash
brex notify list                   # List notifications
brex notify register <companyId>   # Register for notifications
brex notify unregister <companyId> # Unregister
```

## Country Codes
Use ISO 3166-1 alpha-2 country codes (e.g., US, GB, DE, FR).

## Why CLI > MCP?
No server to run. No protocol overhead. Just install and go.

## License
MIT — Part of the [Kill The MCP](https://killthemcp.com) project.
