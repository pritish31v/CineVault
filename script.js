const APILINK = "https://api.tvmaze.com/shows";
const SEARCHAPI = "https://api.tvmaze.com/search/shows?q=";

const main = document.getElementById("section");
const form = document.getElementById("form");
const search = document.getElementById("query");

returnShows(APILINK, false);

function returnShows(url, isSearch) {
    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error("HTTP error " + res.status);
            return res.json();
        })
        .then(data => {
            main.innerHTML = "";
            const list = isSearch ? data.map(item => item.show) : data;

            list.slice(0, 24).forEach(show => {
                const div_column = document.createElement('div');
                div_column.className = 'column';

                const div_card = document.createElement('div');
                div_card.className = 'card';

                const image = document.createElement('img');
                image.className = 'thumbnail';
                image.alt = show.name;
                image.src = show.image && show.image.medium
                    ? show.image.medium
                    : "https://via.placeholder.com/300x350?text=No+Image";

                const title = document.createElement('h3');
                title.textContent = show.name;

                div_card.appendChild(image);
                div_card.appendChild(title);
                div_column.appendChild(div_card);
                main.appendChild(div_column);
            });
        })
        .catch(err => {
            main.innerHTML = `<p style="color:#ffcc00; text-align:center; padding:20px;">Error: ${err.message}</p>`;
        });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchTerm = search.value.trim();
    if (searchTerm) {
        returnShows(SEARCHAPI + encodeURIComponent(searchTerm), true);
        search.value = "";
    }
});