import { useEffect } from 'react';

export const PokemonPage = () => {
  const filterCards = (value) => {
    const container = document.getElementById('pokemon-container');
    if (!container) return;
    const valueTrim = String(value || '').toLowerCase().trim();
    Array.from(container.children).forEach((card) => {
      const nameEl = card.querySelector('.name');
      const name = nameEl ? nameEl.textContent.toLowerCase() : '';
      const matches = !valueTrim || name.includes(valueTrim);
      card.style.display = matches ? '' : 'none';
    });
  };

  useEffect(() => {
    import('../assets/scripts.js');
  }, []);

  return (
    <section className="pokemon-page">
      <h1>Pokémon List</h1>
      <div style={{ margin: '12px 0' }}>
        <input
          aria-label="Rechercher des Pokémon"
          placeholder="Rechercher par nom ou numéro..."
          onInput={(e) => filterCards(e.target.value)}
          style={{ padding: '8px 12px', width: '100%', maxWidth: 420 }}
        />
      </div>
      <div id="pokemon-container" className="pokemon-grid" />
    </section>
  );
};