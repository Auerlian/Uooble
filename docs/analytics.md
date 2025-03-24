## 📊 Analytics API Documentation

This document describes the endpoints exposed by the **Analytics** REST API in your JHipster-based Spring Boot application. These routes are available under the base path:

```
/api/analytics
```

---

### 🛡️ Authentication

Most endpoints require the user to be authenticated. Some endpoints (like `/analytics`) require **admin** privileges.

| Endpoint                                 | Access Required |
| ---------------------------------------- | --------------- |
| `POST /analytics/session-track`          | `ROLE_USER`     |
| `GET /analytics/society-statistics/{id}` | `ROLE_USER`     |
| `GET /analytics/leaderboard-statistics`  | `ROLE_USER`     |
| `GET /analytics/admin-statistics`        | `ROLE_ADMIN`    |

---

## 📘 Endpoints

### 3. `POST /api/analytics/session-track`

Track a user session for a specific page. This endpoint is called when a user **leaves a page**, and is important for generating meaningful session data.

#### 📥 Request Body (SessionTrackingDTO)

```json
{
  "startTime": "2025-03-20T10:00:00Z",
  "endTime": "2025-03-20T10:10:00Z",
  "browser": "Chrome",
  "deviceType": "DESKTOP",
  "pageId": 3
}
```

| Field        | Type      | Required | Description                      |
| ------------ | --------- | -------- | -------------------------------- |
| `startTime`  | `Instant` | ✅       | When the session started         |
| `endTime`    | `Instant` | ✅       | When the session ended           |
| `browser`    | `String`  | ❌       | Browser name (e.g., Chrome)      |
| `deviceType` | `Enum`    | ✅       | One of `DESKTOP`, `MOBILE`, etc. |
| `pageId`     | `Long`    | ✅       | ID of the `Page` entity viewed   |

#### ✅ Response

- `200 OK` – session saved successfully

#### ❌ Errors

- `400 Bad Request` – invalid or non-existent page ID

---

### 4. `GET /api/analytics/society-statistics/{id}`

Retrieve analytics for a specific society by ID. This includes:

- Page views over the past 7 days, 4 weeks, and 12 months
- Average session duration
- Distribution of session lengths

#### 📥 Path Parameter

- `id`: Society ID

#### 🔁 Response (SocietyAnalyticsDTO)

```json
{
  "last7DaysViews": [
    { "label": "2025-03-14", "count": 2 },
    { "label": "2025-03-15", "count": 0 }
  ],
  "last4WeeksViews": [{ "label": "2025-03-10", "count": 5 }],
  "last12MonthsViews": [{ "label": "2025-03", "count": 12 }],
  "averageTimeSpentSeconds": 187.3,
  "timeSpentDistributionBins": [
    { "rangeStart": 0, "rangeEnd": 60, "count": 5 },
    { "rangeStart": 61, "rangeEnd": 120, "count": 2 }
  ]
}
```

---

### 5. `GET /api/analytics/leaderboard-statistics`

Returns the top 5 societies by total page views, along with a catch-all `"Other"` group for everything else.

#### 🔁 Response (TopSocietiesByViewsDTO)

```json
{
  "top5Societies": [
    { "societyName": "Chess Club", "views": 18 },
    { "societyName": "Drama Society", "views": 12 }
  ],
  "other": {
    "societyName": "Other",
    "views": 26
  }
}
```

---

### 6. `GET /api/analytics/admin-statistics`

Returns **site-wide analytics** for admins. Includes:

- Browser usage distribution
- Device usage distribution
- Number of unique visitors (based on IP) in the past 7 days
- Views per day for the last 7 days

#### 🔁 Response (SiteWideAnalyticsDTO)

```json
{
  "browserDistribution": {
    "Chrome": 12,
    "Firefox": 5
  },
  "deviceDistribution": {
    "DESKTOP": 10,
    "MOBILE": 7
  },
  "uniqueVisitorsLast7Days": 14,
  "last7DaysViews": [
    { "label": "2025-03-14", "count": 2 },
    { "label": "2025-03-15", "count": 0 },
    { "label": "2025-03-16", "count": 1 },
    { "label": "2025-03-17", "count": 3 },
    { "label": "2025-03-18", "count": 2 },
    { "label": "2025-03-19", "count": 4 },
    { "label": "2025-03-20", "count": 1 }
  ]
}
```

---

## 🧪 Testing Notes

- You can test all endpoints using tools like **Postman** or **curl**, but remember to include an auth token if needed.
- The frontend can call `POST /session-track` on `window.onbeforeunload` or `ngOnDestroy` for tracking.
- Session data is only meaningful when pages and societies are properly linked in your entity relationships.

---

## 📌 Related Entities

- **Session**: Represents a user's view session on a page.
- **Page**: Represents a route/page in your frontend app, optionally linked to a society.
- **Society**: The core grouping unit for student clubs, used to filter analytics.

---

## 🚀 Future Suggestions

- Add filtering support (e.g. time range queries)
- Allow society admins to see only their own stats
- Include device/browser breakdowns
- Expose `GET /api/analytics/user-statistics` to view user-specific patterns
