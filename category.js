const API_KEY = 'eaadf1eff34aad27fc63545413fef65e';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p/original';
const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

const heroBanner = document.getElementById('hero-banner');
const row = document.querySelector('.row');
const spinner = document.getElementById('spinner');

document.addEventListener('DOMContentLoaded', loadCategory);

// ===== Main Category Loader =====
async function loadCategory() {
  showSpinner();

  const path = window.location.pathname;
  let url = '';

  if (path.includes('tvshow')) url = `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US`;
  else if (path.includes('movies')) url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`;
  else if (path.includes('new')) url = `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`;
  else if (path.includes('mylist')) {
    document.querySelector('.row').innerHTML = `
      <div style="padding:40px;text-align:center;color:#fff;">No saved items yet.</div>`;
    hideSpinner();
    return;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    const items = data.results || [];

    displayMovies(items);
    updateHeroBanner(items[3]); // show the first movie in the banner
  } catch (error) {
    console.error('Error fetching category:', error);
    row.innerHTML = `<div style="color:white;text-align:center;padding:20px;">⚠️ Failed to load content.</div>`;
  } finally {
    hideSpinner();
  }
}

// ===== Display Movie Cards =====
function displayMovies(items) {
  row.innerHTML = '';
  items.forEach(item => {
    const title = item.title || item.name;
    const img = item.poster_path ? `${POSTER_BASE}${item.poster_path}` : 'fallback.jpg';

    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${img}" alt="${title}">
      <div class="movie-info">
        <div class="movie-title">${title}</div>
      </div>
    `;

    // click → open details page
    const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');
    card.addEventListener('click', () => {
      window.location.href = `movie.html?id=${item.id}&type=${type}`;
    });

    row.appendChild(card);
  });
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


// ===== Spinner Control =====
function showSpinner() {
  if (spinner) spinner.classList.add('active');
}

function hideSpinner() {
  if (spinner) spinner.classList.remove('active');
}
