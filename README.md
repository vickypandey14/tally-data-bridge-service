# Tally Agent & Cloud Sync Service

A Node.js service that acts as a bridge between Tally accounting software and cloud integration platforms. This agent retrieves data from Tally via its ODBC interface and provides RESTful endpoints for cloud synchronization.

## Features

- Health check endpoint for service monitoring
- Retrieve companies from Tally
- Retrieve ledgers from Tally
- Automatic Tally connection detection with retry logic
- Background sync monitoring
- File-based logging
- Modular and organized code structure
- Clean, maintainable codebase

## Prerequisites
:
```bash
git clone https://github.com/vickypandey14/tally-data-bridge-service.git
cd tally-data-bridge-service
```

Before running this project, ensure you have:
- Node.js 22 or higher
- npm (Node Package Manager)
- Tally ERP with ODBC server enabled on port 9000

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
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

```
GET /health
```
Returns: `{ status: 'Agent running' }`

### Fetch Companies
```
POST /tally/companies
```
Returns: XML response from Tally containing all companies

### Fetch Ledgers
```
POST /tally/ledger
```
Request body:
```json
{
  "company": "Company Name"
}
```
Returns: XML response from Tally containing ledgers
Configuration constants can be found in `src/constants/index.js`:

- `TALLY_URL`: Tally ODBC server URL (default: `http://localhost:9000`)
- `PORT`: Server port (default: `4545`)
- `HOST`: Server host (default: `127.0.0.1`)
- `SYNC_INTERVAL`: Background sync interval in milliseconds (default: 1 hour)
- `TALLY_TIMEOUT`: Connection timeout for Tally requests (default: 2000ms)

## Logging

Application logs are stored in:
- Windows: `%APPDATA%/TallyAgent/agent.log`
- Unix: `./TallyAgent/agent.log`

## Requirements

- Node.js 18+
- Tally with ODBC Server enabled on port 9000

## Dependencies

- **express**: Web framework
- **body-parser**: Middleware for parsing JSON
- **axios**: HTTP client for API requests
- **chalk**: Terminal color output
- **xml2js**: XML parsing (included for future enhancements)

## Build

To create a standalone executable for Windows:
```bash
npm run build
```

This generates `tally-agent.exe` (requires `pkg` to be installed globally)

## License

ISC

## Author

**Vivek Chandra Pandey** - ByteWebster

### Connect with me:
- GitHub: [@vickypandey14](https://github.com/vickypandey14)
- Project: [Tally Data Bridge Service](https://github.com/vickypandey14/tally-data-bridge-service)