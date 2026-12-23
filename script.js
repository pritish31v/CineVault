const movies = [
  { title: "3 Idiots", year: 2009, genre: "Comedy", director: "Rajkumar Hirani" },
  { title: "Lagaan", year: 2001, genre: "Drama", director: "Ashutosh Gowariker" },
  { title: "Sholay", year: 1975, genre: "Action", director: "Ramesh Sippy" },
  { title: "Dangal", year: 2016, genre: "Drama", director: "Nitesh Tiwari" },
  { title: "Inception", year: 2010, genre: "Sci-Fi", director: "Christopher Nolan" },
  { title: "Interstellar", year: 2014, genre: "Sci-Fi", director: "Christopher Nolan" },
  { title: "The Dark Knight", year: 2008, genre: "Action", director: "Christopher Nolan" },
  { title: "Baahubali: The Beginning", year: 2015, genre: "Action", director: "S. S. Rajamouli" },
  { title: "Zindagi Na Milegi Dobara", year: 2011, genre: "Comedy", director: "Zoya Akhtar" },
  { title: "Spirited Away", year: 2001, genre: "Animation", director: "Hayao Miyazaki" },
  { title: "Titanic", year: 1997, genre: "Romance", director: "James Cameron" },
  { title: "Dilwale Dulhania Le Jayenge", year: 1995, genre: "Romance", director: "Aditya Chopra" }
];

const search = document.getElementById("search");
const genre = document.getElementById("genre");
const grid = document.getElementById("movies");
const count = document.getElementById("count");

// Fill the genre dropdown from the data
[...new Set(movies.map(m => m.genre))].sort().forEach(g => genre.add(new Option(g, g)));

function render() {
  const text = search.value.trim().toLowerCase();
  const results = movies.filter(m =>
    (m.title.toLowerCase().includes(text) || m.director.toLowerCase().includes(text)) &&
    (!genre.value || m.genre === genre.value)
  );

  count.textContent = results.length
    ? `Showing ${results.length} of ${movies.length} movies`
    : "No movies found. Try another title, director or genre.";

  grid.innerHTML = results.map(m => {
    const hue = (movies.indexOf(m) * 47) % 360;
    return `
      <article class="card">
        <div class="poster" style="background: linear-gradient(160deg, hsl(${hue} 60% 45%), hsl(${hue + 40} 60% 18%))">${m.title}</div>
        <h2>${m.title}</h2>
        <p>${m.year}, ${m.genre}</p>
        <p>Directed by ${m.director}</p>
      </article>`;
  }).join("");
}

search.addEventListener("input", render);
genre.addEventListener("change", render);
render();