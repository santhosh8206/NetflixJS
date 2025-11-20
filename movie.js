// const apiKey = 'eaadf1eff34aad27fc63545413fef65e';

// const hero = document.getElementById('hero');
// const titleEl = document.getElementById('movie-title');
// const descEl = document.getElementById('movie-description');
// const seasonSection = document.getElementById('season-section');
// const seasonSelect = document.getElementById('season-select');
// const episodesList = document.getElementById('episodes-list');
// const playerOverlay = document.getElementById('player-overlay');
// const videoFrame = document.getElementById('video-frame');
// const playerTitle = document.getElementById('player-title');

// const params = new URLSearchParams(window.location.search);
// const movieId = params.get('id');
// const type = params.get('type') || 'movie';

// // --------------------- Load Movie Details -------------------------
// async function loadMovieDetails() {
//   const res = await fetch(
//     `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${apiKey}&language=en-US`
//   );
//   const movie = await res.json();

//   const title = movie.title || movie.name;
//   titleEl.textContent = title;
//   descEl.textContent = movie.overview;
//   hero.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;

//   // Show Seasons ONLY for TV Shows
//   if (type === "tv") {
//     seasonSection.style.display = "block";
//     loadSeasons(movie.seasons);
//   }

//   // Watch Now
//   document.getElementById('watch-now').onclick = () => {
//     openPlayer(
//       type === 'movie'
//         ? `https://vidsrc.to/embed/movie/${movieId}`
//         : `https://vidsrc.to/embed/tv/${movieId}`,
//       title
//     );
//   };

//   // Trailer
//   document.getElementById('watch-trailer').onclick = async () => {
//     const t = await fetch(
//       `https://api.themoviedb.org/3/${type}/${movieId}/videos?api_key=${apiKey}&language=en-US`
//     );
//     const data = await t.json();
//     const trailer = data.results.find(v => v.type === "Trailer" && v.site === "YouTube");

//     if (trailer) openPlayer(`https://www.youtube.com/embed/${trailer.key}`, title + " Trailer");
//     else alert("Trailer not available");
//   };
// }

// // ---------------------- Load Seasons ----------------------------
// function loadSeasons(seasons) {
//   seasonSelect.innerHTML = "";

//   seasons.forEach(season => {
//     if (season.season_number === 0) return; // skip specials

//     const opt = document.createElement("option");
//     opt.value = season.season_number;
//     opt.textContent = `Season ${season.season_number}`;
//     seasonSelect.appendChild(opt);
//   });

//   loadEpisodes(seasonSelect.value);

//   seasonSelect.onchange = () => loadEpisodes(seasonSelect.value);
// }

// // ---------------------- Load Episodes ----------------------------
// async function loadEpisodes(seasonNum) {
//   episodesList.innerHTML = "Loading...";

//   const res = await fetch(
//     `https://api.themoviedb.org/3/tv/${movieId}/season/${seasonNum}?api_key=${apiKey}&language=en-US`
//   );
//   const data = await res.json();

//   episodesList.innerHTML = "";

//   data.episodes.forEach(ep => {
//     const div = document.createElement("div");
//     div.className = "episode-item";
//     div.innerHTML = `
//     <img id="episode" src=${data.backdrop_path}>
//       <div class="episode-title">Episode ${ep.episode_number}: ${ep.name}</div>
//       <i class="fa-solid fa-play"></i>
//     `;
//     div.onclick = () =>
//       openPlayer(
//         `https://vidsrc.to/embed/tv/${movieId}/${seasonNum}/${ep.episode_number}`,
//         `S${seasonNum} • E${ep.episode_number} — ${ep.name}`
//       );

//     episodesList.appendChild(div);
//   });
// }

// // ---------------------- Player Functions -------------------------
// function openPlayer(src, title) {
//   playerOverlay.style.display = "flex";
//   playerTitle.textContent = title;
//   videoFrame.src = src;
// }

// document.getElementById('close-player').onclick = () => {
//   videoFrame.src = "";
//   playerOverlay.style.display = "none";
// };

// // Back Button
// document.getElementById('back-btn').onclick = () => history.back();

// // Scroll Header Effect
// window.addEventListener("scroll", () => {
//   const header = document.querySelector("header");
//   window.scrollY > 50
//     ? header.classList.add("scrolled")
//     : header.classList.remove("scrolled");
// });

// // INIT
// loadMovieDetails();


const apiKey = 'eaadf1eff34aad27fc63545413fef65e';

const hero = document.getElementById('hero');
const titleEl = document.getElementById('movie-title');
const descEl = document.getElementById('movie-description');
const seasonSection = document.getElementById('season-section');
const seasonSelect = document.getElementById('season-select');
const episodesList = document.getElementById('episodes-list');
const playerOverlay = document.getElementById('player-overlay');
const videoFrame = document.getElementById('video-frame');
const playerTitle = document.getElementById('player-title');

const params = new URLSearchParams(window.location.search);
const movieId = params.get('id');
const type = params.get('type') || 'movie';


// ======================= Load Movie / TV Details ===========================
async function loadMovieDetails() {
  const res = await fetch(
    `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${apiKey}&language=en-US`
  );
  const movie = await res.json();

  const title = movie.title || movie.name;
  titleEl.textContent = title;
  descEl.textContent = movie.overview;

  hero.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;

  // Show season selector only for TV shows
  if (type === "tv") {
    seasonSection.style.display = "block";
    loadSeasons(movie.seasons);
  }

  // Watch Now
  document.getElementById('watch-now').onclick = () => {
    openPlayer(
      type === "movie"
        ? `https://vidsrc.to/embed/movie/${movieId}`
        : `https://vidsrc.to/embed/tv/${movieId}`,
      title
    );
  };

  // Watch Trailer
  document.getElementById('watch-trailer').onclick = async () => {
    const v = await fetch(
      `https://api.themoviedb.org/3/${type}/${movieId}/videos?api_key=${apiKey}&language=en-US`
    );
    const videoData = await v.json();
    const trailer = videoData.results.find(
      (vid) => vid.type === "Trailer" && vid.site === "YouTube"
    );

    if (trailer) {
      openPlayer(
        `https://www.youtube.com/embed/${trailer.key}`,
        title + " Trailer"
      );
    } else {
      alert("Trailer not available.");
    }
  };
}



// =========================== Load Seasons ================================
function loadSeasons(seasons) {
  seasonSelect.innerHTML = "";

  seasons.forEach((season) => {
    if (season.season_number === 0) return; // skip specials

    const opt = document.createElement("option");
    opt.value = season.season_number;
    opt.textContent = `Season ${season.season_number}`;
    seasonSelect.appendChild(opt);
  });

  loadEpisodes(seasonSelect.value);

  seasonSelect.onchange = () => loadEpisodes(seasonSelect.value);
}



// ============================ Load Episodes ================================
async function loadEpisodes(seasonNum) {
  episodesList.innerHTML = "Loading...";

  const res = await fetch(
    `https://api.themoviedb.org/3/tv/${movieId}/season/${seasonNum}?api_key=${apiKey}&language=en-US`
  );
  const data = await res.json();

  episodesList.innerHTML = "";

  data.episodes.forEach((ep) => {
    const thumb = ep.still_path
      ? `https://image.tmdb.org/t/p/w500${ep.still_path}`
      : "https://via.placeholder.com/500x280?text=No+Image";

    const div = document.createElement("div");
    div.className = "episode-item";
    div.innerHTML = `
      <img class="episode-thumb" src="${thumb}" alt="Episode ${ep.episode_number}">
      
      <div class="episode-info">
        <div class="episode-title">Episode ${ep.episode_number}: ${ep.name}</div>
      </div>
    `;

    div.onclick = () =>
      openPlayer(
        `https://vidsrc.to/embed/tv/${movieId}/${seasonNum}/${ep.episode_number}`,
        `S${seasonNum} • E${ep.episode_number} — ${ep.name}`
      );

    episodesList.appendChild(div);
  });
}



// ============================ Player ======================================
function openPlayer(src, title) {
  playerOverlay.style.display = "flex";
  playerTitle.textContent = title;
  videoFrame.src = src;
}

document.getElementById('close-player').onclick = () => {
  videoFrame.src = "";
  playerOverlay.style.display = "none";
};


// =========================== Header Scroll ================================
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  window.scrollY > 50
    ? header.classList.add("scrolled")
    : header.classList.remove("scrolled");
});


// ============================= Back Button ================================
document.getElementById("back-btn").onclick = () => history.back();


// ============================== INIT =====================================
loadMovieDetails();
