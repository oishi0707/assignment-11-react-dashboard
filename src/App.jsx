import { useEffect, useMemo, useRef, useState } from 'react';

const API_URL = 'https://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY?.trim();
const STORAGE_KEY = 'framefind-favourites-v1';
const PAGE_SIZE = 10;
const QUICK_SEARCHES = ['Interstellar', 'The Dark Knight', 'Dune'];

function readFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function posterUrl(poster) {
  if (!poster || poster === 'N/A') return '';
  return poster.startsWith('http://') ? poster.replace('http://', 'https://') : poster;
}

function Icon({ name, size = 18, filled = false }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (name === 'search') return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>;
  if (name === 'heart') return <svg {...common} fill={filled ? 'currentColor' : 'none'}><path d="M20.8 8.8c0 5.2-8.8 10.3-8.8 10.3S3.2 14 3.2 8.8A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.8 2.2Z"/></svg>;
  if (name === 'close') return <svg {...common}><path d="m18 6-12 12M6 6l12 12"/></svg>;
  if (name === 'chevron-left') return <svg {...common}><path d="m15 18-6-6 6-6"/></svg>;
  if (name === 'chevron-right') return <svg {...common}><path d="m9 18 6-6-6-6"/></svg>;
  if (name === 'film') return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/></svg>;
  if (name === 'star') return <svg {...common} fill={filled ? 'currentColor' : 'none'}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>;
  if (name === 'external') return <svg {...common}><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>;
  return null;
}

function Poster({ src, title, className = '' }) {
  const [failed, setFailed] = useState(false);
  const image = posterUrl(src);

  if (!image || failed) {
    return (
      <div className={`poster-fallback ${className}`} aria-label={`No poster available for ${title}`}>
        <Icon name="film" size={30} />
        <span>Poster unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={image}
      alt={`${title} poster`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function MovieCard({ movie, isFavourite, onOpen, onToggleFavourite }) {
  return (
    <article className="movie-card">
      <button className="poster-button" type="button" onClick={() => onOpen(movie)} aria-label={`View details for ${movie.Title}`}>
        <Poster src={movie.Poster} title={movie.Title} className="movie-poster" />
        <span className="poster-view">View details</span>
      </button>
      <button
        className={`favourite-button ${isFavourite ? 'is-active' : ''}`}
        type="button"
        onClick={() => onToggleFavourite(movie)}
        aria-label={isFavourite ? `Remove ${movie.Title} from favourites` : `Add ${movie.Title} to favourites`}
        title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      >
        <Icon name="heart" filled={isFavourite} size={18} />
      </button>
      <div className="movie-card-info">
        <button type="button" className="movie-title-button" onClick={() => onOpen(movie)}>{movie.Title}</button>
        <div className="movie-card-meta"><span>{movie.Year}</span><span className="meta-dot">·</span><span>{movie.Type}</span></div>
      </div>
    </article>
  );
}

function RatingRow({ source, value }) {
  return (
    <div className="rating-row">
      <span>{source}</span>
      <strong>{value || 'Not listed'}</strong>
    </div>
  );
}

function MovieDetails({ movie, loading, error, isFavourite, onClose, onToggleFavourite }) {
  useEffect(() => {
    if (!movie) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  const ratings = movie.Ratings || [];
  const imdbRating = ratings.find((rating) => rating.Source === 'Internet Movie Database')?.Value || (movie.imdbRating && movie.imdbRating !== 'N/A' ? `${movie.imdbRating}/10` : 'Not listed');
  const rottenTomatoes = ratings.find((rating) => rating.Source === 'Rotten Tomatoes')?.Value || 'Not listed';
  const metacritic = ratings.find((rating) => rating.Source === 'Metacritic')?.Value || (movie.Metascore && movie.Metascore !== 'N/A' ? `${movie.Metascore}/100` : 'Not listed');

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="details-modal" role="dialog" aria-modal="true" aria-label={`${movie.Title} details`}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close details"><Icon name="close" /></button>
        <div className="details-layout">
          <div className="details-poster-wrap"><Poster src={movie.Poster} title={movie.Title} className="details-poster" /></div>
          <div className="details-content">
            <div className="eyebrow">MOVIE DETAILS</div>
            <h2>{movie.Title}</h2>
            <div className="details-meta">
              {[movie.Year, movie.Rated, movie.Runtime, movie.Type].filter((value) => value && value !== 'N/A').map((value) => <span key={value}>{value}</span>)}
            </div>
            {loading && <p className="details-loading">Loading full details…</p>}
            {error && <p className="inline-error">{error}</p>}
            <p className="details-plot">{movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'A plot summary is not available for this title.'}</p>
            <div className="detail-facts">
              <div><span>Genre</span><strong>{movie.Genre || '—'}</strong></div>
              <div><span>Director</span><strong>{movie.Director || '—'}</strong></div>
              <div><span>Cast</span><strong>{movie.Actors || '—'}</strong></div>
              <div><span>Released</span><strong>{movie.Released || '—'}</strong></div>
            </div>
            <div className="ratings-panel">
              <div className="ratings-heading"><Icon name="star" size={16} /> Ratings</div>
              <RatingRow source="IMDb" value={imdbRating} />
              <RatingRow source="Rotten Tomatoes" value={rottenTomatoes} />
              <RatingRow source="Metacritic" value={metacritic} />
            </div>
            <div className="details-actions">
              <button className={`button ${isFavourite ? 'button-muted' : 'button-primary'}`} type="button" onClick={() => onToggleFavourite(movie)}>
                <Icon name="heart" filled={isFavourite} size={17} /> {isFavourite ? 'Remove from favourites' : 'Add to favourites'}
              </button>
              {movie.imdbID && <a className="imdb-link" href={`https://www.imdb.com/title/${movie.imdbID}/`} target="_blank" rel="noreferrer">Open IMDb <Icon name="external" size={15} /></a>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = new Set([1, totalPages, page - 1, page, page + 1].filter((number) => number >= 1 && number <= totalPages));
  const orderedPages = [...pages].sort((a, b) => a - b);
  const controls = [];
  orderedPages.forEach((number, index) => {
    if (index > 0 && number - orderedPages[index - 1] > 1) controls.push('gap');
    controls.push(number);
  });

  return (
    <nav className="pagination" aria-label="Search result pages">
      <button className="page-arrow" type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page"><Icon name="chevron-left" /></button>
      {controls.map((number, index) => number === 'gap'
        ? <span className="page-gap" key={`gap-${index}`}>…</span>
        : <button key={number} type="button" className={`page-number ${page === number ? 'current' : ''}`} onClick={() => onChange(number)} aria-current={page === number ? 'page' : undefined}>{number}</button>)}
      <button className="page-arrow" type="button" onClick={() => onChange(page + 1)} disabled={page === totalPages} aria-label="Next page"><Icon name="chevron-right" /></button>
    </nav>
  );
}

function App() {
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeTab, setActiveTab] = useState('search');
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [favourites, setFavourites] = useState(readFavourites);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState('');
  const requestNumber = useRef(0);
  const detailController = useRef(null);
  const totalPages = Math.min(100, Math.ceil(totalResults / PAGE_SIZE));
  const favouriteIds = useMemo(() => new Set(favourites.map((movie) => movie.imdbID)), [favourites]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
      setPage(1);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    if (activeTab !== 'search' || !debouncedQuery) {
      setResults([]);
      setTotalResults(0);
      setLoading(false);
      setError('');
      return undefined;
    }

    if (!API_KEY || API_KEY === 'PASTE_YOUR_OMDB_API_KEY_HERE') {
      setResults([]);
      setTotalResults(0);
      setError('Add your OMDb API key in the .env file, then restart the app. The setup steps are in README.md.');
      return undefined;
    }

    const controller = new AbortController();
    const currentRequest = ++requestNumber.current;
    setLoading(true);
    setError('');

    const params = new URLSearchParams({ apikey: API_KEY, s: debouncedQuery, type: 'movie', page: String(page) });
    fetch(`${API_URL}?${params.toString()}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`The movie service returned an error (${response.status}). Please try again.`);
        return response.json();
      })
      .then((data) => {
        if (currentRequest !== requestNumber.current) return;
        if (data.Response === 'False') {
          setResults([]);
          setTotalResults(0);
          setError(data.Error || 'No movies found. Try another title.');
          return;
        }
        setResults(Array.isArray(data.Search) ? data.Search : []);
        setTotalResults(Number(data.totalResults) || 0);
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError' && currentRequest === requestNumber.current) {
          setError(fetchError.message || 'Could not load movies. Check your connection and try again.');
          setResults([]);
          setTotalResults(0);
        }
      })
      .finally(() => {
        if (currentRequest === requestNumber.current) setLoading(false);
      });

    return () => controller.abort();
  }, [debouncedQuery, page, activeTab]);

  useEffect(() => () => {
    if (detailController.current) detailController.current.abort();
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    setActiveTab('search');
    setPage(1);
    setDebouncedQuery(searchInput.trim());
  };

  const startQuickSearch = (term) => {
    setSearchInput(term);
    setDebouncedQuery(term);
    setPage(1);
    setActiveTab('search');
  };

  const toggleFavourite = (movie) => {
    setFavourites((current) => current.some((item) => item.imdbID === movie.imdbID)
      ? current.filter((item) => item.imdbID !== movie.imdbID)
      : [{ ...movie }, ...current]);
  };

  const openDetails = async (movie) => {
    setSelectedMovie(movie);
    setDetailsError('');
    setDetailsLoading(false);

    if (!API_KEY || !movie.imdbID) return;
    if (detailController.current) detailController.current.abort();
    const controller = new AbortController();
    detailController.current = controller;
    setDetailsLoading(true);

    try {
      const params = new URLSearchParams({ apikey: API_KEY, i: movie.imdbID, plot: 'full' });
      const response = await fetch(`${API_URL}?${params.toString()}`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Could not load details (${response.status}).`);
      const data = await response.json();
      if (data.Response === 'False') throw new Error(data.Error || 'Could not load movie details.');
      setSelectedMovie(data);
      setFavourites((current) => current.map((item) => item.imdbID === data.imdbID ? { ...item, ...data } : item));
    } catch (fetchError) {
      if (fetchError.name !== 'AbortError') setDetailsError(fetchError.message || 'Could not load full details.');
    } finally {
      if (!controller.signal.aborted) setDetailsLoading(false);
    }
  };

  const closeDetails = () => {
    if (detailController.current) detailController.current.abort();
    setSelectedMovie(null);
    setDetailsLoading(false);
    setDetailsError('');
  };

  const showingFavourites = activeTab === 'favourites';
  const visibleMovies = showingFavourites ? favourites : results;
  const resultStart = totalResults === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const resultEnd = Math.min(page * PAGE_SIZE, totalResults);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={() => { setActiveTab('search'); setSearchInput(''); setDebouncedQuery(''); }} aria-label="FrameFind home">
          <span className="brand-mark"><Icon name="film" size={20} /></span>
          <span>frame<span className="brand-light">find</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <button type="button" className={activeTab === 'search' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab('search')}>Discover</button>
          <button type="button" className={activeTab === 'favourites' ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab('favourites')}>My favourites <span className="favourite-count">{favourites.length}</span></button>
        </nav>
        <div className="topbar-note">A little film inspiration</div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE MOVIE FINDER</div>
            <h1>Find something<br /><em>worth watching.</em></h1>
            <p>Search films, check the details and keep the ones you want to come back to.</p>
          </div>
          <div className="hero-side-note"><span>01</span><span>SEARCH · DISCOVER · SAVE</span></div>
        </section>

        <section className="search-section" aria-label="Movie search">
          <form className="search-form" onSubmit={submitSearch}>
            <Icon name="search" size={20} />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => { setSearchInput(event.target.value); setActiveTab('search'); }}
              placeholder="Search for a movie title…"
              aria-label="Search for a movie"
            />
            {searchInput && <button className="clear-search" type="button" onClick={() => { setSearchInput(''); setDebouncedQuery(''); setPage(1); }} aria-label="Clear search"><Icon name="close" size={17} /></button>}
            <button className="search-submit" type="submit">Search</button>
          </form>
          <div className="search-hint">Try a title, then open any result to see its full details.</div>
        </section>

        {activeTab === 'search' && !debouncedQuery && (
          <section className="quick-searches">
            <span>QUICK SEARCH</span>
            {QUICK_SEARCHES.map((term) => <button type="button" key={term} onClick={() => startQuickSearch(term)}>{term} <span>↗</span></button>)}
          </section>
        )}

        <section className="results-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{showingFavourites ? 'YOUR COLLECTION' : 'BROWSE THE DATABASE'}</div>
              <h2>{showingFavourites ? 'My favourites' : debouncedQuery ? `Results for “${debouncedQuery}”` : 'Start with a search'}</h2>
            </div>
            {!showingFavourites && totalResults > 0 && !loading && <span className="result-count">{totalResults.toLocaleString()} titles found</span>}
            {showingFavourites && <span className="result-count">{favourites.length} saved {favourites.length === 1 ? 'title' : 'titles'}</span>}
          </div>

          {loading && <div className="loading-state"><span className="spinner" /> Looking through the database…</div>}

          {!loading && error && <div className="message-state error-state"><strong>Something went wrong</strong><p>{error}</p></div>}

          {!loading && !error && showingFavourites && favourites.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon"><Icon name="heart" size={24} /></div>
              <h3>Your list is empty for now.</h3>
              <p>When you find a film you like, tap the heart on its poster to save it here.</p>
              <button type="button" className="text-action" onClick={() => setActiveTab('search')}>Back to Discover <span>→</span></button>
            </div>
          )}

          {!loading && !error && !showingFavourites && !debouncedQuery && (
            <div className="empty-state welcome-state">
              <div className="empty-icon"><Icon name="film" size={25} /></div>
              <h3>Your next movie night starts here.</h3>
              <p>Search for a film above, or pick one of the quick searches to get going.</p>
            </div>
          )}

          {!loading && !error && debouncedQuery && results.length === 0 && !showingFavourites && (
            <div className="empty-state compact-empty"><h3>No movies found.</h3><p>Check the spelling or try a different title.</p></div>
          )}

          {!loading && visibleMovies.length > 0 && (
            <div className="movie-grid">
              {visibleMovies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  isFavourite={favouriteIds.has(movie.imdbID)}
                  onOpen={openDetails}
                  onToggleFavourite={toggleFavourite}
                />
              ))}
            </div>
          )}

          {!loading && !showingFavourites && results.length > 0 && (
            <div className="results-footer">
              <span>Showing {resultStart}–{resultEnd} of {totalResults.toLocaleString()}</span>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <span className="footer-brand">framefind</span>
        <span>Movie information provided by OMDb API.</span>
        <span>Made for movie lovers.</span>
      </footer>

      <MovieDetails
        movie={selectedMovie}
        loading={detailsLoading}
        error={detailsError}
        isFavourite={selectedMovie ? favouriteIds.has(selectedMovie.imdbID) : false}
        onClose={closeDetails}
        onToggleFavourite={toggleFavourite}
      />
    </div>
  );
}

export default App;
