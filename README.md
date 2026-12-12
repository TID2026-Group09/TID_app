# ToDoRo

## Introduction

ToDoRo aims to support people with physical and/or mental challenges, as well as those who support them in their daily lives (e.g., family members and partners), by helping them keep track of, prioritize, and coordinate tasks. The name is inspired by the Danish word “ro” (calm) as well as the word “hero”, because the app provides a calm space in an everyday life that can sometimes seem chaotic and unpredictable and may require coordination with loved ones who sometimes provide significant support. 

## Platform

The app is mobile-first; it is optimized for mobile devices while remaining accessible on larger screens.

## Branches & Versions

Due to the setup of the course for which this app is created, the newest version of the code is found on the development branch, while the main branch is behind.

## Installation & Setup

### Installation

- Install all dependencies: `npm install`
- Create a `.env.local` file following the `.env.example` and fill in `VITE_PARSE_APP_ID` and `VITE_PARSE_JS_KEY` with values from Back4App. They can be found in Back4App Dashboard > App Settings > Security & Keys.

### Running the app locally

```bash
npm run dev
```

## Deployment

The app is currently deployed on GitHub Pages from the development branch: https://tid2026-group09.github.io/TID_app/.

This is configured through the `base` in `vite.config.js`, since the app does not live in the root folder, and `"deploy": "npm run build && gh-pages -d dist"` in `package.json`. It is deployed using `npm run deploy` on the development branch.

## File Structure

The overall styling of the app is found in `App.css` together with `App.jsx` and `main.jsx` in `src`. 

The rest of the relevant project files are found in subfolders in `src`. 

`components`: All reusable components, such as text forms, to-do item components, the navigation bar, popups, etc.

`pages`: Page components, i.e., whole app screens.

`services`: Business logic with database access and importing parse. 

`theme`: Styling, including overrides of Material UI components that have been used for this project. 

`utils`: Additional helper functions for functionality such as sorting and formatting chips and dates. 

## About

The app is built as part of the _Technical Interaction Design (Autumn 2026)_ course at the IT University of Copenhagen.
