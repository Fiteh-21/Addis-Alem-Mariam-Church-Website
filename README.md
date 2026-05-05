# Addis Alem Mariam Church Website

A polished, responsive React web application built with Vite for the Addis Alem Mariam Church portfolio site. The project presents church heritage, services, gallery, giving information, and contact details with a clean and maintainable component structure.

## Key Features

- Modern React UI powered by Vite for fast development and build performance
- Component-based architecture with per-component folders and styles
- Responsive sections for home, heritage, services, gallery, giving, and contact
- Google Fonts integration for refined typography
- FontAwesome icons for contact details and navigation elements
- ESLint configured for consistent code quality

## Project Structure

- `src/App.jsx` — application entry point that renders all sections
- `src/components/` — UI sections grouped into component folders such as:
  - `Navbar`
  - `Hero`
  - `About`
  - `Museum`
  - `ServiceInfo`
  - `Gallery`
  - `Giving`
  - `Footer`
- Each component folder contains both component logic and style files: `*.jsx` + `*.css`
- `src/index.css` — global styles and base layout
- `index.html` — page metadata, font imports, and FontAwesome stylesheet

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES Modules)
- CSS modules per component
- ESLint for linting

## Available Scripts

From the project root, run:

- `npm install` — install dependencies
- `npm run dev` — start the local development server
- `npm run build` — create a production-ready build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint checks

## Getting Started

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal.

## Deployment

Build the application for production:

```bash
npm run build
```

Then preview the production output locally:

```bash
npm run preview
```

The production-ready files will be generated in the `dist/` folder.

## Customization

- Update the component content in `src/components/*/*.jsx`
- Adjust styles in each component's `*.css` file
- Modify page title, description, fonts, or third-party styles in `index.html`

## Notes

This project is designed as a private React/Vite application for a church portfolio website, with a structure that supports easy future expansion and styling updates.
