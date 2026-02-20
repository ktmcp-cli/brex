# Brex KYC CLI - Agent Instructions

This is the Brex KYC CLI, part of the KTMCP project.

## What This CLI Does
- Search for companies by name, number, LEI, or ISIN
- Deep search for detailed company information
- Retrieve company announcements and filings
- Monitor companies for changes
- Set up notifications for company updates

## Authentication
Uses Bearer token authentication with an API key.

## Common Commands
- `brex config set --api-key KEY` - Configure credentials
- `brex search name US "Company Name"` - Search by name
- `brex company <id>` - Get company details
- `brex monitor list` - List monitored companies

## API Reference
https://api.kompany.com/ (powers Brex KYC)
