# FrameFind — Movie Search Application

A small React application for searching movies with the OMDb API. It includes movie posters, full details, ratings, pagination and a favourites list saved in the browser.

## What is included

- Search movies by title. Search waits briefly after typing (debouncing), so it does not send a request for every keystroke.
- Open a movie to view its plot, year, genre, director, cast, release date and available ratings.
- View the poster supplied by OMDb, with a fallback when a poster is unavailable.
- Move through search results using pagination.
- Add or remove favourites. Your list is saved in this browser with `localStorage` and remains after a refresh.
- Responsive layout for laptop and mobile screens.

## Before you start

You need:

- Node.js 20.19+ (or 22.12+).
- npm, which is installed with Node.js.
- An OMDb API key.

You can check Node and npm in Terminal:

```bash
node -v
npm -v
```

## Setup on macOS

1. Download and unzip the project.
2. Open the extracted `movie-search-app` folder in Visual Studio Code.
3. Open the built-in terminal in VS Code using **Terminal → New Terminal**.
4. Install the project packages:

   ```bash
   npm install
   ```

5. Get an API key from the OMDb website: <https://www.omdbapi.com/apikey.aspx>.
6. In the VS Code Explorer, find the file named `.env.example` in the project root. Make a copy of it and name the copy `.env` (the new filename is just `.env`, with no extra extension).
7. Open `.env`. Replace the example text with your own key, keeping this exact format:

   ```env
   VITE_OMDB_API_KEY=your_actual_key_here
   ```

   Do not add quotation marks or spaces around the `=` sign. Save the file.

8. Start the development server:

   ```bash
   npm run dev
   ```

9. Terminal will show a local address, usually `http://localhost:5173/`. Command-click the address, or copy it into Chrome.
10. Search for a title such as `Interstellar`. Open a result to see the details and ratings. Use the heart button to save a favourite.

## Important when changing the API key

Vite reads `.env` when the development server starts. If you create or edit `.env` while the server is running, stop the server with **Control + C** in Terminal and run `npm run dev` again.

## Useful commands

```bash
npm run dev      # start the local development server
npm run build    # create an optimized production build
npm run preview  # preview the production build locally
```

Run `npm run build` before submitting the assignment to check that the project compiles.

## Project structure

```text
movie-search-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## How the API is used

- Search uses the OMDb `s` parameter with a page number.
- Movie details use the movie's IMDb ID with the `i` parameter and request the full plot.
- The app reads the `Search`, `totalResults`, `Poster`, `Ratings`, `imdbRating` and other fields returned by OMDb.

The API key is used by the browser in this coursework version. Do not use this front-end setup as-is for a public production service where the key must remain private; a production app should call OMDb through a backend that keeps the key on the server.

## Notes

- Some titles do not have every rating source or a poster. In those cases the app shows `Not listed` or a poster fallback instead of breaking.
- Favourites are stored in the current browser and device. They are not synced between browsers or accounts.
- OMDb API access and results depend on the API key and the service's availability.
