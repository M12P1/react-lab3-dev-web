import { useEffect } from 'react';

export const PokemonPage = () => {
    useEffect(() => {
        import('../assets/scripts.js');
    }, []);

    return (
        <section className="pokemon-page">
            <h1>Pokémon List</h1>
            <div id="pokemon-container" className="pokemon-grid" />
        </section>
    );
};