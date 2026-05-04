const container = document.getElementById('pokemon-container');

// Type -> background color mapping (type-coloring)
const colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#eed',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5',
    ice: '#e0f5ff',
    ghost: '#d6cde6',
    dark: '#d7c8b8',
    steel: '#d8d8d8'
};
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
    const bg = colors[type] || '#ffffff';
    const html = `
        <div class="pokemon-card" data-type="${type}" style="background-color: ${bg}">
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