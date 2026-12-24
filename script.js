 async function searchMovie() {
    const name = document.getElementById("search").value.trim();
    const result = document.getElementById("result");
    const container = document.getElementById("movies-container");

    if (!name) {
        result.innerText = "Movie का नाम लिखें!";
        return;
    }

    result.innerText = "Movie खोजी जा रही है...";
    container.innerHTML = "";

    try {
        const apiUrl = "https://world-movies-api.sainivikas6095.workers.dev";

        // OMDb Movie Search
        const response = await fetch(
            apiUrl + "/search?query=" + encodeURIComponent(name)
        );

        const data = await response.json();

        if (!response.ok || data.Response === "False" || !data.Search) {
            result.innerText = "Movie नहीं मिली!";
            return;
        }

        result.innerText = "Movie मिल गई!";

        data.Search.forEach(function(movie) {
            const card = document.createElement("div");
            card.className = "movie";

            const title = document.createElement("h2");
            title.innerText = movie.Title;
            card.appendChild(title);

            if (movie.Poster && movie.Poster !== "N/A") {
                const poster = document.createElement("img");
                poster.src = movie.Poster;
                poster.alt = movie.Title;
                poster.style.width = "150px";
                card.appendChild(poster);
            }

            const year = document.createElement("p");
            year.innerText = "Release Year: " + movie.Year;
            card.appendChild(year);

            const imdb = document.createElement("p");
            imdb.innerText = "IMDb ID: " + movie.imdbID;
            card.appendChild(imdb);

            // YouTube Trailer
            const trailerButton = document.createElement("button");
            trailerButton.innerText = "▶ Watch Trailer";

            trailerButton.onclick = async function() {
                trailerButton.disabled = true;
                trailerButton.innerText = "Trailer खोज रहे हैं...";

                try {
                    const trailerResponse = await fetch(
                        apiUrl + "/trailer?query=" +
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
                    video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

                    video.title = trailerData.title || "Movie Trailer";

                    card.appendChild(video);

                    trailerButton.innerText = "Trailer चलाएँ";

                } catch (error) {
                    trailerButton.innerText = "Trailer नहीं मिला";
                    console.error(error);
                }
            };

            card.appendChild(trailerButton);
            container.appendChild(card);
        });

    } catch (error) {
        result.innerText = "API में समस्या है! दोबारा कोशिश करें।";
        console.error(error);
    }
 }
