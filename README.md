# Sports Match Live Tracker

A React-based web application that displays live sports match data, with dynamic updating, filtering, and sorting functionalities. The application fetches live match data via an API and shows real-time updates on match scores and status. Users can filter matches by league, search by team name, sort matches, and mark their favorite matches.

---

## Features

- **Live Sports Data**: Displays ongoing matches, with auto-updating every 5–10 seconds.
- **Dynamic Match Updates**: 
  - New matches are highlighted for 1 second with a green background.
  - Removed matches are highlighted for 1 second with a red background.
- **Filtering**: Filter matches by league.
- **Search by Team Name**: Search for matches by home or away team.
- **Sorting**: Sort matches by time, result, or alphabetical order (home team).
  - NOTE: New matches always go to top so sorting is done for new and rest matches
- **Favorites**: Mark matches as favorites, which will push them to the top of the list with an animation.
- **Error Handling**: Handle API errors gracefully with retry mechanism.
- **Responsive Design**: Tailwind CSS is used for styling, ensuring the app is responsive on different devices.
- **Loading States**: Display loading coundown info after fetching match data.

---

## Folder Structure
  /src
    /components
      Filters.tsx         // Renders and handle filters
      MatchCard.tsx       // Renders individual match data
      MatchesList.tsx     // Renders list of matches with virtual scrolling and dynamic updates
    /types
      index.ts            // Types for match data and other necessary data types
    /hooks
      useMatches.ts       // Handles API requests and error retries
  index.css               // Global styles (Tailwind CSS setup)
  App.tsx                 // Main app component
  main.tsx                // Entry point for the application
  vite.config.js          // Vite configuration
  package.json            // Project dependencies and scripts


## Setup Instructions

1. Install Node.js (v18+ recommended)
2. Clone or copy the project into a new directory
3. Install dependencies:

```bash
npm install
```

4. Start the development servers (frontend):

```bash
npm run dev
```

5. Open your browser at (http://localhost:5173)