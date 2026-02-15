# Recipe Box

A simple recipe management application built with React. Store, view, edit, and delete your favorite recipes locally in your browser.

**Live Demo:** https://aungmyokyaw.github.io/Recipe-Box/

## Features

- Add new recipes with title and ingredients
- View recipe details
- Edit existing recipes
- Delete recipes
- Data persists in browser localStorage
- Responsive design for mobile and desktop
- Keyboard accessible

## Built With

- [React 18](https://reactjs.org/) - UI library
- [Sass](https://sass-lang.com/) - CSS preprocessor
- [Webpack 5](https://webpack.js.org/) - Module bundler
- [Babel](https://babeljs.io/) - JavaScript compiler

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AungMyoKyaw/Recipe-Box.git
   cd Recipe-Box
   ```

2. Install dependencies:
   ```bash
   npm install
   # or with bun
   bun install
   ```

3. Start the development server:
   ```bash
   npm run start
   ```

4. Open http://localhost:3000 in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `build` directory.

## Usage

- Click **Add Recipe** to create a new recipe
- Enter the recipe name and ingredients (comma-separated)
- Click on a recipe to view details
- Use **Edit** to modify or **Delete** to remove a recipe

## Project Structure

```
Recipe-Box/
  app/
    js/
      index.jsx       # Main React application
    style/
      style.scss      # Main styles
      _juice.scss     # SCSS mixin library
  build/
    index.html        # HTML template
    build.js          # Bundled JavaScript (generated)
  .babelrc            # Babel configuration
  .gitignore          # Git ignore rules
  package.json        # Project dependencies
  webpack.config.js   # Webpack configuration
  readme.md           # This file
```

## Browser Support

Requires a browser with localStorage support. Works on all modern browsers.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Author

**Aung Myo Kyaw**

- GitHub: [@AungMyoKyaw](https://github.com/AungMyoKyaw)

## License

This project is open source and available under the [ISC License](LICENSE).
