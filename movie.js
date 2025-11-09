const apiKey = 'eaadf1eff34aad27fc63545413fef65e';
const hero = document.getElementById('hero');
const titleEl = document.getElementById('movie-title');
const descEl = document.getElementById('movie-description');
const playerOverlay = document.getElementById('player-overlay');
const videoFrame = document.getElementById('video-frame');
const playerTitle = document.getElementById('player-title');
const closeBtn = document.getElementById('close-player');
const loader = document.getElementById('player-loader');

const params = new URLSearchParams(window.location.search);
const movieId = params.get('id');
const type = params.get('type') || 'movie';

// Load Movie Details
async function loadMovieDetails() {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${apiKey}&language=en-US`
    );
    const movie = await res.json();

    const title = movie.title || movie.name;
    titleEl.textContent = title;
    descEl.textContent = movie.overview;
    hero.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;
    document.title = `${title} | Netflix Clone`;

    // Watch Now Button
    document.getElementById('watch-now').addEventListener('click', () => {
      openPlayer(
        type === 'movie'
          ? `https://vidsrc.to/embed/movie/${movieId}`
          : `https://vidsrc.to/embed/tv/${movieId}`,
        title
      );
    });

    // Watch Trailer Button
    document.getElementById('watch-trailer').addEventListener('click', async () => {
      const trailerRes = await fetch(
        `https://api.themoviedb.org/3/${type}/${movieId}/videos?api_key=${apiKey}&language=en-US`
      );
      const trailerData = await trailerRes.json();
      const trailer = trailerData.results.find(
        (v) => v.type === 'Trailer' && v.site === 'YouTube'
      );

      if (trailer) {
        openPlayer(`https://www.youtube.com/embed/${trailer.key}`, `${title} - Trailer`);
      } else {
        alert('Trailer not available');
      }
    });
  } catch (err) {
    console.error('Error loading movie:', err);
  }
}

function openPlayer(src, title) {
  if (!playerOverlay || !videoFrame || !playerTitle || !loader) return;

  playerOverlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  playerTitle.textContent = title;
  videoFrame.style.opacity = 0;
  loader.classList.remove('hide');

  videoFrame.src = src;
  videoFrame.onload = () => {
    loader.classList.add('hide');
    videoFrame.style.opacity = 1;
  };
}

function closePlayer() {
  videoFrame.src = '';
  playerOverlay.style.display = 'none';
  document.body.style.overflow = 'auto';
  loader.classList.remove('hide');
  videoFrame.style.opacity = 0;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePlayer();
});

if (closeBtn) closeBtn.addEventListener('click', closePlayer);

// Back button
const backBtn = document.getElementById('back-btn');
if (backBtn) {
  backBtn.addEventListener('click', () => (window.location.href = 'index.html'));
}

// Scroll effect for header
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

loadMovieDetails();
