import React, { useState } from 'react';
import { Moon, Sun, LayoutDashboard, ShoppingCart, Users, BookOpen } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ProductCatalog from './components/ProductCatalog';
import CollaborationTool from './components/CollaborationTool';
import InteractiveQuiz from './components/InteractiveQuiz';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeProject, setActiveProject] = useState('dashboard');

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const projects = [
    { id: 'dashboard', name: 'Interactive Dashboard', icon: LayoutDashboard },
    { id: 'catalog', name: 'Product Catalog', icon: ShoppingCart },
    { id: 'collaboration', name: 'Collaboration Tool', icon: Users },
    { id: 'quiz', name: 'Interactive Quiz', icon: BookOpen },
  ];

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <header className="app-header">
        <h1>Portfolio Showcase</h1>
        <button onClick={toggleDarkMode} className="theme-toggle" aria-label="Toggle theme">
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </header>

      <nav className="project-nav">
        {projects.map((project) => (
          <button
            key={project.id}
            onClick={() => setActiveProject(project.id)}
            className={`nav-btn ${activeProject === project.id ? 'active' : ''}`}
          >
            <project.icon size={20} />
            <span>{project.name}</span>
          </button>
        ))}
      </nav>

      <main className="project-content">
        {activeProject === 'dashboard' && <Dashboard darkMode={darkMode} />}
        {activeProject === 'catalog' && <ProductCatalog darkMode={darkMode} />}
        {activeProject === 'collaboration' && <CollaborationTool darkMode={darkMode} />}
        {activeProject === 'quiz' && <InteractiveQuiz darkMode={darkMode} />}
      </main>
    </div>
  );
}

export default App;
