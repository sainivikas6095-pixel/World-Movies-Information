async function searchMovie() {

    let name = document.getElementById("search").value.trim();

    let result = document.getElementById("result");

    let container = document.getElementById("movies-container");

    if (name === "") {
        result.innerText = "Movie का नाम लिखें!";
        return;
    }

    result.innerText = "Movie खोजी जा रही है...";

    if (!container) {
        container = document.createElement("div");
        container.id = "api-movies";
        document.body.appendChild(container);
    }

    container.innerHTML = "";

    try {

        const response = await fetch(
            "https://world-movies-api.sainivikas6095.workers.dev/search?query=" +
            encodeURIComponent(name)
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error("API connection failed");
        }

        if (data.Response === "False" || !data.Search) {
            result.innerText = "Movie नहीं मिली!";
            return;
        }

        result.innerText = "Movie मिल गई!";

        data.Search.forEach(function(movie) {

            let card = document.createElement("div");
            card.className = "movie";

            let title = document.createElement("h2");
            title.innerText = movie.Title;

            let year = document.createElement("p");
            year.innerText = "Release Year: " + movie.Year;

            let imdb = document.createElement("p");
            imdb.innerText = "IMDb ID: " + movie.imdbID;

            card.appendChild(title);

            if (movie.Poster && movie.Poster !== "N/A") {

                let poster = document.createElement("img");

                poster.src = movie.Poster;
                poster.alt = movie.Title;
                poster.style.width = "150px";

                card.appendChild(poster);
            }

            card.appendChild(year);
            card.appendChild(imdb);

            container.appendChild(card);

        });

    } catch (error) {

        result.innerText = "API में समस्या है! दोबारा कोशिश करें।";

        console.error(error);
    }
}
