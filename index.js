
// API = "http://www.omdbapi.com/?apikey=b96812a8&t=avenger"; // single move and with use s of after &
API = "http://www.omdbapi.com/?apikey=b96812a8&t=avenger";  // Multiple move and with use  t of after &

const movieForm= document.querySelector("#movieForm");
 const movieInput = document.querySelector("#movieInput");
 const movieHub = document.querySelector("#movieHub");

movieForm.addEventListener("submit",(e)=>{
  e.preventDefault();

  let query=movieInput.value.trim()
if(!query){
  return
}


  console.log(query);
  searchMovies(query)
})

 async function searchMovies(movieName) {

 movieHub.innerHTML=` <div class="loader"></div>`


  let response = await fetch(`http://www.omdbapi.com/?apikey=b96812a8&s=${movieName}`)

let data = await response.json();
console.log(data);


// if(data.Response=="True"){
//   displayMovies(data.Search);
// }
// else{
//   console.log(data.Error);
//   movieHub.innerHTML=`<p>${data.Error}</p>`;
// }
// displayMovies(data.Search)
// }
if (data.Response === "True") {
    displayMovies(data.Search);
} else {
    movieHub.innerHTML = `<p>${data.Error}</p>`;
}




function displayMovies(movies){

 movieHub.innerHTML=""


  movies.forEach((movie)=>{
const div =document.createElement("div");


div.dataset.imdbID=movie.imdbID
div.setAttribute("class","movie-card");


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


