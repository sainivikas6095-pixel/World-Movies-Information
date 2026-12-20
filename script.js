function searchMovie() {

    let name = document.getElementById("search").value.toLowerCase();

    let movies = document.querySelectorAll(".movie");

    let found = false;

    movies.forEach(function(movie) {

        if (movie.innerText.toLowerCase().includes(name) && name !== "") {

            movie.style.display = "block";
            found = true;

        } else {

            movie.style.display = "none";

        }

    });

    document.getElementById("result").innerText =
        found ? "Movie मिल गई!" : "Movie नहीं मिली!";
}
