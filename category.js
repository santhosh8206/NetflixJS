

// const API_KEY = 'eaadf1eff34aad27fc63545413fef65e';
// const BASE_URL = 'https://api.themoviedb.org/3';
// const IMG_BASE = 'https://image.tmdb.org/t/p/original';
// const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

// const heroBanner = document.getElementById('hero-banner');
// const row = document.querySelector('.row');
// const spinner = document.getElementById('spinner');
// const searchBox = document.getElementById('search-box');
// const searchBtn = document.getElementById('search-btn');
// const searchInput = document.getElementById('search-input');
// const moviesContainer = document.getElementById('movies-container');
//  const menuBtn = document.getElementById("menu-toggle");
//   const navLinks = document.querySelector(".nav-links");

// // ===== GLOBAL MOVIE STORE FOR LIVE SEARCH =====
// let allMovies = [];

//  menuBtn.addEventListener("click", () => {
//     navLinks.classList.toggle("active");
//   });
// // ===== Initialize =====
// document.addEventListener('DOMContentLoaded', fetchAllContent);
// document.addEventListener('DOMContentLoaded', loadCategory);

// // ===== Main Category Loader =====
// async function loadCategory() {
//   showSpinner();

//   const path = window.location.pathname;
//   let url = '';

//   if (path.includes('tvshow'))
//     url = `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US`;
//   else if (path.includes('movies'))
//     url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`;
//   else if (path.includes('new'))
//     url = `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`;
//   else if (path.includes('mylist')) {
//     document.querySelector('.row').innerHTML = `
//       <div style="padding:40px;text-align:center;color:#fff;">No saved items yet.</div>`;
//     hideSpinner();
//     return;
//   }

//   try {
//     const res = await fetch(url);
//     if (!res.ok) throw new Error(`HTTP error ${res.status}`);

//     const data = await res.json();
//     const items = data.results || [];

//     // STORE ALL MOVIES FOR SEARCH
//     allMovies = items;

//     displayMovies(items);
//     updateHeroBanner(items[0]); // show 1st banner item

//   } catch (error) {
//     console.error('Error fetching category:', error);
//     row.innerHTML = `<div style="color:white;text-align:center;padding:20px;">⚠️ Failed to load content.</div>`;
//   } finally {
//     hideSpinner();
//   }
// }

// // ===== Display Movie Cards =====
// function displayMovies(items) {
//   row.innerHTML = '';

//   items.forEach(item => {
//     const title = item.title || item.name;
//     const img = item.poster_path ? `${POSTER_BASE}${item.poster_path}` : 'fallback.jpg';

//     const card = document.createElement('div');
//     card.className = 'movie-card';

//     card.innerHTML = `
//       <img src="${img}" alt="${title}">
//       <div class="movie-info">
//         <div class="movie-title">${title}</div>
//       </div>
//     `;

//     const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');
//     card.addEventListener('click', () => {
//       window.location.href = `movie.html?id=${item.id}&type=${type}`;
//     });

//     row.appendChild(card);
//   });
// }

// // ===== Hero Banner =====
// function updateHeroBanner(item) {
//   if (!item) return;

//   const imageUrl = `${IMG_BASE}${item.backdrop_path}`;
//   const title = item.title || item.name;
//   const overview = item.overview?.slice(0, 200) + '…';
//   const year = (item.first_air_date || item.release_date || '').split('-')[0];

//   heroBanner.style.backgroundImage =
//     `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.9)), url(${imageUrl})`;

//   heroBanner.innerHTML = `
//     <div class="hero-content">
//       <h1>${title}</h1>
//       <p class="hero-year">${year || ''}</p>
//       <p>${overview || ''}</p>
//       <button id="hero-play-btn" class="btn btn-play">▶ Play</button>
//     </div>
//   `;

//   const playBtn = document.getElementById("hero-play-btn");
//   playBtn.addEventListener('click', () => {
//     const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');
//     window.location.href = `movie.html?id=${item.id}&type=${type}`;
//   });
// }

// // ===== Spinner Control =====
// function showSpinner() {
//   if (spinner) spinner.classList.add('active');
// }

// function hideSpinner() {
//   if (spinner) spinner.classList.remove('active');
// }

// searchBtn.addEventListener('click', (e) => {
//   e.stopPropagation();
//   searchBox.classList.toggle('active');

//   if (searchBox.classList.contains('active')) {
//     searchInput.disabled = false;   // enable input
//     searchInput.focus();
//   } else {
//     searchInput.disabled = true;    // disable input
//     searchInput.value = '';
//     moviesContainer.style.display = 'none';
//   }
// });


// document.addEventListener('click', (e) => {
//   if (!searchBox.contains(e.target)) {
//     searchBox.classList.remove('active');
//     searchInput.value = '';
//     searchInput.disabled = true;  // disable when closed
//     moviesContainer.style.display = 'none';
//   }
// });

// // ===== Live Search Filter =====
// searchInput.addEventListener('input', () => {
//   const query = searchInput.value.toLowerCase().trim();

//   if (!query) {
//     moviesContainer.style.display = 'none';
//     return;
//   }

//   // FILTER MATCHED MOVIES
//   let filtered = allMovies.filter(m =>
//     (m.title || m.name).toLowerCase().includes(query)
//   );

//   // REMOVE DUPLICATES BY ID
//   const uniqueResults = filtered.filter(
//     (movie, index, self) => index === self.findIndex(m => m.id === movie.id)
//   );

//   // DISPLAY UNIQUE MOVIES ONLY
//   displaySearchResults(uniqueResults);
// });

// // ===== Display Search Results =====
// function displaySearchResults(movies) {
//   moviesContainer.style.display = 'flex';
//   moviesContainer.style.gap = '20px';
//   moviesContainer.innerHTML = '';

//   if (movies.length === 0) {
//     moviesContainer.innerHTML = `<p style="color:white;">No results found.</p>`;
//     return;
//   }

//   movies.forEach(movie => {
//     const poster = movie.poster_path
//       ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
//       : 'fallback.jpg';

//     const div = document.createElement('div');
//     div.classList.add('movie-card');

//     div.innerHTML = `
//       <img src="${poster}" alt="${movie.title || movie.name}">
//       <h3 style="font-size:14px; text-align:center; margin-top:5px;">
//         ${movie.title || movie.name}
//       </h3>
//     `;

//     const type = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');

//     div.addEventListener('click', () => {
//       window.location.href = `movie.html?id=${movie.id}&type=${type}`;
//     });

//     moviesContainer.appendChild(div);
//   });
// }
/* =====================================================
      GLOBAL CONSTANTS
===================================================== */
const API_KEY = 'eaadf1eff34aad27fc63545413fef65e';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p/original';
const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';

/* =====================================================
      ELEMENT REFERENCES
===================================================== */
const heroBanner = document.getElementById('hero-banner');
const row = document.querySelector('.row');
const spinner = document.getElementById('spinner');
const searchBox = document.getElementById('search-box');
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const moviesContainer = document.getElementById('movies-container');
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

/* =====================================================
      GLOBAL MOVIE STORAGE (Used for Search)
===================================================== */
let allMovies = [];

/* =====================================================
      MOBILE MENU
===================================================== */
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* =====================================================
      INIT
===================================================== */
document.addEventListener('DOMContentLoaded', loadCategory);

/* =====================================================
      LOAD CATEGORY PAGE CONTENT
===================================================== */
async function loadCategory() {
  showSpinner();

  const path = window.location.pathname;
  let url = '';

  if (path.includes('tvshow'))
    url = `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US`;
  else if (path.includes('movies'))
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`;
  else if (path.includes('new'))
    url = `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`;
  else if (path.includes('mylist')) {
    row.innerHTML = `<div style="padding:40px;text-align:center;color:#fff;">No saved items yet.</div>`;
    hideSpinner();
    return;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);

    const data = await res.json();
    const items = data.results || [];

    allMovies = items; // store for search

    displayMovies(items);
    updateHeroBanner(items[0]);

  } catch (err) {
    console.error(err);
    row.innerHTML = `<div style="color:white;text-align:center;padding:20px;">⚠️ Failed to load content.</div>`;
  } finally {
    hideSpinner();
  }
}

/* =====================================================
      DISPLAY MOVIE CARDS
===================================================== */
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

    const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');

    card.addEventListener('click', () =>
      window.location.href = `movie.html?id=${item.id}&type=${type}`
    );

    row.appendChild(card);
  });
}

/* =====================================================
      HERO BANNER
===================================================== */
function updateHeroBanner(item) {
  if (!item) return;

  const imageUrl = `${IMG_BASE}${item.backdrop_path}`;
  const title = item.title || item.name;
  const overview = item.overview?.slice(0, 200) + '…';
  const year = (item.first_air_date || item.release_date || '').split('-')[0];

  heroBanner.style.backgroundImage =
    `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.9)), url(${imageUrl})`;

  heroBanner.innerHTML = `
    <div class="hero-content">
      <h1>${title}</h1>
      <p class="hero-year">${year || ''}</p>
      <p>${overview || ''}</p>
      <button id="hero-play-btn" class="btn btn-play">▶ Play</button>
    </div>
  `;

  const playBtn = document.getElementById("hero-play-btn");
  playBtn.addEventListener('click', () => {
    const type = item.media_type || (item.first_air_date ? 'tv' : 'movie');
    window.location.href = `movie.html?id=${item.id}&type=${type}`;
  });
}

/* =====================================================
      SPINNER
===================================================== */
function showSpinner() {
  spinner?.classList.add('active');
}

function hideSpinner() {
  spinner?.classList.remove('active');
}

/* =====================================================
      SEARCH BOX TOGGLE
===================================================== */
searchBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  searchBox.classList.toggle('active');

  if (searchBox.classList.contains('active')) {
    searchInput.disabled = false;
    searchInput.focus();
  } else {
    searchInput.disabled = true;
    searchInput.value = '';
    moviesContainer.style.display = 'none';
  }
});

document.addEventListener('click', (e) => {
  if (!searchBox.contains(e.target)) {
    searchBox.classList.remove('active');
    searchInput.value = '';
    searchInput.disabled = true;
    moviesContainer.style.display = 'none';
  }
});

/* =====================================================
      LIVE SEARCH FILTER
===================================================== */
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase().trim();

  if (!query) {
    moviesContainer.style.display = 'none';
    return;
  }

  let filtered = allMovies.filter(m =>
    (m.title || m.name).toLowerCase().includes(query)
  );

  // Remove duplicates using movie ID
  const uniqueResults = filtered.filter(
    (movie, index, arr) => index === arr.findIndex(m => m.id === movie.id)
  );

  displaySearchResults(uniqueResults);
});

/* =====================================================
      DISPLAY SEARCH RESULTS
===================================================== */
function displaySearchResults(movies) {
  moviesContainer.style.display = 'flex';
  moviesContainer.innerHTML = '';

  if (movies.length === 0) {
    moviesContainer.innerHTML = `<p style="color:white;">No results found.</p>`;
    return;
  }

  movies.forEach(movie => {
    const poster = movie.poster_path
      ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
      : 'fallback.jpg';

    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
      <img src="${poster}">
      <h3 style="font-size:14px;text-align:center;margin-top:5px;">
        ${movie.title || movie.name}
      </h3>
    `;

    const type = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');

    card.addEventListener('click', () =>
      window.location.href = `movie.html?id=${movie.id}&type=${type}`
    );

    moviesContainer.appendChild(card);
  });
}
