# Tally Agent

A local integration agent that bridges Tally ERP with external applications through REST API endpoints. This service runs on your machine and communicates with Tally's ODBC server to retrieve and expose Tally data in a standardized format.

## Overview

Tally Agent is a Node.js-based service that:
- Provides REST API endpoints to query and retrieve Tally ERP data
- Connects to Tally's ODBC server running on port 9000
- Exports Tally data in XML format for external integrations
- Supports multiple data sources and query types for flexible data retrieval
- Maintains activity logs for debugging and monitoring
- Includes health check endpoints for service monitoring

## Prerequisites

Before running this project, ensure you have:
- Node.js (v14 or higher) installed on your machine
- Tally ERP (with ODBC server enabled on port 9000)
- npm (Node Package Manager)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/vickypandey14/tally-data-bridge-service.git
cd tally-data-bridge-service
```

2. Install dependencies:
```bash
npm install
```

## Running the Service

Start the Tally Agent service:
```bash
npm start
```

The agent will start on port 4545 and automatically attempt to connect to your Tally instance. You should see output similar to:
```
==================================================
          TALLY AGENT & CLOUD SYNC SERVICE        
==================================================

 [INFO] Agent Server Initialized
 [INFO] Listening on http://127.0.0.1:4545
 [WAIT] Attempting to warm up connection with Tally...
 [SUCCESS] Connected to Tally successfully!
```

## API Endpoints

### Health Check
- Endpoint: `GET /health`
- Returns the current status of the agent service
- Response: `{ "status": "Agent running" }`

### Tally Data Query
- Endpoint: `POST /tally/query`
- Retrieves data from Tally based on custom ODBC queries
- Request Body: JSON object with query parameters
- Response: XML formatted Tally data

## Supported Query Types

The agent supports querying various Tally data sources including:
- Masters (Companies, Ledgers, Cost Centers, Stock Items)
- Transactions (Vouchers, Invoices, Purchase Orders)
- Reports and Analytics
- Customizable ODBC-based queries

New endpoints can be easily added by extending the API routes in `index.js`.

## Configuration

The service logs all activities to a file located at:
- Windows: `%APPDATA%\TallyAgent\agent.log`

## Building Executable

To create a standalone Windows executable:
```bash
npm run build
```

This generates `tally-agent.exe` that can be run without Node.js installed.

## Troubleshooting

If you see the error "Could not connect to Tally":
1. Verify Tally is running on your machine
2. Ensure ODBC server is enabled in Tally settings
3. Confirm Tally is listening on port 9000
4. Check Windows Firewall isn't blocking port 9000

The service will automatically retry the connection every 5 seconds.

## Project Structure

```
tally-agent/
  index.js           - Main application file
  package.json       - Project dependencies and metadata
  .gitignore         - Files to exclude from git
  README.md          - This file
  agent.log          - Application logs (generated at runtime)
```

## License

ISC

## Author

Vivek Chandra Pandey - ByteWebster
