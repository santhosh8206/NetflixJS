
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
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");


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


function loadSeasons(seasons) {
    seasonSelect.innerHTML = "";

    // ⚠️ If NO seasons available
    if (!seasons || seasons.length === 0) {
        document.getElementById("season-section").style.display = "block";
        seasonSelect.style.display = "none"; // hide dropdown

        // Still try loading Season 1 episodes
        loadEpisodes(1);
        return;
    }

    // If seasons exist → show dropdown
    seasonSelect.style.display = "block";

    seasons.forEach(season => {
        if (season.season_number === 0) return;

        const opt = document.createElement("option");
        opt.value = season.season_number;
        opt.textContent = `Season ${season.season_number}`;
        seasonSelect.appendChild(opt);
    });

    // Show section always
    document.getElementById("season-section").style.display = "block";

    loadEpisodes(seasonSelect.value);
    seasonSelect.onchange = () => loadEpisodes(seasonSelect.value);
}


// ===================== LOAD EPISODES (NETFLIX STYLE) =====================
async function loadEpisodes(seasonNum) {
    episodesList.innerHTML = "Loading...";

    const res = await fetch(`${BASE_URL}/tv/${movieId}/season/${seasonNum}?api_key=${API_KEY}&language=en-US`);
    const data = await res.json();

    allEpisodes = data.episodes;
    loadedEpisodes = 0;

    episodesList.innerHTML = ""; // clear

    loadMoreEpisodes(5); // load first 5

    showViewMoreButton(); // enable button again
}


// ===================== LOAD MORE EPISODES =====================
function loadMoreEpisodes(count) {
    const max = Math.min(loadedEpisodes + count, allEpisodes.length);

    for (let i = loadedEpisodes; i < max; i++) {
        const ep = allEpisodes[i];

        const card = document.createElement("div");
  card.innerHTML = `
    <div class="episode-card-row">

        <!-- LEFT: IMAGE -->
        <div class="ep-left">
            <img src="https://image.tmdb.org/t/p/w300${ep.still_path}" class="ep-img">
        </div>

        <!-- RIGHT: TITLE + OVERVIEW -->
        <div class="ep-right">
            <p class="ep-title">${ep.episode_number}. ${ep.name}</p>
            <p class="ep-overview">
                ${ep.overview ? ep.overview.slice(0, 150) + "..." : "No description available."}
            </p>
        </div>

    </div>
`;

        card.onclick = () =>
            openPlayer(
                `https://vidsrc.to/embed/tv/${movieId}/${ep.season_number}/${ep.episode_number}`,
                ep.name
            );

        episodesList.appendChild(card);
    }

    loadedEpisodes = max;

    if (loadedEpisodes >= allEpisodes.length) {
        hideViewMoreButton();
    }
}


// ===================== VIEW MORE BUTTON =====================
function showViewMoreButton() {
    let btn = document.getElementById("view-more-btn");

    if (!btn) return; // button should already exist in HTML

    btn.style.display = "block";
    btn.onclick = () => loadMoreEpisodes(5); // Load 5 more each click
}

function hideViewMoreButton() {
    const btn = document.getElementById("view-more-btn");
    if (btn) btn.style.display = "none";
}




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




// ===== Initialize =====
document.addEventListener('DOMContentLoaded', fetchAllContent);