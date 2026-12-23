# Notes CRUD

A small notes app: add, edit and delete notes, with a validated form and Redux Toolkit holding the state.

**Live demo:** https://note-app-ashen-zeta.vercel.app

## Features

- Add a note through a form validated with Zod
- Notes render as cards with edit and delete actions
- Editing reuses the same form with the note pre-filled
- Loading states simulated with timers

## Tech

React, TypeScript, Vite, Redux Toolkit, react-hook-form, Zod, Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## What I practised here

- A typed Redux slice with async-style actions
- One Zod schema shared by the form and the store
- Keeping form state local and list state in the store
