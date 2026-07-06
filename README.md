# Data Visualization Dashboard Backend

This project is the complete, scalable, and modular backend for a Data Visualization Dashboard. It uses **Next.js 15 App Router** to serve REST APIs and connects to **MongoDB Atlas** using **Mongoose**. 

## Folder Structure

```
├── jsondata.json                # (Provide your JSON data here)
├── src/
│   ├── app/api/dashboard/       # REST API Route Handlers
│   │   ├── route.ts             # GET /api/dashboard
│   │   ├── stats/route.ts       # GET /api/dashboard/stats
│   │   └── charts/route.ts      # GET /api/dashboard/charts
│   ├── lib/
│   │   └── mongodb.ts           # Mongoose Connection Utility (Cached for Serverless)
│   ├── models/
│   │   └── DataRecord.ts        # Mongoose Schema & Model
│   └── scripts/
│       └── seed.ts              # Database import/seed script
├── .env.local                   # Environment Variables
├── package.json
└── README.md
```

## Setup & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root of your project and add your MongoDB Atlas Connection String:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/dashboard?retryWrites=true&w=majority
```

### 3. Provide Data
Ensure that `jsondata.json` in the root folder contains the array of data objects you want to import. Note: if it's empty, the script will exit early.

### 4. Seed the Database
To import the data into MongoDB, removing duplicates automatically:
```bash
npm run seed
```
This is safe to execute multiple times (it will clear the existing collection and insert a fresh, de-duplicated set).

### 5. Start the Development Server
```bash
npm run dev
```

## API Documentation

### 1. `GET /api/dashboard`
Returns all records with support for filtering, pagination, sorting, and global search.

**Query Parameters:**
- **Pagination:** `page` (default 1), `limit` (default 50)
- **Sorting:** `sortBy` (default createdAt), `order` (asc | desc)
- **Search:** `search` (global keyword search across title, insight, topic, etc.)
- **Filters:** `end_year`, `topic`, `sector`, `region`, `pestle`, `source`, `country`, `city`, `start_year`, `likelihood`, `relevance`, `intensity`

**Example:**
`/api/dashboard?country=India&topic=oil&page=1&limit=20&sortBy=intensity&order=desc`

### 2. `GET /api/dashboard/stats`
Returns aggregated analytics.

**Response payload includes:**
- `totalRecords`
- `avgIntensity`, `avgLikelihood`, `avgRelevance`
- `totalCountries`, `totalTopics`, `totalRegions`, `totalSources`, `totalSectors`

### 3. `GET /api/dashboard/charts`
Returns data dynamically grouped for charts.

**Query Parameters:**
- `group_by`: The field to group by. Allowed values: `region`, `country`, `topic`, `sector`, `source`, `pestle`, `end_year`. (default: `sector`).

**Example:**
`/api/dashboard/charts?group_by=sector`
Returns an array of grouped documents containing `value` (sum of intensity), `count`, and average metrics per group.
