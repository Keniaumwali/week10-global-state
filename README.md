# Rwanda Explorer Trips

**A React-based trip planning application for exploring Rwanda.**

## Student Information

- **Student Name:** Umwali Keza Kenia
- **Student ID:** 29079
- **Project:** Week 10 – Advanced Frontend Web Development

## Project Overview

Rwanda Explorer Trips helps users discover destinations in Rwanda, organize activities into a three-day itinerary, manage their travel budget, and complete a simulated booking.

The application demonstrates modern React state management using Redux Toolkit, React Context, and TanStack Query.

## Technologies Used

- React 19
- Vite
- Tailwind CSS v4
- Redux Toolkit
- React Redux
- React Context API
- TanStack Query
- React Router
- Vitest
- React Testing Library

## Main Features

### 1. Destinations
- Browse Rwanda destinations.
- Search destinations.
- Filter by destination type and province.
- View available activities and their estimated costs.
- Add activities to an itinerary.

### 2. Itinerary Management
- Organize activities across three days.
- Add and remove activities.
- Reorder activities.
- Move activities between days.
- Add notes to activities.

### 3. Budget Management
- Set a travel budget in RWF.
- Calculate total activity costs.
- View remaining budget.
- Display spending progress.
- Show an over-budget warning.

### 4. Booking
- Enter traveller information.
- Review itinerary details.
- Submit a simulated booking.
- Display booking success or failure.
- Generate a booking reference after success.

### 5. User Session
- Log in with a name and email.
- Log out.
- Reset itinerary and booking state on logout.

### 6. Preferences
- Switch between light and dark themes.
- Switch between RWF and USD.
- Use a fixed demonstration conversion rate of 1 USD = 1,450 RWF.

### 7. Persistence
The application saves itinerary, budget and preferences in browser local storage. Authentication and booking information are not persisted.

## State Management Plan

| State | Management | Reason |
|---|---|---|
| Destinations | TanStack Query | Server data fetching and caching |
| Itinerary | Redux Toolkit | Shared client-side trip data |
| Budget | Redux Toolkit | Shared budget calculations |
| Booking | Redux Toolkit | Asynchronous booking status |
| Authentication | React Context | Login session information |
| Preferences | Redux Toolkit | Theme and currency settings |
| Persistence | localStorage | Retain selected state after refresh |

### Redux Selectors

Memoized selectors are used to calculate derived information:

- `selectItineraryCount`
- `selectActivitiesByDay`
- `selectItineraryCost`
- `selectTotalSpending`
- `selectRemainingBudget`
- `selectIsOverBudget`
- `selectBudgetPercentage`

## Project Structure

```text
week10-global-state/
├── public/
│   └── data/
│       └── destinations.json
├── src/
│   ├── api/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── features/
│   │   ├── booking/
│   │   ├── budget/
│   │   ├── destinations/
│   │   ├── itinerary/
│   │   └── preferences/
│   ├── hooks/
│   ├── pages/
│   ├── tests/
│   └── utils/
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Enter the project directory:

```bash
cd week10-global-state
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Testing

Run the test suite:

```bash
npm test
```

The current test suite contains 16 tests covering itinerary operations, unique IDs, selectors, budget calculations and over-budget conditions.

Run ESLint:

```bash
npm run lint
```

Build the production application:

```bash
npm run build
```

## Screenshots

Add screenshots of the completed application here:

- Dashboard and destinations
- Destination search and filters
- Three-day itinerary
- Budget and over-budget warning
- Booking process
- Dark mode
- Redux DevTools

## Deployment

**Live Application:** ADD_YOUR_DEPLOYED_APP_URL

## Tutorial Video

**Video Demonstration:** ADD_YOUR_VIDEO_LINK

The demonstration should cover the application features, state management, Redux DevTools, React DevTools and automated tests.

## Author

**Umwali Keza Kenia**  
Student ID: 29079  
Rwanda Explorer Trips – 2026
