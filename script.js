const apiKey = "c60c485";

const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieResult = document.getElementById("movieResult");

searchBtn.addEventListener("click", () => {
    const movieName = movieInput.value.trim();

    if (movieName === "") return;

    fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`)
        .then(response => response.json())
        .then(data => {

            if (data.Response === "False") {
                movieResult.innerHTML = "<p>❌ Movie not found!</p>";
                return;
            }

            movieResult.innerHTML = `
                <div class="movie-card">
                    <img src="${data.Poster}" alt="Poster">
                    <div>
                        <h2>${data.Title} (${data.Year})</h2>
                        <p><strong>Genre:</strong> ${data.Genre}</p>
                        <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
                        <p><strong>Actors:</strong> ${data.Actors}</p>
                        <p><strong>Plot:</strong> ${data.Plot}</p>
                    </div>
                </div>
            `;
        })
        .catch(error => {
            movieResult.innerHTML = "<p>⚠️ Something went wrong!</p>";
        });
});

