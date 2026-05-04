import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import { PokemonPage } from './pages/PokemonPage';
import { TasksPage } from './pages/TasksPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="app-header">
          <nav className="app-nav" aria-label="Navigation principale">
            <Link to="/" className="app-link">
              Tasks
            </Link>
            <Link to="/pokemon" className="app-link">
              Page Pokémon
            </Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<TasksPage />} />
            <Route path="/pokemon" element={<PokemonPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
