# Japan Journey - Travel Itinerary Planner 🇯🇵

A modern, sleek, and beautiful React web application built for visualizing and tracking a multi-destination travel itinerary. The application features a dark glassmorphism aesthetic, interactive maps, and a multi-view comprehensive calendar system to track your trips day-by-day.

## 🌟 Key Features

### 📍 Interactive Map View
A fully functional geographical representation of your trip. The map features beautiful custom markers for each city that light up as you select them. Clicking on a destination automatically centers the view and displays detailed information in a flush side-panel without overlapping the map content.

![Map View](./screenshots/map_view.png)

### 🗓️ Versatile Calendar Views
The application offers three distinct ways to view your travel itinerary timeline:

**1. Timeline**
A modern event-based vertical timeline detailing your arrival, departure, and stop numbers.
![Timeline View](./screenshots/timeline_view.png)

**2. Table View**
A clear, scannable data grid for quick glances at durations, hotels, and average weather expectations for each stop.
![Table View](./screenshots/table_view.png)

**3. Trip Calendar (Monthly Grid)**
A classic calendar grid representing the visual span of your trip. Vibrant, colorful pills overlay the dates to show where you will be staying every night. Events dynamically adapt to flow gracefully across weekends and multiple weeks.
![Monthly Grid](./screenshots/monthly_grid.png)

### ℹ️ Dynamic Split-View Detail Panel
No more annoying popups obstructing your view! Selecting any destination—whether from the map, the timeline, the table, or the monthly grid—seamlessly slides in a rich, interactive detail panel on the right side of the screen. This panel features:
- Breathtaking image headers of the destination.
- Precise dates and total nights.
- Accommodation details and estimated budget options.
- Weather averages.
- A curated list of top points of interest to explore.

## 🚀 Getting Started

1. Ensure you have [Node.js](https://nodejs.org/) installed on your machine.
2. Clone this repository and navigate to the project directory in your terminal.
3. Install the required packages using npm:
   ```bash
   npm install
   ```
4. Start the development server locally:
   ```bash
   npm run dev
   ```
5. Open your local browser to the port allocated by Vite (usually `http://localhost:5173/`).

## 🛠️ Built With

*   **React** - The core UI Library
*   **Vite** - Extremely fast Build Tool & Dev Server
*   **React Leaflet & Leaflet** - Advanced Interactive Maps
*   **Lucide React** - Modern crisp SVG Iconography
*   **Vanilla CSS** - Handcrafted styling with CSS variables and flexbox/grid
