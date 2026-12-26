const API_URL = "https://world-movies-api.sainivikas6095.workers.dev";
const popularMovies = [
    "Animal",
    "Ramayan",
    "KGF",
    "KGF Chapter 2",
    "Jailer",
    "Marco",
    "Dhurandhar",
    "Kaththi",
    "Vikram"
];
const latestMovies = [
    "King",
    "Dhurandhar",
    "Marco",
    "Pushpa: The Rule - Part 2",
    "Kantara: A Legend - Chapter 1",
    "Sikandar",
    "Ramayana: Rise of a Legend"
];


// Find Movie
async function getMovie(name) {
    const response = await fetch(
        API_URL + "/search?query=" + encodeURIComponent(name)
    );

    const data = await response.json();

    if (!response.ok || data.Response === "False" || !data.Search) {
        return null;
    }

    const movie = data.Search.find(function(item) {
        return item.Title.toLowerCase() === name.toLowerCase();
    });

    return movie || null;
}


// Create Movie Card
async function createMovieCard(name, container) {

    const movie = await getMovie(name);

    if (!movie) {
        console.log("Movie not found:", name);
        return;
    }

    const card = document.createElement("div");
    card.className = "movie";

    const title = document.createElement("h3");
    title.innerText = movie.Title;
    card.appendChild(title);

    if (movie.Poster && movie.Poster !== "N/A") {
        const poster = document.createElement("img");
        poster.src = movie.Poster;
        poster.alt = movie.Title;

        poster.onclick = function() {
            detailsButton.click();
        };

        card.appendChild(poster);
    }

    const year = document.createElement("p");
    year.innerText = "Release Year: " + movie.Year;
    card.appendChild(year);

    // Full Information
    const detailsButton = document.createElement("button");
    detailsButton.innerText = "View Full Information";

    const detailsBox = document.createElement("div");
    detailsBox.className = "movie-details";
    detailsBox.hidden = true;

    detailsButton.onclick = async function() {

        if (detailsBox.innerHTML !== "") {
            detailsBox.hidden = !detailsBox.hidden;
            return;
        }

        detailsButton.disabled = true;
        detailsButton.innerText = "Loading Information...";

        try {
            const response = await fetch(
                API_URL + "/details?imdbID=" +
                encodeURIComponent(movie.imdbID)
            );

            const details = await response.json();

            if (!response.ok || details.Response === "False") {
                throw new Error("Information not found");
            }

            function addInfo(label, value) {
                if (value && value !== "N/A") {
                    const p = document.createElement("p");
                    p.innerText = label + ": " + value;
                    detailsBox.appendChild(p);
                }
            }

            addInfo("Movie Title", details.Title);
            addInfo("Release Date", details.Released);
            addInfo("IMDb Rating", details.imdbRating);
            addInfo("Actors", details.Actors);
            addInfo("Director", details.Director);
            addInfo("Writer", details.Writer);
            addInfo("Genre", details.Genre);
            addInfo("Runtime", details.Runtime);
            addInfo("Language", details.Language);
            addInfo("Country", details.Country);
            addInfo("Story", details.Plot);

            card.appendChild(detailsBox);
            detailsBox.hidden = false;

            detailsButton.innerText = "Hide Information";

        } catch (error) {
            detailsButton.innerText = "Try Again";
            console.error(error);
        }

        detailsButton.disabled = false;
    };

    card.appendChild(detailsButton);

    // Watch Trailer
    const trailerButton = document.createElement("button");
    trailerButton.innerText = "▶ Watch Trailer";

    trailerButton.onclick = async function() {

        trailerButton.disabled = true;
        trailerButton.innerText = "Searching Trailer...";

        try {
            const response = await fetch(
                API_URL + "/trailer?query=" +
                encodeURIComponent(movie.Title + " " + movie.Year)
            );

            const trailerData = await response.json();

            if (!response.ok || !trailerData.videoId) {
                throw new Error("Trailer not found");
            }

            const video = document.createElement("iframe");

            video.src = trailerData.embedUrl;
            video.width = "100%";
            video.height = "220";
            video.allowFullscreen = true;
            video.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

            video.title = movie.Title + " Trailer";

            card.appendChild(video);

            trailerButton.innerText = "Trailer Playing";

        } catch (error) {
            trailerButton.innerText = "Trailer Not Found";
            console.error(error);
        }

        trailerButton.disabled = false;
    };

    card.appendChild(trailerButton);
    container.appendChild(card);
}


// Load Movie Gallery
async function loadMovies(list, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    for (const name of list) {
        await createMovieCard(name, container);
    }
}


// Movie Search
async function searchMovie() {

    const name = document.getElementById("search").value.trim();
    const result = document.getElementById("result");
    const container = document.getElementById("movies-container");

    if (!name) {
        result.innerText = "Please Enter Movie Name!";
        return;
    }

    result.innerText = "Searching Movies...";
    container.innerHTML = "";

    try {
        const response = await fetch(
            API_URL + "/search?query=" + encodeURIComponent(name)
        );

        const data = await response.json();

        if (!response.ok || data.Response === "False" || !data.Search) {
            result.innerText = "Movie Not Found!";
            return;
        }

        result.innerText = "Search Results:";

        data.Search.forEach(function(movie) {

            const card = document.createElement("div");
            card.className = "movie";

            const title = document.createElement("h3");
            title.innerText = movie.Title;
            card.appendChild(title);

            if (movie.Poster && movie.Poster !== "N/A") {
                const poster = document.createElement("img");
                poster.src = movie.Poster;
                poster.alt = movie.Title;
                poster.onclick = function() {
                    detailsButton.click();
                };
                card.appendChild(poster);
            }

            const year = document.createElement("p");
            year.innerText = "Release Year: " + movie.Year;
            card.appendChild(year);

            const detailsButton = document.createElement("button");
            detailsButton.innerText = "View Full Information";

            const detailsBox = document.createElement("div");
            detailsBox.className = "movie-details";
            detailsBox.hidden = true;

            detailsButton.onclick = async function() {

                if (detailsBox.innerHTML !== "") {
                    detailsBox.hidden = !detailsBox.hidden;
                    return;
                }

                try {
                    const response = await fetch(
                        API_URL + "/details?imdbID=" +
                        encodeURIComponent(movie.imdbID)
                    );

                    const details = await response.json();

                    if (!response.ok || details.Response === "False") {
                        throw new Error("Details not found");
                    }

                    const fields = [
                        ["Movie Title", details.Title],
                        ["Release Date", details.Released],
                        ["IMDb Rating", details.imdbRating],
                        ["Actors", details.Actors],
                        ["Director", details.Director],
                        ["Writer", details.Writer],
                        ["Genre", details.Genre],
                        ["Runtime", details.Runtime],
                        ["Language", details.Language],
                        ["Country", details.Country],
                        ["Story", details.Plot]
                    ];

                    fields.forEach(function(item) {
                        if (item[1] && item[1] !== "N/A") {
                            const p = document.createElement("p");
                            p.innerText = item[0] + ": " + item[1];
                            detailsBox.appendChild(p);
                        }
                    });

                    card.appendChild(detailsBox);
                    detailsBox.hidden = false;
                    detailsButton.innerText = "Hide Information";

                } catch (error) {
                    detailsButton.innerText = "Try Again";
                    console.error(error);
                }
            };

            card.appendChild(detailsButton);

            const trailerButton = document.createElement("button");
            trailerButton.innerText = "▶ Watch Trailer";

            trailerButton.onclick = async function() {

                try {
                    const response = await fetch(
                        API_URL + "/trailer?query=" +
                        encodeURIComponent(movie.Title + " " + movie.Year)
                    );

                    const trailerData = await response.json();

                    if (!response.ok || !trailerData.videoId) {
                        throw new Error("Trailer not found");
                    }

                    const video = document.createElement("iframe");
                    video.src = trailerData.embedUrl;
                    video.width = "100%";
                    video.height = "220";
                    video.allowFullscreen = true;
                    video.title = movie.Title + " Trailer";

                    card.appendChild(video);
                    trailerButton.innerText = "Trailer Playing";

                } catch (error) {
                    trailerButton.innerText = "Trailer Not Found";
                    console.error(error);
                }
            };

            card.appendChild(trailerButton);
            container.appendChild(card);
        });

    } catch (error) {
        result.innerText = "API Error! Please Try Again.";
        console.error(error);
    }
}


// Load Popular and Latest Movies
document.addEventListener("DOMContentLoaded", function() {

    loadMovies(popularMovies, "popular-movies-container");

    loadMovies(latestMovies, "latest-movies-container");

});
