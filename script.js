const API_URL = "https://world-movies-api.sainivikas6095.workers.dev";

// Popular Movies
const popularMovies = [
    "Animal",
    "KGF",
    "KGF Chapter 2",
    "Jailer",
    "Marco",
    "Dhurandhar",
    "Vikram"
];

// Latest Movies
const latestMovies = [
    "King",
    "Dhurandhar",
    "Marco",
    "Pushpa: The Rule - Part 2",
    "Kantara: A Legend - Chapter 1",
    "Sikandar",
    "Ramayana: Rise of a Legend"
];

// Manually Added Movies
const manualMovies = {
    "king": {
        Title: "King",
        Year: "2026",
        Poster: "N/A",
        imdbID: "MANUAL-KING",
        manualDetails: {
            Title: "King",
            Released: "To Be Announced",
            imdbRating: "Not Available",
            Actors: "Shah Rukh Khan",
            Director: "To Be Announced",
            Writer: "To Be Announced",
            Genre: "To Be Announced",
            Runtime: "To Be Announced",
            Language: "Hindi",
            Country: "India",
            Plot: "Official Story Details To Be Announced"
        }
    }
};

// Find Movie
async function getMovie(name) {
    const manualMovie = manualMovies[name.toLowerCase()];
    if (manualMovie) return manualMovie;

    const response = await fetch(
        API_URL + "/search?query=" + encodeURIComponent(name)
    );

    const data = await response.json();

    if (!response.ok || data.Response === "False" || !data.Search) {
        return null;
    }

    return data.Search.find(
        item => item.Title.toLowerCase() === name.toLowerCase()
    ) || null;
}

// Show Movie Information
async function loadDetails(movie, detailsBox) {
    let details;

    if (movie.manualDetails) {
        details = movie.manualDetails;
    } else {
        const response = await fetch(
            API_URL + "/details?imdbID=" + encodeURIComponent(movie.imdbID)
        );

        details = await response.json();

        if (!response.ok || details.Response === "False") {
            throw new Error("Information not found");
        }
    }

    const fields = [
        ["Movie Title", details.Title],
        ["Release Date", details.Released],
        ["IMDb Rating", details.imdbRating],
        ["Cast", details.Actors],
        ["Director", details.Director],
        ["Writer", details.Writer],
        ["Genre", details.Genre],
        ["Runtime", details.Runtime],
        ["Language", details.Language],
        ["Country", details.Country],
        ["Story", details.Plot]
    ];

    fields.forEach(([label, value]) => {
        if (value && value !== "N/A") {
            const p = document.createElement("p");
            p.innerText = label + ": " + value;
            detailsBox.appendChild(p);
        }
    });
}

// Create Movie Card
async function createMovieCard(movie, container) {
    const card = document.createElement("article");
    card.className = "movie";

    const title = document.createElement("h3");
    title.innerText = movie.Title;
    card.appendChild(title);

    let poster = null;

    if (movie.Poster && movie.Poster !== "N/A") {
        poster = document.createElement("img");
        poster.src = movie.Poster;
        poster.alt = movie.Title + " poster";
        poster.loading = "lazy";
        card.appendChild(poster);
    } else {
        const placeholder = document.createElement("div");
        placeholder.className = "poster-placeholder";
        placeholder.innerText = "Poster Not Available";
        card.appendChild(placeholder);
    }

    const year = document.createElement("p");
    year.innerText = "Release Year: " + (movie.Year || "N/A");
    card.appendChild(year);

    // Full Information Button
    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.innerText = "View Full Information";

    const detailsBox = document.createElement("div");
    detailsBox.className = "movie-details";
    detailsBox.hidden = true;

    detailsButton.onclick = async function() {
        if (detailsBox.childElementCount > 0) {
            detailsBox.hidden = !detailsBox.hidden;

            detailsButton.innerText = detailsBox.hidden
                ? "View Full Information"
                : "Hide Information";

            return;
        }

        detailsButton.disabled = true;
        detailsButton.innerText = "Loading Information...";

        try {
            await loadDetails(movie, detailsBox);

            card.appendChild(detailsBox);
            detailsBox.hidden = false;
            detailsButton.innerText = "Hide Information";

        } catch (error) {
            detailsButton.innerText = "Try Again";
            console.error(error);
        }

        detailsButton.disabled = false;
    };

    if (poster) {
        poster.onclick = () => detailsButton.click();
    }

    card.appendChild(detailsButton);

    // Watch Trailer Button
    const trailerButton = document.createElement("button");
    trailerButton.type = "button";
    trailerButton.className = "trailer-button";
    trailerButton.innerText = "▶ Watch Trailer";

    trailerButton.onclick = async function() {
        trailerButton.disabled = true;
        trailerButton.innerText = "Searching Trailer...";

        try {
            const query = movie.Title === "King"
                ? "King Shah Rukh Khan official trailer"
                : movie.Title + " " + movie.Year;

            const response = await fetch(
                API_URL + "/trailer?query=" + encodeURIComponent(query)
            );

            const trailerData = await response.json();

            if (
                !response.ok ||
                !trailerData.videoId ||
                !trailerData.embedUrl
            ) {
                throw new Error("Trailer not found");
            }

            const oldVideo = card.querySelector("iframe");
            if (oldVideo) oldVideo.remove();

            const video = document.createElement("iframe");
            video.src = trailerData.embedUrl;
            video.title = movie.Title + " Trailer";
            video.allowFullscreen = true;
            video.loading = "lazy";
            video.allow =
                "accelerometer; autoplay
