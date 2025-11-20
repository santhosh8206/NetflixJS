// ===== DOM Elements =====
const heroBanner = document.getElementById('hero-banner');
const popularRow = document.getElementById('popular-row');
const trendingRow = document.getElementById('trending-row');
const tvShowsRow = document.getElementById('tvshows-row');
const moviesRow = document.getElementById('movies-row');
const searchBox = document.getElementById('search-box');
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const moviesContainer = document.getElementById('movies-container');
 const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

// ===== TMDB Configuration =====
const API_KEY = 'eaadf1eff34aad27fc63545413fef65e';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p/original';
const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

let allMovies = [];



// ===== Fetch All Categories =====
async function fetchAllContent() {
  try {
    const [popular, trending, tvShows, movies] = await Promise.all([
      fetchCategory(`${BASE_URL}/tv/popular?api_key=${API_KEY}`),
      fetchCategory(`${BASE_URL}/trending/all/week?api_key=${API_KEY}`),
      fetchCategory(`${BASE_URL}/discover/tv?api_key=${API_KEY}`),
      fetchCategory(`${BASE_URL}/discover/movie?api_key=${API_KEY}`)
    ]);

    updateHeroBanner(trending[0]);
    displayMovies(popular, popularRow);
    displayMovies(trending, trendingRow);
    displayMovies(tvShows, tvShowsRow);
    displayMovies(movies, moviesRow);

    allMovies = [...popular, ...trending, ...tvShows, ...movies];
  } catch (error) {
    console.error('Error fetching content:', error);
    showError();
  }
}

// ===== Fetch Category =====
async function fetchCategory(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Network error: ${response.status}`);
  const data = await response.json();
  return data.results || [];
}

// ===== Hero Banner =====
function updateHeroBanner(item) {
  if (!item) return;

  const imageUrl = `${IMG_BASE}${item.backdrop_path}`;
  const title = item.title || item.name;
  const overview = item.overview?.slice(0, 200) + '…';
  const year = (item.first_air_date || item.release_date || '').split('-')[0];

  // Set background
  heroBanner.style.backgroundImage =
    `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.9)), url(${imageUrl})`;

  // Inject content
  heroBanner.innerHTML = `
    <div class="hero-content">
      <h1>${title}</h1>
      <p class="hero-year">${year || ''}</p>
      <p>${overview || ''}</p>
      <button id="hero-play-btn" class="btn btn-play">▶ Play</button>
    </div>
  `;

  // Add event listener to the play button
  const playBtn = document.getElementById("hero-play-btn");
  playBtn.addEventListener('click', () => {
    const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');
    window.location.href = `movie.html?id=${item.id}&type=${type}`;
  });
}


// ===== Display Movies =====
function displayMovies(items, container) {
  container.innerHTML = '';
  items.forEach((item) => {
    const title = item.title || item.name;
    const posterUrl = item.poster_path
      ? `${POSTER_BASE}${item.poster_path}`
      : 'fallback.jpg';
    const year = (item.first_air_date || item.release_date || '').split('-')[0];

    const card = document.createElement('div');
    card.classList.add('movie-card');
    card.innerHTML = `
      <img src="${posterUrl}" alt="${title}" loading="lazy"></div>
    `;

    card.addEventListener('click', () => {
      const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');
      window.location.href = `movie.html?id=${item.id}&type=${type}`;
    });

    container.appendChild(card);
  });
}

// ===== Error Handling =====
function showError() {
  const rows = [popularRow, trendingRow, tvShowsRow, moviesRow];
  rows.forEach(row => {
    row.innerHTML = `<p style="color:white;text-align:center;">⚠️ Failed to load content</p>`;
  });
}

// ===== Header Scroll Effect =====
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

searchBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  searchBox.classList.toggle('active');

  if (searchBox.classList.contains('active')) {
    searchInput.disabled = false;   // enable input
    searchInput.focus();
  } else {
    searchInput.disabled = true;    // disable input
    searchInput.value = '';
    moviesContainer.style.display = 'none';
  }
});


document.addEventListener('click', (e) => {
  if (!searchBox.contains(e.target)) {
    searchBox.classList.remove('active');
    searchInput.value = '';
    searchInput.disabled = true;  // disable when closed
    moviesContainer.style.display = 'none';
  }
});


// ===== Live Search Filter =====
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase().trim();

  if (!query) {
    moviesContainer.style.display = 'none';
    return;
  }

  // FILTER MATCHED MOVIES
  let filtered = allMovies.filter(m =>
    (m.title || m.name).toLowerCase().includes(query)
  );

  // REMOVE DUPLICATES BY ID
  const uniqueResults = filtered.filter(
    (movie, index, self) => index === self.findIndex(m => m.id === movie.id)
  );

  // DISPLAY UNIQUE MOVIES ONLY
  displaySearchResults(uniqueResults);
});


// ===== Display Search Results =====
function displaySearchResults(movies) {
  moviesContainer.style.display = 'flex';
  moviesContainer.innerHTML = '';

  if (movies.length === 0) {
    moviesContainer.innerHTML = `<p style="color:white;">No results found.</p>`;
    return;
  }

  movies.forEach(movie => {
    const div = document.createElement('div');
    div.classList.add('movie-card');
    const poster = movie.poster_path
      ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
      : 'fallback.jpg';

    div.innerHTML = `
      <img src="${poster}" alt="${movie.title || movie.name}">
      <h3 style="font-size:14px; text-align:center; margin-top:5px;">
        ${movie.title || movie.name}
      </h3>
    `;

    div.addEventListener('click', () => {
      const type = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');
      window.location.href = `movie.html?id=${movie.id}&type=${type}`;
    });

    moviesContainer.appendChild(div);
  });
}


 menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
// ===== Initialize =====
document.addEventListener('DOMContentLoaded', fetchAllContent);