
const params= new URLSearchParams(location.search)
const imdbID=params.get("id");
const movieDetail=document.querySelector("#movie-detail");
// console.log(params,imdbID);

//console.log(imdbID);
if(imdbID){
    searchMovie(imdbID.trim())
}

async function searchMovie(imdbID) {

let response = await fetch(`http://www.omdbapi.com/?apikey=b96812a8&i=${imdbID}&plot=full`);
let data = await response.json();
console.log(data);


if(data.Response=="True"){
  displayMovie(data)
}
else{
  console.log(data.Error);
  
}

}

// function displayMovie(data){
 

//     movieDetail.innerHTML=` <div>
//     <img src=${data.Poster} alt="">
// </div>


// <div>
//     <h2>${data.Title}</h2>

//     <section>
//         <p>${data.Released}</p>
//          <p>${data.Rated}</p>
//           <p>${data.Runtime}</p>
//            <p>${data.Genre}</p>
//             <p>${data.imdbRating}/10</p>
             
//     </section>

//     <div>

//         <p>Plot Overview</p>
//         <p>${data.Plot}</p>
//     </div>


//     <div>
//         <section>
//             <p>Director</p>
//             <p>${data.Director}</p>
//         </section>
//         <section>
//             <p>Writer</p>
//             <p>${data.Writer}</p>
//         </section>
//     </div>

//     <div>
//          <p>Actors</p>
//             <p>${data.Actors}</p>
//     </div>
// <button>
//     <a href=https://www.imdb.com/title/${data.imdbID} target="_blank">View on IMDb</a>
//        </button>
//     </div> 
//         `



// }



function displayMovie(data) {

    movieDetail.innerHTML = `

    <div class="movie-container">

        <div class="poster">
            <img src="${data.Poster}" alt="${data.Title}">
        </div>

        <div class="movie-info">

            <h2>${data.Title}</h2>

            <div class="movie-meta">
                <span>${data.Released}</span>
                <span>${data.Rated}</span>
                <span>${data.Runtime}</span>
                <span>${data.Genre}</span>
                <span>⭐ ${data.imdbRating}/10</span>
            </div>

            <div class="plot">
                <h3>Plot Overview</h3>
                <p>${data.Plot}</p>
            </div>

            <div class="details">
                <div>
                    <h3>Director</h3>
                    <p>${data.Director}</p>
                </div>

                <div>
                    <h3>Writer</h3>
                    <p>${data.Writer}</p>
                </div>

                <div>
                    <h3>Actors</h3>
                    <p>${data.Actors}</p>
                </div>

                <div>
                    <h3>Language</h3>
                    <p>${data.Language}</p>
                </div>

                <div>
                    <h3>Country</h3>
                    <p>${data.Country}</p>
                </div>
            </div>

            <a class="imdb-btn"
               href="https://www.imdb.com/title/${data.imdbID}/"
               target="_blank">
               View on IMDb
            </a>

        </div>

    </div>
    `;
}
