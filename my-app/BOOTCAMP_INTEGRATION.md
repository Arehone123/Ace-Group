# Bootcamp Events Integration

> **Status (19 December 2026, website redesign branch).** The website does not
> register anyone for bootcamps. Registration, listings and certificate
> verification happen on the bootcamp platform at
> https://bootcamps.acetheacademia.org. The website links there, and the home and
> `/events` pages list upcoming bootcamps from `GET /api/v1/discover` (read-only,
> via `src/lib/bootcampOrganizerClient.js` and `src/components/UpcomingBootcamps.jsx`).
> The in-site registration form (`src/components/BootcampRegistration.jsx`) and the
> GitHub JSON approach (`src/lib/bootcampApi.js`) described below are **not used**.
> They are kept for reference and can be deleted once you agree.

This document explains how the Ace the Academia website connects to the Bootcamp-Organiser repository to display events.

## How It Works

The Events page (`src/pages/Events.jsx`) fetches bootcamp data from the GitHub repository **Ace-The-Academia/Bootcamp-Organiser** and displays them dynamically.

## Data Format

The integration supports two approaches:

### Option 1: Single JSON File (Recommended)

Create a `bootcamps.json` file in the root of the Bootcamp-Organiser repository:

```json
[
  {
    "id": "ai-n8n-automation-bootcamp",
    "slug": "ai-n8n-automation",
    "title": "AI n8n Automation Bootcamp",
    "name": "AI n8n Automation Bootcamp",
    "summary": "A practical live programme for building AI-powered automations with n8n, APIs, AI agents and cloud deployment.",
    "description": "A practical live programme for building AI-powered automations with n8n, APIs, AI agents and cloud deployment.",
    "price": "R720",
    "dateRange": "Starts 29 August 2026",
    "startDate": "2026-08-29",
    "duration": "6 weeks",
    "delivery": "Live online via Zoom",
    "host": "Ace the Academia",
    "paymentInfo": "Once-off payment | Full programme access",
    "tags": ["n8n", "AI workflows", "APIs", "AI agents", "Cloud deployment", "FastAPI"],
    "number": "01",
    "includes": [
      "Live interactive classes",
      "Hands-on weekly projects",
      "Workflow templates and resources",
      "Certificate of completion",
      "Recordings and lifetime resource access",
      "WhatsApp and community support"
    ],
    "outcomes": [
      "Build reliable n8n workflows from scratch",
      "Connect external tools through APIs and webhooks",
      "Add AI and LLM steps to business workflows",
      "Design basic AI agents with tools and memory",
      "Deploy automation infrastructure in the cloud",
      "Connect FastAPI services to automation systems"
    ],
    "phases": [
      {
        "number": "01",
        "label": "Week 1",
        "title": "Automation Foundations",
        "items": [
          "Workflow automation principles",
          "n8n architecture",
          "Nodes, triggers and webhooks",
          "Real-world use cases"
        ]
      },
      {
        "number": "02",
        "label": "Week 2",
        "title": "APIs and Integrations",
        "items": [
          "REST API basics",
          "GET, POST and PUT requests",
          "Connecting external systems",
          "First API workflow"
        ]
      }
    ]
  },
  {
    "id": "web-development-bootcamp",
    "slug": "web-development",
    "title": "Web Development Bootcamp",
    "summary": "Learn modern web development with React, Node.js and cloud deployment.",
    "price": "R1200",
    "dateRange": "Starts September 2026",
    "duration": "8 weeks",
    "delivery": "Live online",
    "host": "Ace the Academia",
    "tags": ["React", "Node.js", "Full-stack", "Web development"]
  }
]
```

### Option 2: Individual JSON Files

Alternatively, create a `/bootcamps` folder with individual JSON files:

```
Bootcamp-Organiser/
├── bootcamps/
│   ├── ai-n8n-automation.json
│   ├── web-development.json
│   └── data-science.json
└── README.md
```

## Fetching Mechanism

The integration automatically:

1. **First**, tries to fetch `/bootcamps.json` from the repository root
2. **Then**, if that fails, tries to fetch from `/bootcamps/` directory
3. **Falls back** to local bootcamp data if both fail (graceful degradation)

## Field Mapping

The Events page accepts flexible field names to support different data structures:

| Display | Accepted Fields |
|---------|-----------------|
| Title | `title`, `name` |
| Summary | `summary`, `description` |
| Price | `price` |
| Date | `dateRange`, `startDate` |
| Duration | `duration` |
| Delivery | `delivery` |
| Host | `host` |
| Curriculum items | `phases[].items`, `phases[].topics` |
| Includes | `includes[]` |
| Outcomes | `outcomes[]` |
| Tags | `tags[]` |

## How to Update

1. **Push bootcamp data** to `https://github.com/Ace-The-Academia/Bootcamp-Organiser`
2. **Create or update** `bootcamps.json` (or individual JSON files in `/bootcamps/`)
3. **The website will automatically fetch** the updated data within 1 hour (cached)

## Clearing Cache (Development)

To test without waiting for the cache to expire, you can call:

```javascript
import { clearBootcampCache } from '../lib/bootcampApi';
clearBootcampCache();
```

Then refresh the page.

## GitHub API Rate Limiting

- Unauthenticated requests: 60 requests/hour per IP
- For production, consider using a GitHub Personal Access Token in the API calls

## Example Repository Structure

```
Bootcamp-Organiser/
├── bootcamps.json          # Main bootcamp data file
├── README.md               # Documentation
├── bootcamps/              # Optional: individual bootcamp files
│   ├── ai-n8n.json
│   ├── web-dev.json
│   └── data-science.json
└── .github/
    └── workflows/          # Optional: CI/CD for publishing bootcamps
        └── publish.yml
```

## Testing the Integration

1. Create a test bootcamp in `bootcamps.json`
2. Push to GitHub
3. Wait up to 1 hour or clear cache
4. Visit the Events page to see the new bootcamp displayed

## Troubleshooting

- **Bootcamps not showing?** Check browser console for errors
- **Still seeing old data?** Clear the browser cache (cached for 1 hour)
- **404 errors?** Verify the repository URL and file structure
- **Fetch timeouts?** Check GitHub API status at https://www.githubstatus.com
