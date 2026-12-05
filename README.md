# Savor - Recipe Discovery App

Savor is a responsive recipe browser built with React and Vite. Browse sample recipes, search by recipe name or ingredient, filter by meal category, save favorites, and open a recipe to view its ingredients and instructions.

## Features

- Search recipes by title, description, category, or ingredient.
- Filter recipes by breakfast, lunch, dinner, or dessert.
- View recipe details, ingredients, and step-by-step instructions.
- Save favorite recipes for quick access.
- Responsive layout for desktop, tablet, and mobile.

## Getting Started

From the project directory, install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available Commands

```sh
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

## Project Structure

- `src/App.jsx` - Main page, recipe cards, filters, saved recipes, and detail dialog.
- `src/data/recipes.js` - Sample recipe data, ingredients, and instructions.
- `src/App.css` and `src/index.css` - Component and global styles.

Recipe data is stored locally in the project. Recipe photographs are loaded from Unsplash and require an internet connection.
