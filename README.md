# 📊 Blackcoffer Data Visualization Dashboard

A modern full-stack analytics dashboard built with **Next.js**, **MongoDB**, and **Recharts** that visualizes large datasets through interactive charts, filters, and real-time analytics.

> This project was developed as part of the Blackcoffer Full Stack Software Engineer assignment.

---

## 🚀 Features

### 📈 Interactive Dashboard
- Analytics overview cards
- Interactive charts
- Dynamic filtering
- Search functionality
- Responsive design
- Dark mode support

### 📊 Data Visualization
- Intensity Analysis
- Likelihood Analysis
- Relevance Analysis
- Country Distribution
- Region Distribution
- Sector Analysis
- Topic Analysis
- Source Analysis
- PESTLE Analysis
- End Year Trends

### 🎛️ Filters
- End Year
- Topic
- Sector
- Region
- Country
- City
- Source
- PESTLE
- Search

All filters work together and update the dashboard dynamically.

---

# 🛠 Tech Stack

## Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts
- Lucide Icons

## Backend

- Next.js Route Handlers
- TypeScript
- MongoDB Atlas
- Mongoose

---

# 📂 Folder Structure

```
.
├── app
│   ├── api
│   ├── dashboard
│   ├── layout.tsx
│   └── page.tsx
│
├── components
│   ├── charts
│   ├── cards
│   ├── filters
│   ├── table
│   └── ui
│
├── hooks
│
├── lib
│
├── models
│
├── services
│
├── scripts
│
├── types
│
├── utils
│
├── public
│
└── jsondata.json
```

---

# 📦 Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project

```bash
cd blackcoffer-dashboard
```

Install dependencies

```bash
npm install
```

---

# ⚙️ Environment Variables

Create a `.env.local`

```env
MONGODB_URI=your_mongodb_connection_string
```

---

# 🌱 Seed Database

Import the provided JSON data into MongoDB.

```bash
npm run seed
```

---

# ▶️ Run Development Server

```bash
npm run dev
```

Application will start on

```
http://localhost:3000
```

---

# 📡 API Endpoints

## Dashboard Data

```
GET /api/dashboard
```

### Query Parameters

| Parameter | Description |
|------------|-------------|
| page | Page number |
| limit | Number of records |
| search | Global search |
| country | Filter by country |
| city | Filter by city |
| region | Filter by region |
| topic | Filter by topic |
| sector | Filter by sector |
| source | Filter by source |
| pestle | Filter by PESTLE |
| end_year | Filter by end year |
| sortBy | Sort field |
| order | asc / desc |

Example

```
GET /api/dashboard?country=India&topic=oil&page=1&limit=20
```

---

## Statistics

```
GET /api/dashboard/stats
```

Returns

- Total Records
- Average Intensity
- Average Relevance
- Average Likelihood
- Total Countries
- Total Topics
- Total Regions
- Total Sources
- Total Sectors

---

## Charts

```
GET /api/dashboard/charts
```

Returns aggregated data for charts.

---

# 📊 Dashboard Components

## Statistics Cards

- Total Records
- Average Intensity
- Average Likelihood
- Average Relevance
- Countries
- Topics
- Sources

---

## Charts

- Bar Chart
- Pie Chart
- Line Chart
- Area Chart
- Scatter Chart
- Radar Chart
- Treemap

---

## Data Table

Features

- Pagination
- Sorting
- Search
- Filtering
- Responsive Layout
- Sticky Header
- CSV Export

---

# 🎨 UI Features

- Responsive Layout
- Mobile Friendly
- Tablet Support
- Desktop Optimized
- Dark Mode
- Loading Skeletons
- Empty States
- Error Handling
- Smooth Animations

---

# ⚡ Performance Optimizations

- MongoDB Aggregation Pipeline
- Indexed Queries
- Server-side Filtering
- Lazy Loaded Charts
- Optimized API Responses
- Reusable Components
- Memoized Computations

---

# 📱 Responsive Design

Supports

- Desktop
- Laptop
- Tablet
- Mobile

---

# 📋 Available Scripts

```bash
npm run dev
```

Start development server.

```bash
npm run build
```

Build production application.

```bash
npm run start
```

Start production server.

```bash
npm run lint
```

Run ESLint.

```bash
npm run seed
```

Import JSON dataset into MongoDB.

---

# 📄 Dataset

The application uses the provided `jsondata.json` dataset and stores it in MongoDB. All visualizations and analytics are generated from this dataset.

---

# 🔮 Future Improvements

- Authentication
- User Dashboard Preferences
- Saved Filters
- Real-time Analytics
- PDF Export
- Excel Export
- Scheduled Reports
- Advanced Search
- Dashboard Themes

---

# 👨‍💻 Author

**Bhavendra Kumar**

- Full Stack Developer
- Next.js | TypeScript | MongoDB | Node.js

---

## ⭐ If you found this project useful, consider giving it a star.
