# Epiphany OS Prototype

This repository contains a minimal **Next.js** and **TypeScript** project set up as a skeleton for the Epiphany OS prototype.  It provides a clear folder hierarchy without implementing specific features or business logic.  You can install dependencies with `npm install` and start the development server with `npm run dev`.

## Structure

The prototype uses Next.js' **app router** and TypeScript.  Key directories include:

- `app/`: Application routes and layouts.  Each folder here corresponds to a route in the application.
- `components/`: Reusable React components.
- `lib/`: Shared utilities such as Supabase configuration.
- `types/`: Common TypeScript type definitions used across the project.
- `styles/`: Global CSS files.
- `public/`: Static assets served from the root of the application.

The scaffold reflects pages described in the design notes—home, persona details, chat interfaces, feedback forms, profile management, and email change flows—without any implementation.  You can build upon this structure to create the full functionality of the prototype.