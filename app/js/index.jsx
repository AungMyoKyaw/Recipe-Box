import React, { useState, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import '../style/style.scss';

// Storage utility functions
const storage = {
  get: () => {
    try {
      return JSON.parse(localStorage.getItem('recipe') || '[]');
    } catch {
      return [];
    }
  },
  set: (recipes) => {
    localStorage.setItem('recipe', JSON.stringify(recipes));
  },
  isSupported: () => typeof Storage !== 'undefined',
};

// Ingredient List Component
function Ingredient({ ingList }) {
  return (
    <ul>
      {ingList.map((elem, index) => (
        <li key={index}>
          <span className="no">{index + 1}</span>
          <span className="title">{elem}</span>
        </li>
      ))}
    </ul>
  );
}

// Editor Component
function Editor({ index, onNavigate }) {
  const recipes = storage.get();
  const detail = recipes[index] || { title: '', ingredient: [] };

  const [title, setTitle] = useState(detail.title);
  const [ingredients, setIngredients] = useState(detail.ingredient.join(','));

  const handleClose = useCallback(() => {
    onNavigate('detail', index);
  }, [index, onNavigate]);

  const handleUpdate = useCallback(
    (e) => {
      e.preventDefault();
      const recipeList = storage.get();
      recipeList.splice(index, 1, {
        title,
        ingredient: ingredients.split(','),
      });
      storage.set(recipeList);
      onNavigate('detail', index);
    },
    [index, title, ingredients, onNavigate]
  );

  return (
    <div>
      <h2>Update</h2>
      <form onSubmit={handleUpdate}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <label htmlFor="ing">Ingredient</label>
        <input
          type="text"
          id="ing"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />
        <button type="submit">Update</button>
      </form>
      <button type="button" onClick={handleClose}>
        Close
      </button>
    </div>
  );
}

// Show Detail Component
function ShowDetail({ index, onNavigate }) {
  const recipes = storage.get();
  const detail = recipes[index] || { title: '', ingredient: [] };

  const handleEdit = useCallback(() => {
    onNavigate('edit', index);
  }, [index, onNavigate]);

  const handleClose = useCallback(() => {
    onNavigate('home');
  }, [onNavigate]);

  const handleDelete = useCallback(() => {
    if (storage.isSupported()) {
      const recipeList = storage.get();
      recipeList.splice(index, 1);
      storage.set(recipeList);
    }
    onNavigate('home');
  }, [index, onNavigate]);

  return (
    <div>
      <h2>{detail.title}</h2>
      <h3>Ingredient</h3>
      <Ingredient ingList={detail.ingredient} />
      <button type="button" onClick={handleDelete}>
        Delete
      </button>
      <button type="button" onClick={handleEdit}>
        Edit
      </button>
      <button type="button" onClick={handleClose}>
        Close
      </button>
    </div>
  );
}

// Recipe List Component
function RecipeLister({ onNavigate }) {
  const lists = storage.isSupported() ? storage.get() : [];

  return (
    <ul>
      {lists.map((elem, index) => (
        <li
          onClick={() => onNavigate('detail', index)}
          key={index}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('detail', index)}
        >
          <span className="no">{index + 1}</span>
          <span className="title">{elem.title}</span>
        </li>
      ))}
    </ul>
  );
}

// Add Recipe Component
function AddRecipe({ onNavigate }) {
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');

  const handleClose = useCallback(() => {
    onNavigate('home');
  }, [onNavigate]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!storage.isSupported()) {
        alert('Your Browser Does Not Support localStorage');
        return;
      }

      const newRecipe = {
        title,
        ingredient: ingredients.split(','),
      };

      const existingRecipes = storage.get();
      existingRecipes.push(newRecipe);
      storage.set(existingRecipes);

      setTitle('');
      setIngredients('');
      onNavigate('home');
    },
    [title, ingredients, onNavigate]
  );

  return (
    <div>
      <h2>Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Name"
          required
        />
        <label htmlFor="ing">Ingredients</label>
        <input
          type="text"
          id="ing"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="Enter Ingredients, Separated By Commas"
          required
        />
        <button type="submit">Add Recipe</button>
      </form>
      <button type="button" onClick={handleClose}>
        Close
      </button>
    </div>
  );
}

// Main Recipe Box Component
function RecipeBox({ onNavigate }) {
  const handleAddRecipe = useCallback(() => {
    onNavigate('add');
  }, [onNavigate]);

  return (
    <div>
      <h1>
        <a href="./">Recipe Box</a>
      </h1>
      <RecipeLister onNavigate={onNavigate} />
      <button type="button" onClick={handleAddRecipe}>
        Add Recipe
      </button>
      <div id="forkme">
        <a
          href="https://github.com/AungMyoKyaw/Recipe-Box"
          target="_blank"
          rel="noopener noreferrer"
        >
          <em>Fork me</em>
        </a>
      </div>
    </div>
  );
}

// App Container - manages navigation state
function App() {
  const [view, setView] = useState({ type: 'home', index: null });

  const handleNavigate = useCallback((type, index = null) => {
    setView({ type, index });
  }, []);

  const renderView = () => {
    switch (view.type) {
      case 'add':
        return <AddRecipe onNavigate={handleNavigate} />;
      case 'detail':
        return <ShowDetail index={view.index} onNavigate={handleNavigate} />;
      case 'edit':
        return <Editor index={view.index} onNavigate={handleNavigate} />;
      default:
        return <RecipeBox onNavigate={handleNavigate} />;
    }
  };

  return renderView();
}

// Initialize React app
const container = document.getElementById('app');
const root = createRoot(container);
root.render(<App />);
