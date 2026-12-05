import { useEffect, useMemo, useRef, useState } from 'react'
import { recipes } from './data/recipes.js'
import './App.css'

const categories = ['All recipes', 'Breakfast', 'Lunch', 'Dinner', 'Dessert']

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

function HeartIcon({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={filled ? 'is-filled' : ''}>
      <path d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
    </svg>
  )
}

function RecipeCard({ recipe, isSaved, onSave, onOpen }) {
  return (
    <article className="recipe-card">
      <button className="recipe-image-button" type="button" onClick={onOpen} aria-label={`View ${recipe.title} recipe`}>
        <img className="recipe-image" src={recipe.image} alt={recipe.imageAlt} loading="lazy" />
        <span className="image-category">{recipe.category}</span>
      </button>
      <button
        className={`save-button${isSaved ? ' saved' : ''}`}
        type="button"
        onClick={onSave}
        aria-label={isSaved ? `Remove ${recipe.title} from saved recipes` : `Save ${recipe.title}`}
        aria-pressed={isSaved}
      >
        <HeartIcon filled={isSaved} />
      </button>
      <div className="recipe-card-content">
        <div className="recipe-meta">
          <span className="rating"><span aria-hidden="true">★</span> {recipe.rating}</span>
          <span className="meta-dot" aria-hidden="true">·</span>
          <span>{recipe.reviews} reviews</span>
        </div>
        <h2>{recipe.title}</h2>
        <p className="recipe-description">{recipe.description}</p>
        <div className="card-footer">
          <span className="time-label"><span aria-hidden="true">◷</span> {recipe.time} min</span>
          <button className="text-button" type="button" onClick={onOpen}>Get recipe <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>
  )
}

function RecipeDialog({ recipe, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      className="recipe-dialog"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close()
      }}
      aria-labelledby="dialog-recipe-title"
    >
      <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close recipe">
        ×
      </button>
      <div className="dialog-image-wrap">
        <img src={recipe.image} alt={recipe.imageAlt} className="dialog-image" />
      </div>
      <div className="dialog-content">
        <span className="eyebrow">{recipe.category} <span aria-hidden="true">·</span> {recipe.time} minutes</span>
        <h2 id="dialog-recipe-title">{recipe.title}</h2>
        <p className="dialog-description">{recipe.description}</p>
        <div className="dialog-columns">
          <section aria-labelledby="ingredients-heading">
            <h3 id="ingredients-heading">What you’ll need</h3>
            <ul className="ingredient-list">
              {recipe.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
            </ul>
          </section>
          <section aria-labelledby="method-heading">
            <h3 id="method-heading">Let’s make it</h3>
            <ol className="method-list">
              {recipe.instructions.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
        </div>
      </div>
    </dialog>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All recipes')
  const [savedRecipes, setSavedRecipes] = useState([])
  const [showSavedOnly, setShowSavedOnly] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return recipes.filter((recipe) => {
      const matchesCategory = category === 'All recipes' || recipe.category === category
      const matchesSaved = !showSavedOnly || savedRecipes.includes(recipe.id)
      const searchableText = [recipe.title, recipe.description, recipe.category, ...recipe.ingredients].join(' ').toLowerCase()
      return matchesCategory && matchesSaved && searchableText.includes(normalizedQuery)
    })
  }, [category, query, savedRecipes, showSavedOnly])

  function toggleSaved(recipeId) {
    setSavedRecipes((current) => current.includes(recipeId)
      ? current.filter((id) => id !== recipeId)
      : [...current, recipeId])
  }

  function selectCategory(nextCategory) {
    setCategory(nextCategory)
    setShowSavedOnly(false)
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Savor home">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span>savor<span className="brand-period">.</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className={!showSavedOnly ? 'nav-link active' : 'nav-link'} href="#recipes" onClick={() => setShowSavedOnly(false)}>Discover</a>
          <button className={showSavedOnly ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setShowSavedOnly(true)}>
            Saved{savedRecipes.length > 0 && <span className="saved-count">{savedRecipes.length}</span>}
          </button>
        </nav>
        <a className="header-note" href="#recipes"><span aria-hidden="true">✳</span> Good food, made simple</a>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> A little inspiration for your table</span>
          <h1 id="hero-title">Find your next<br /><span>favorite meal.</span></h1>
          <p>Fresh ideas, familiar ingredients, and recipes worth slowing down for.</p>
          <a className="hero-link" href="#recipes">Explore recipes <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=85"
            alt="A colorful table of fresh ingredients and a nourishing meal"
          />
          <div className="hero-photo-caption"><span className="caption-sparkle">✳</span><span>Made for the<br />everyday table</span></div>
          <span className="hero-photo-index">01 — 08</span>
        </div>
        <span className="hero-side-note">SIMPLE • SEASONAL • DELICIOUS</span>
      </section>

      <section className="recipes-section" id="recipes" aria-labelledby="recipes-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> THE RECIPE BOX</span>
            <h2 id="recipes-title">{showSavedOnly ? 'Your saved recipes' : 'Something delicious'}</h2>
            <p className="section-subtitle">{showSavedOnly ? 'All your bookmarked bites, in one place.' : 'A few favorites to make any day feel special.'}</p>
          </div>
          <label className="search-field">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search recipes or ingredients"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search recipes or ingredients"
            />
            <kbd>⌕</kbd>
          </label>
        </div>

        <div className="recipe-controls">
          <div className="category-list" role="group" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                className={`category-button${category === item ? ' selected' : ''}`}
                key={item}
                type="button"
                onClick={() => selectCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="result-count">{filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}</span>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="recipe-grid">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isSaved={savedRecipes.includes(recipe.id)}
                onSave={() => toggleSaved(recipe.id)}
                onOpen={() => setSelectedRecipe(recipe)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state-icon" aria-hidden="true">✳</span>
            <h3>{showSavedOnly && savedRecipes.length === 0 ? 'Your recipe box is waiting' : 'Nothing on the menu just yet'}</h3>
            <p>{showSavedOnly && savedRecipes.length === 0 ? 'Tap the heart on a recipe to keep it close.' : 'Try another search or choose a different category.'}</p>
            {showSavedOnly && savedRecipes.length === 0 && (
              <button type="button" className="text-button" onClick={() => setShowSavedOnly(false)}>Browse all recipes <span aria-hidden="true">↗</span></button>
            )}
          </div>
        )}
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" aria-label="Savor home"><span className="brand-mark" aria-hidden="true">s</span><span>savor<span className="brand-period">.</span></span></a>
        <p>A good meal is always worth sharing.</p>
        <span>Made with care <span aria-hidden="true">♥</span></span>
      </footer>

      {selectedRecipe && <RecipeDialog recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />}
    </main>
  )
}

export default App
