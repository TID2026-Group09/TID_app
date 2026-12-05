# ToDoRo

## Introduction

The app aims to support people with physical and/or mental challenges, as well as those who support them in their daily lives (e.g., family members and partners), in keeping track of, prioritizing, and coordinating tasks.

## Platform

The app is a mobile-first app, optimized for mobile devices while remaining accessible on larger screens.

## Branches & Versions

Due to the setup of the course for which this app is created for, the newest version of the code is found on the development branch, while the main branch in behind.

## Installation & Setup

### Installation

- Install all dependencies: `npm install`
- Create a .env.local file following the .env.example and fill in the PARSE ID and KEY with values from Back4App. They can be found in Back4App dashboard > App Settings > Security & Keys.

### Running the app locally

```
cd todo-26
npm run dev
```

## Deployment

The app is currently deployed on GitHub pages from the development branch: https://tid2026-group09.github.io/TID_app/.

This is configured through the base in vite.config.js, since the the app does not live in the root folder, and `"deploy": "npm run build && gh-pages -d dist"` in package-json. It is deployed using `npm run deploy` on the development branch.

## File Structure

The overall styling of the app is found in `App.css` together with `App.jsx` and `main.jsx` in todo-26. 

The rest of the relevant project files are found in subfolders in todo-26 > src. 

`components`: all reusable components, such as text forms, to do item components, the navigation bar, popups, etc.

`pages`: page components, i.e., whole app screens.

`services`: business logic with database access and importing parse. 

`theme`: styling, including overrides of Material UI components that have been used for this project. 

`utils`: additional helper functions for functionality such as sorting and formatting chips and dates. 

## About

The app is build as part of the _Technical Interaction Design (Autumn 2026)_ course at the IT University of Copenhagen.
