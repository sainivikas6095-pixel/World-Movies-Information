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
    "King",
    "Dhurandhar",
    "Marco",
    "Pushpa 2",
    "Kantara Chapter 1",
    "Sikandar",
    "War 2"
];
// Create Movie Card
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

    year.innerText = "Release Year: " + movie.Year;

    card.appendChild(year);


    // Movie Information Button
    const detailsButton = document.createElement("button");

    detailsButton.innerText = "View Full Information";

    detailsButton.onclick = function() {

        window.location.href =
            "movie.html?imdbID=" +
            encodeURIComponent(movie.imdbID);
    };

    card.appendChild(detailsButton);


    // Trailer Button
    const trailerButton = document.createElement("button");

    trailerButton.innerText = "▶ Watch Trailer";

    trailerButton.onclick = function() {

        const params = new URLSearchParams({
            title: movie.Title,
            year: movie.Year,
            imdbID: movie.imdbID
        });

        window.location.href = "trailer.html?" + params.toString();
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

        result.innerText = "Please enter a movie name.";

        return;
    }

    result.innerText = "Searching movies...";

    container.innerHTML = "";

    try {

        const response = await fetch(
            API_URL + "/search?query=" + encodeURIComponent(name)
        );

        const data = await response.json();

        if (!response.ok || data.Response === "False" || !data.Search) {

            result.innerText = "No movies found.";

            return;
        }

        result.innerText = "Search Results";

        for (const movie of data.Search) {

            await createMovieCard(movie, container);
        }

    } catch (error) {

        result.innerText = "API Error. Please try again.";

        console.error(error);
    }
}


// Load Popular and Latest Movies
async function loadMovieSection(movieNames, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "<p>Loading movies...</p>";

    for (const movieName of movieNames) {

        try {

            const response = await fetch(
                API_URL + "/search?query=" +
                encodeURIComponent(movieName)
            );

            const data = await response.json();

            if (!response.ok || data.Response === "False" || !data.Search) {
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

        container.innerHTML = "<p>Movies are not available.</p>";
    }
}


// Load Sections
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
