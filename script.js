const API_URL = "https://world-movies-api.sainivikas6095.workers.dev";

// Popular Movies
const popularMovies = [
    "Animal",
    "Ramayan",
    "KGF",
    "KGF Chapter 2",
    "Jailer",
    "Marco",
    "Dhurandhar"
];

// Latest Movies
const latestMovies = [
    "Dhurandhar",
    "Marco",
    "Pushpa 2",
    "Kantara Chapter 1",
    "Sikandar",
    "War 2"
];


// Movie Information Function
async function getMovieDetails(imdbID) {

    const response = await fetch(
        API_URL + "/details?imdbID=" + encodeURIComponent(imdbID)
    );

    const data = await response.json();

    if (!response.ok || data.Response === "False") {
        throw new Error("Movie Details नहीं मिली");
    }

    return data;
}


// Movie Card Function
async function createMovieCard(movie, container) {

    const card = document.createElement("div");
    card.className = "movie";

    const title = document.createElement("h2");
    title.innerText = movie.Title;
    card.appendChild(title);

    if (movie.Poster && movie.Poster !== "N/A") {

        const poster = document.createElement("img");

        poster.src = movie.Poster;
        poster.alt = movie.Title;

        card.appendChild(poster);
    }

    const year = document.createElement("p");
    year.innerText = "रिलीज वर्ष: " + movie.Year;

    card.appendChild(year);


    // Full Details Button
    const detailsButton = document.createElement("button");

    detailsButton.innerText = "पूरी जानकारी देखें";

    const detailsBox = document.createElement("div");

    detailsBox.className = "movie-details";
    detailsBox.hidden = true;


    detailsButton.onclick = async function() {

        if (detailsBox.innerHTML !== "") {

            detailsBox.hidden = !detailsBox.hidden;

            detailsButton.innerText = detailsBox.hidden
                ? "पूरी जानकारी देखें"
                : "जानकारी छिपाएँ";

            return;
        }

        detailsButton.disabled = true;
        detailsButton.innerText = "लोड हो रहा है...";

        try {

            const details = await getMovieDetails(movie.imdbID);

            function addInfo(label, value) {

                if (value && value !== "N/A") {

                    const p = document.createElement("p");

                    p.innerText = label + ": " + value;

                    detailsBox.appendChild(p);
                }
            }

            addInfo("फिल्म का नाम", details.Title);
            addInfo("रिलीज तारीख", details.Released);
            addInfo("IMDb Rating", details.imdbRating);
            addInfo("अभिनेता", details.Actors);
            addInfo("निर्देशक", details.Director);
            addInfo("लेखक", details.Writer);
            addInfo("Genre", details.Genre);
            addInfo("Runtime", details.Runtime);
            addInfo("Language", details.Language);
            addInfo("Country", details.Country);
            addInfo("फिल्म की कहानी", details.Plot);

            card.appendChild(detailsBox);

            detailsBox.hidden = false;

            detailsButton.innerText = "जानकारी छिपाएँ";

        } catch (error) {

            detailsButton.innerText = "दोबारा कोशिश करें";

            console.error(error);

        } finally {

            detailsButton.disabled = false;
        }
    };

    card.appendChild(detailsButton);


    // YouTube Trailer Button
    const trailerButton = document.createElement("button");

    trailerButton.innerText = "▶ Watch Trailer";

    trailerButton.onclick = async function() {

        trailerButton.disabled = true;
        trailerButton.innerText = "Trailer खोज रहे हैं...";

        try {

            const trailerResponse = await fetch(
                API_URL + "/trailer?query=" +
                encodeURIComponent(movie.Title + " " + movie.Year)
            );

            const trailerData = await trailerResponse.json();

            if (!trailerResponse.ok || !trailerData.videoId) {

                throw new Error("Trailer नहीं मिला");
            }

            const video = document.createElement("iframe");

            video.src = trailerData.embedUrl;
            video.width = "100%";
            video.height = "250";

            video.allowFullscreen = true;

            video.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

            video.title = trailerData.title || "Movie Trailer";

            card.appendChild(video);

            trailerButton.innerText = "Trailer चल रहा है";

        } catch (error) {

            trailerButton.innerText = "Trailer नहीं मिला";

            console.error(error);

        } finally {

            trailerButton.disabled = false;
        }
    };

    card.appendChild(trailerButton);

    container.appendChild(card);
}


// Search Movies
async function searchMovie() {

    const name = document.getElementById("search").value.trim();

    const result = document.getElementById("result");

    const container = document.getElementById("movies-container");

    if (!name) {

        result.innerText = "फिल्म का नाम लिखें!";

        return;
    }

    result.innerText = "फिल्म खोजी जा रही है...";

    container.innerHTML = "";

    try {

        const response = await fetch(
            API_URL + "/search?query=" + encodeURIComponent(name)
        );

        const data = await response.json();

        if (!response.ok || data.Response === "False" || !data.Search) {

            result.innerText = "फिल्म नहीं मिली!";

            return;
        }

        result.innerText = "फिल्म मिल गई!";

        for (const movie of data.Search) {

            await createMovieCard(movie, container);
        }

    } catch (error) {

        result.innerText = "API में समस्या है!";

        console.error(error);
    }
}


// Load Movie Sections
async function loadMovieSection(movieNames, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "<p>Movies लोड हो रही हैं...</p>";

    container.innerHTML = "";

    for (const movieName of movieNames) {

        try {

            const response = await fetch(
                API_URL + "/search?query=" +
                encodeURIComponent(movieName)
            );

            const data = await response.json();

            if (
                !response.ok ||
                data.Response === "False" ||
                !data.Search
            ) {
                continue;
            }

            const movie = data.Search.find(
                item => item.Type === "movie"
            );

            if (movie) {

                await createMovieCard(movie, container);
            }

        } catch (error) {

            console.error(movieName, error);
        }
    }

    if (container.children.length === 0) {

        container.innerHTML = "<p>Movies अभी उपलब्ध नहीं हैं।</p>";
    }
}


// Load Popular and Latest Movies
document.addEventListener("DOMContentLoaded", function() {

    loadMovieSection(
        popularMovies,
        "popular-movies-container"
    );

    loadMovieSection(
        latestMovies,
        "latest-movies-container"
    );

});
