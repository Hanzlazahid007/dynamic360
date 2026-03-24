# Event Management Project

This project is a React-based application for managing and browsing events. It features a landing page, a contact page, and a dynamic events listing page with advanced filtering and location-based features.

## Technologies Used

- **React**: Core library for building the user interface.
- **Vite**: Modern build tool for fast development.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Lucide React**: Icon library for consistent visual elements.
- **TypeScript**: Typed JavaScript for better code quality and developer experience.

## How to Run the Project

1.  **Clone the repository**:
    ```bash
    git clone [repository-url]
    cd project
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the app**:
    The app will be available at `http://localhost:5173`.

## Features

- **Landing Page**: A welcoming home page displaying key highlights.
- **Contact Page**: A functional contact form for user inquiries.
- **Events Browsing**:
    - **Dynamic Search Bar**: Filters events in real-time by name or location.
    - **Category Filtering**: Quick access to events by category (Music, Food, Technology, etc.).
    - **Dynamic Data Simulation**: Loads event data using a simulated fetch with a loading state.
    - **Smart Pagination**: Smooth navigation through multiple pages of events.
    - **Geographic Distance**: Calculates and displays the distance from your current location to the event venue using the Haversine formula.
