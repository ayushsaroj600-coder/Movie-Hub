
// API = "http://www.omdbapi.com/?apikey=b96812a8&t=avenger"; // single move and with use s of after &
API = "http://www.omdbapi.com/?apikey=b96812a8&t=avenger";  // Multiple move and with use  t of after &

const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const suggestions = document.querySelector("#suggestions");


let timer;

movieInput.addEventListener("input", () => {

  clearTimeout(timer);

  const query = movieInput.value.trim();

  if (query.length < 2) {
    suggestions.innerHTML = "";
    suggestions.style.display = "none";
    return;
  }

  timer = setTimeout(() => {
    getSuggestions(query);
  }, 400);

});


async function getSuggestions(query) {

  try {

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=b96812a8&s=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    suggestions.innerHTML = "";

    if (data.Response === "True") {

      suggestions.style.display = "block";


      data.Search.slice(0, 5).forEach(movie => {

        const div = document.createElement("div");

        div.classList.add("suggestion-item");

        div.textContent =
          `${movie.Title} (${movie.Year})`;

        div.addEventListener("click", () => {

          movieInput.value = movie.Title;

          suggestions.style.display = "none";

          searchMovies(movie.Title);

        });

        suggestions.appendChild(div);

      });

    } else {

      suggestions.style.display = "none";

    }

  } catch (error) {

    console.log("Error:", error);

  }

}


movieForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const query = movieInput.value.trim()
  suggestions.style.display = "none";

  if (!query) {
    return
  }


  console.log(query);
  searchMovies(query)
})

async function searchMovies(movieName) {

  movieHub.innerHTML = ` <div class="loader"></div>`


  let response = await fetch(`http://www.omdbapi.com/?apikey=b96812a8&s=${movieName}`)

  let data = await response.json();
  console.log(data);


  if (data.Response === "True") {
    displayMovies(data.Search);
  } else {
    movieHub.innerHTML = `<p>${data.Error}</p>`;
  }




  function displayMovies(movies) {

    movieHub.innerHTML = ""


    movies.forEach((movie) => {
      const div = document.createElement("div");


      div.dataset.imdbID = movie.imdbID
      div.setAttribute("class", "movie-card");


      div.innerHTML = `

       
           <div>
           <img src=${movie.Poster} alt="">

           </div>

     <div>

    <p>${movie.Title}</p>
      <p>${movie.Year}</p>

     </div>
     `

      movieHub.append(div)

    })

  }


  //   movieHub.addEventListener("click",(e) =>{

  //   e.stopPropagation();
  //   const moviecard=e.target.closest(".movie-card")



  // const imdbID=moviecard.dataset.imdbID

  //    location.href = `moviedetail.html?id=${imdbID}`  // ek web page se dusre web page tak jana 



  // })


  movieHub.addEventListener("click", (e) => {

    const moviecard = e.target.closest(".movie-card");

    // Check karo click movie card par hua hai ya nahi
    if (!moviecard) return;

    const imdbID = moviecard.dataset.imdbID;

    // Detail page par movie ID bhejo
    window.location.href =
      `./moviedetail.html?id=${encodeURIComponent(imdbID)}`;

  });

}



const TMDB_API_KEY = "";

const categoryButtons =
    document.querySelectorAll(".category-btn");

// Har category button par click event
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const genreId = button.dataset.genre;

        // Active button change karna
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Selected category ki movies load karna
        getCategoryMovies(28);

    });

});


// Category wise movies fetch karna
async function getCategoryMovies(genreId) {

    movieHub.innerHTML = "Loading movies...";

    try {

        const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
        );

        const data = await response.json();

        displayCategoryMovies(data.results);

    } catch (error) {

        console.log(error);

        movieHub.innerHTML =
            "<p>Unable to load movies.</p>";

    }

}


// Movies display karna
function displayCategoryMovies(movies) {

    movieHub.innerHTML = "";

    movies.forEach(movie => {

        const div = document.createElement("div");

        div.classList.add("movie-card");

        div.dataset.title = movie.title;

        div.innerHTML = `

            <img
                src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                alt="${movie.title}"
            >

            <h3>${movie.title}</h3>

            <p>${movie.release_date || "N/A"}</p>

            <p>⭐ ${movie.vote_average.toFixed(1)}</p>

        `;

        movieHub.appendChild(div);

    });

}


div.innerHTML = `
    <img src="${movie.Poster}" alt="${movie.Title}">

    <h3>${movie.Title}</h3>

    <p>${movie.Year}</p>

    <button class="watchlist-btn">
        ❤️ Add to Watchlist
    </button>
`;


// Step 1: localStorage se saved movies get karo
let watchlist = JSON.parse(
    localStorage.getItem("watchlist")
) || [];

// Step 2: Watchlist mein movie add/remove karo
movieHub.addEventListener("click", async (e) => {

    if (!e.target.classList.contains("watchlist-btn")) {
        return;
    }

    const movieCard = e.target.closest(".movie-card");

    const imdbID = movieCard.dataset.imdbID;

    // Check karo movie already saved hai ya nahi
    const alreadyAdded = watchlist.some(
        movie => movie.imdbID === imdbID
    );

    if (alreadyAdded) {
        alert("Movie already in your Watchlist!");
        return;
    }

    // OMDb se complete movie information lao
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`
        );

        const movie = await response.json();

        if (movie.Response === "False") {
            throw new Error(movie.Error);
        }

        // Movie ko array mein add karo
        watchlist.push(movie);

        // localStorage mein save karo
        localStorage.setItem(
            "watchlist",
            JSON.stringify(watchlist)
        );

        e.target.textContent = "❤️ Added";

        alert("Movie added to Watchlist!");

    } catch (error) {
        console.error("Watchlist Error:", error);
        alert("Unable to add movie!");
    }
});

// Step 3: Watchlist display karna
function displayWatchlist() {

    const watchlistMovies =
        document.getElementById("watchlistMovies");

    watchlistMovies.innerHTML = "";

    if (watchlist.length === 0) {
        watchlistMovies.innerHTML =
            "<p>Your Watchlist is empty!</p>";
        return;
    }

    watchlist.forEach(movie => {

        const div = document.createElement("div");

        div.classList.add("movie-card");

        div.innerHTML = `
            <img src="${movie.Poster}" alt="${movie.Title}">

            <h3>${movie.Title}</h3>

            <p>${movie.Year}</p>

            <button
                class="remove-btn"
                data-id="${movie.imdbID}">
                ❌ Remove
            </button>
        `;

        watchlistMovies.appendChild(div);
    });
}

// Step 4: Navbar Watchlist button
document.getElementById("watchlistBtn")
    .addEventListener("click", () => {

        document.getElementById("movieHub").style.display = "none";

        document.getElementById("watchlistSection")
            .style.display = "block";

        displayWatchlist();
    });

// Step 5: Movie remove karna
document.getElementById("watchlistMovies")
    .addEventListener("click", (e) => {

        if (!e.target.classList.contains("remove-btn")) {
            return;
        }

        const imdbID = e.target.dataset.id;

        watchlist = watchlist.filter(
            movie => movie.imdbID !== imdbID
        );

        localStorage.setItem(
            "watchlist",
            JSON.stringify(watchlist)
        );

        displayWatchlist();
    });

// Step 6: Back to Movies
document.getElementById("backToMovies")
    .addEventListener("click", () => {

        document.getElementById("watchlistSection")
            .style.display = "none";

        document.getElementById("movieHub").style.display = "grid";
    });