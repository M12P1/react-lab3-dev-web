const container = document.getElementById('pokemon-container');
const fetchPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const res = await fetch(url);
    const pokemon = await res.json();
    renderCard(pokemon);
};

const renderCard = (data) => {
    // Extraction des données utiles
    const name = data.name[0].toUpperCase() + data.name.slice(1);
    const type = data.types[0].type.name;
    const sprite = data.sprites.other['official-artwork'].front_default;
    const html = `
        <div class="pokemon-card" data-type="${type}">
            <div class="img-container">
                <img src="${sprite}" alt="${name}">
            </div>
            <div class="info">
                <span class="number">#${data.id.toString().padStart(3, '0')}</span>
                <h3 class="name">${name}</h3>
                <small class="type">Type: <span>${type}</span></small>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);
};
// Initialisation
for (let i = 1; i <= 151; i++) fetchPokemon(i);