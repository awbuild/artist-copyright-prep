# Artist Copyright Prep Task Manager App

A guided tool that walks artists through organizing their artwork information so they are ready to file a copyright registration with their country's Copyright Office. 

This app is an organizational tool, not a legal service. If you choose to use this as a guided template or save information here, the only things stored are project names, titles, dates and descriptions.

## Live Demo

- Frontend. https://final-project-artist-copyright-prep-task-9rri.onrender.com
- Backend API. https://final-project-artist-copyright-prep-task.onrender.com

## Tech Stack

- React, Express, Node.js, PostgreSQL, Supabase, Render

## Features

- Register and login
- Create, edit, and delete copyright filing projects
- Add, edit, and delete artwork details
- Step by step filing checklist
- Links to Canada, US, and Mexico copyright offices
- Profile management

## Screenshots

![Landing Page](screenshots/1780004846863_Landing_acptm.png)
![Register](screenshots/1780004846864_Register_acptm.png)
![Login](screenshots/1780004846863_Login_acptm.png)
![Profile](screenshots/1780004846864_Profile_acptm.png)
![Dashboard](screenshots/1780004846862_Dashboard_acptm.png)
![Projects](screenshots/1780004846864_Projects_acptm.png)
![Filing Checklist Complete](screenshots/1780004846863_Filing_Checklist_Completed_acptm.png)

## Installation

```bash
git clone https://github.com/awbuild/final-project-artist-copyright-prep-task-manager.git
cd final-project-artist-copyright-prep-task-manager
cd client && npm install
cd ../server && npm install
```

Copy server/.env.example to server/.env and fill in your values. Create client/.env with VITE_API_URL=http://localhost:3001.

## Environment Variables

- DATABASE_URL. Supabase connection string
- JWT_SECRET. secret key for JWT tokens
- VITE_API_URL. backend API URL

## Known Issues

- No password reset functionality.
