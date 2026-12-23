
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


