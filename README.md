# UMT Website Frontend -  Clone

This project is a responsive React-based clone of the University of Management and Technology (UMT) website, created as part of an Advance Web Technologies course assignment. It focuses on building a clean academic portal experience with React, React Router, Vite, and Tailwind CSS.

## Project Overview

The app presents a simplified university website with core sections for:

- Home page with a branded hero section and degree search UI
- Programs listing with dynamic program detail pages
- Faculty showcase
- Admission information with eligibility criteria, process steps, and important dates

The design uses a side navigation layout, strong university branding, and reusable data-driven content.

## Features

- Multi-page navigation powered by React Router
- Dynamic program detail route based on URL parameters
- Reusable data source for programs, faculty, and admission content
- Responsive layout built with Tailwind CSS utility classes
- Academic-style interface with UMT-inspired colors and branding

## Tech Stack

- React 19
- React Router DOM
- Vite
- Tailwind CSS
- PostCSS and Autoprefixer

## Available Pages

- Home: `/`
- Programs: `/programs`
- Program Details: `/program/:id`
- Faculty: `/faculty`
- Admission: `/admission`

## Getting Started

### Prerequisites

- Node.js installed on your machine
- npm package manager

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
	App.jsx
	main.jsx
	index.css
	components/
		Navbar.jsx
	pages/
		Home.jsx
		Programs.jsx
		ProgramDetail.jsx
		Faculty.jsx
		Admission.jsx
	utils/
		data.js
```

## Data Source

The main page content is stored in `src/utils/data.js`, which contains:

- Program listings and subject details
- Faculty profiles
- Admission criteria, process steps, and important dates

This keeps the UI components clean and makes the content easy to update.

## Notes

- This is a course project and a front-end clone, not an official UMT website.
- Some images and assets are loaded from the public folder.
- The project is set up for local development with Vite.

## License

This project is created for educational purposes.