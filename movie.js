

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


// // ======================= Load Movie / TV Details ===========================
// async function loadMovieDetails() {
//   const res = await fetch(
//     `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${apiKey}&language=en-US`
//   );
//   const movie = await res.json();

//   const title = movie.title || movie.name;
//   titleEl.textContent = title;
//   descEl.textContent = movie.overview;

//   hero.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;

//   // Show season selector only for TV shows
//   if (type === "tv") {
//     seasonSection.style.display = "block";
//     loadSeasons(movie.seasons);
//   }

//   // Watch Now
//   document.getElementById('watch-now').onclick = () => {
//     openPlayer(
//       type === "movie"
//         ? `https://vidsrc.to/embed/movie/${movieId}`
//         : `https://vidsrc.to/embed/tv/${movieId}`,
//       title
//     );
//   };

//   // Watch Trailer
//   document.getElementById('watch-trailer').onclick = async () => {
//     const v = await fetch(
//       `https://api.themoviedb.org/3/${type}/${movieId}/videos?api_key=${apiKey}&language=en-US`
//     );
//     const videoData = await v.json();
//     const trailer = videoData.results.find(
//       (vid) => vid.type === "Trailer" && vid.site === "YouTube"
//     );

//     if (trailer) {
//       openPlayer(
//         `https://www.youtube.com/embed/${trailer.key}`,
//         title + " Trailer"
//       );
//     } else {
//       alert("Trailer not available.");
//     }
//   };
// }



// // =========================== Load Seasons ================================
// function loadSeasons(seasons) {
//   seasonSelect.innerHTML = "";

//   seasons.forEach((season) => {
//     if (season.season_number === 0) return; // skip specials

//     const opt = document.createElement("option");
//     opt.value = season.season_number;
//     opt.textContent = `Season ${season.season_number}`;
//     seasonSelect.appendChild(opt);
//   });

//   loadEpisodes(seasonSelect.value);

//   seasonSelect.onchange = () => loadEpisodes(seasonSelect.value);
// }



// // ============================ Load Episodes ================================
// async function loadEpisodes(seasonNum) {
//   episodesList.innerHTML = "Loading...";

//   const res = await fetch(
//     `https://api.themoviedb.org/3/tv/${movieId}/season/${seasonNum}?api_key=${apiKey}&language=en-US`
//   );
//   const data = await res.json();

//   episodesList.innerHTML = "";

//   data.episodes.forEach((ep) => {
//     const thumb = ep.still_path
//       ? `https://image.tmdb.org/t/p/w500${ep.still_path}`
//       : "https://via.placeholder.com/500x280?text=No+Image";

//     const div = document.createElement("div");
//     div.className = "episode-item";
//     div.innerHTML = `
//       <img class="episode-thumb" src="${thumb}" alt="Episode ${ep.episode_number}">
      
//       <div class="episode-info">
//         <div class="episode-title">Episode ${ep.episode_number}: ${ep.name}</div>

//       </div>
//     `;

//     div.onclick = () =>
//       openPlayer(
//         `https://vidsrc.to/embed/tv/${movieId}/${seasonNum}/${ep.episode_number}`,
//         `S${seasonNum} • E${ep.episode_number} — ${ep.name}`
//       );

//     episodesList.appendChild(div);
//   });
// }



// // ============================ Player ======================================
// function openPlayer(src, title) {
//   playerOverlay.style.display = "flex";
//   playerTitle.textContent = title;
//   videoFrame.src = src;
// }

// document.getElementById('close-player').onclick = () => {
//   videoFrame.src = "";
//   playerOverlay.style.display = "none";
// };


// // =========================== Header Scroll ================================
// window.addEventListener("scroll", () => {
//   const header = document.querySelector("header");
//   window.scrollY > 50
//     ? header.classList.add("scrolled")
//     : header.classList.remove("scrolled");
// });


// // ============================= Back Button ================================
// document.getElementById("back-btn").onclick = () => history.back();


// // ============================== INIT =====================================
// loadMovieDetails();
// menuBtn.addEventListener("click", () => {
//     navLinks.classList.toggle("active");
//   });
// // ===== Initialize =====
// document.addEventListener('DOMContentLoaded', fetchAllContent);
// async function loadRecommended(id, type) {
//   const container = document.getElementById("recommended-container");

//   const url = `${BASE_URL}/${type}/${id}/recommendations?api_key=${API_KEY}&language=en-US`;

//   try {
//     const res = await fetch(url);
//     const data = await res.json();

//     const results = data.results || [];

//     if (results.length === 0) {
//       container.innerHTML = `<p style="color:white;">No recommendations available.</p>`;
//       return;
//     }

//     displayRecommended(results);
//   } catch (error) {
//     console.error("Failed to load recommended:", error);
//   }
// }
// function displayRecommended(items) {
//   const container = document.getElementById("recommended-container");

//   container.innerHTML = "";

//   items.forEach(item => {
//     const poster = item.poster_path
//       ? `${POSTER_BASE}${item.poster_path}`
//       : "fallback.jpg";

//     const title = item.title || item.name;

//     const card = document.createElement("div");
//     card.classList.add("recommended-card");

//     card.innerHTML = `
//       <img src="${poster}" alt="${title}">
//       <p style="color:white;font-size:14px;margin-top:5px;text-align:center;">
//         ${title}
//       </p>
//     `;

//     const type = item.media_type || (item.first_air_date ? "tv" : "movie");

//     card.addEventListener("click", () => {
//       window.location.href = `movie.html?id=${item.id}&type=${type}`;
//     });

//     container.appendChild(card);
//   });
// }


// ===================== CONFIG =====================
const API_KEY = 'eaadf1eff34aad27fc63545413fef65e';
const BASE_URL = 'https://api.themoviedb.org/3';
const POSTER_BASE = 'https://image.tmdb.org/t/p/w500';
const IMG_BASE = 'https://image.tmdb.org/t/p/original';

// ===================== ELEMENTS =====================
const hero = document.getElementById('hero');
const titleEl = document.getElementById('movie-title');
const descEl = document.getElementById('movie-description');
const seasonSection = document.getElementById('season-section');
const seasonSelect = document.getElementById('season-select');
const episodesList = document.getElementById('episodes-list');
const playerOverlay = document.getElementById('player-overlay');
const videoFrame = document.getElementById('video-frame');
const playerTitle = document.getElementById('player-title');
const recommendedContainer = document.getElementById("recommended-container");

// ===================== URL PARAMS =====================
const params = new URLSearchParams(window.location.search);
const movieId = params.get('id');
const type = params.get('type') || 'movie';

let allEpisodes = [];
let loadedEpisodes = 0;


// ===================== LOAD MOVIE DETAILS =====================
async function loadMovieDetails() {
    const res = await fetch(`${BASE_URL}/${type}/${movieId}?api_key=${API_KEY}&language=en-US`);
    const movie = await res.json();

    const title = movie.title || movie.name;
    titleEl.textContent = title;
    descEl.textContent = movie.overview;

    hero.style.backgroundImage = `url(${IMG_BASE}${movie.backdrop_path})`;

    // TV Seasons
    if (type === "tv") {
        seasonSection.style.display = "block";
        loadSeasons(movie.seasons);
    }

    // Watch Now
    document.getElementById('watch-now').onclick = () => openPlayer(
        type === "movie"
            ? `https://vidsrc.to/embed/movie/${movieId}`
            : `https://vidsrc.to/embed/tv/${movieId}`,
        title
    );

    // Trailer
    document.getElementById('watch-trailer').onclick = async () => {
        const vidRes = await fetch(`${BASE_URL}/${type}/${movieId}/videos?api_key=${API_KEY}&language=en-US`);
        const videoData = await vidRes.json();

        const trailer = videoData.results.find(v => v.type === "Trailer" && v.site === "YouTube");

        if (trailer) {
            openPlayer(`https://www.youtube.com/embed/${trailer.key}`, `${title} Trailer`);
        } else {
            alert("Trailer not available");
        }
    };

    // Load Recommended Videos
    loadRecommended(movieId, type);
}



// ===================== LOAD SEASONS =====================
function loadSeasons(seasons) {
    seasonSelect.innerHTML = "";

    seasons.forEach(season => {
        if (season.season_number === 0) return;

        const opt = document.createElement("option");
        opt.value = season.season_number;
        opt.textContent = `Season ${season.season_number}`;
        seasonSelect.appendChild(opt);
    });

    loadEpisodes(seasonSelect.value);

    seasonSelect.onchange = () => loadEpisodes(seasonSelect.value);
}

async function loadEpisodes(seasonNum) {
    episodesList.innerHTML = "Loading...";

    const res = await fetch(`${BASE_URL}/tv/${movieId}/season/${seasonNum}?api_key=${API_KEY}&language=en-US`);
    const data = await res.json();

    // store all episodes
    allEpisodes = data.episodes;
    loadedEpisodes = 0;

    episodesList.innerHTML = "";

    // show the first few (e.g., 3)
    loadMoreEpisodes(3);

    // show view more button
    showViewMoreButton();
}

function showViewMoreButton() {
    let btn = document.getElementById("view-more-btn");
    if (!btn) {
        btn = document.createElement("button");
        btn.id = "view-more-btn";
        btn.className = "view-more-btn";
        btn.innerText = "View More";
        btn.onclick = () => loadMoreEpisodes(2); // load 2 each click
        episodesList.appendChild(btn);
    }
    btn.style.display = "block";
}

function hideViewMoreButton() {
    const btn = document.getElementById("view-more-btn");
    if (btn) btn.style.display = "none";
}


// // ===================== LOAD EPISODES =====================
// async function loadEpisodes(seasonNum) {
//     episodesList.innerHTML = "Loading...";

//     const res = await fetch(`${BASE_URL}/tv/${movieId}/season/${seasonNum}?api_key=${API_KEY}&language=en-US`);
//     const data = await res.json();

//     episodesList.innerHTML = "";

//     data.episodes.forEach(ep => {
//         const thumb = ep.still_path
//             ? `${POSTER_BASE}${ep.still_path}`
//             : "https://via.placeholder.com/500x280?text=No+Image";

//         const div = document.createElement("div");
//         div.className = "episode-item";
//         div.innerHTML = `
//             <img class="episode-thumb" src="${thumb}">
//             <div class="episode-info">
//                 <div class="episode-title">Episode ${ep.episode_number}: ${ep.name}</div>
//             </div>
//         `;

//         div.onclick = () =>
//             openPlayer(
//                 `https://vidsrc.to/embed/tv/${movieId}/${seasonNum}/${ep.episode_number}`,
//                 `S${seasonNum} • E${ep.episode_number} — ${ep.name}`
//             );

//         episodesList.appendChild(div);
//     });
// }



// ===================== RECOMMENDED MOVIES =====================
async function loadRecommended(id, type) {
    const url = `${BASE_URL}/${type}/${id}/recommendations?api_key=${API_KEY}&language=en-US`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        const results = data.results || [];

        if (results.length === 0) {
            recommendedContainer.innerHTML = `<p style="color:white;">No recommendations available.</p>`;
            return;
        }

        displayRecommended(results);
    } catch (err) {
        console.error("Recommendation error:", err);
    }
}



function displayRecommended(items) {
    recommendedContainer.innerHTML = "";

    items.forEach(item => {
        const poster = item.poster_path
            ? `${POSTER_BASE}${item.poster_path}`
            : "fallback.jpg";

        const title = item.title || item.name;
        const itemType = item.media_type || (item.first_air_date ? "tv" : "movie");

        const card = document.createElement("div");
        card.classList.add("recommended-card");

        card.innerHTML = `
            <img src="${poster}" alt="${title}">
            <p style="color:white;font-size:14px;text-align:center;">${title}</p>
        `;

        card.onclick = () => {
            window.location.href = `movie.html?id=${item.id}&type=${itemType}`;
        };

        recommendedContainer.appendChild(card);
    });
}



// ===================== PLAYER =====================
function openPlayer(src, title) {
    playerOverlay.style.display = "flex";
    playerTitle.textContent = title;
    videoFrame.src = src;
}

document.getElementById('close-player').onclick = () => {
    videoFrame.src = "";
    playerOverlay.style.display = "none";
};



// ===================== HEADER SCROLL =====================
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    header.classList.toggle("scrolled", window.scrollY > 50);
});



// ===================== BACK BUTTON =====================
document.getElementById("back-btn").onclick = () => history.back();


// ===================== INIT =====================
loadMovieDetails();
