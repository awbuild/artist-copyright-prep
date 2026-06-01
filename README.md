# Artist Copyright Prep App

A guided tool that walks artists through organizing their artwork information so they are ready to file a copyright registration with their country's Copyright Office.

This app is an organizational tool, not a legal service. If you choose to use this as a guided template or save information here, the only things stored are project names, titles, dates and descriptions.

## Tech Stack

- React, Express, Node.js, PostgreSQL, Supabase and Render

## Installation

- git clone https://github.com/awbuild/final-project-artist-copyright-prep-task-manager.git

- cd final-project-artist-copyright-prep-task-manager

- cd client && npm install

- cd ../server && npm install

- Copy server/.env.example to server/.env and fill in your values

- Create client/.env with VITE_API_URL=http://localhost:3001

## Environment Variables

- DATABASE_URL. Supabase connection string
- JWT_SECRET. secret key for JWT tokens
- VITE_API_URL. backend API URL

## Features

- Register and login
- Create, edit and delete copyright filing projects
- Add, edit and delete artwork details
- Step by step checklist
- Links to Canada, US and Mexico copyright offices
- Profile management
- No file uploads. organizes artwork information only

## Screenshots

![Landing Page](screenshots/Landing_acptm.png)
![Register](screenshots/Register_acptm.png)
![Login](screenshots/Login_acptm.png)
![Profile](screenshots/Profile_acptm.png)
![Dashboard](screenshots/Dashboard_acptm.png)
![Projects](screenshots/Projects_acptm.png)
![Filing Checklist Complete](screenshots/Filing%20Checklist%20Completed_acptm.png)

## Live Demo

- Frontend. https://final-project-artist-copyright-prep-task-9rri.onrender.com
- Backend API. https://final-project-artist-copyright-prep-task.onrender.com

## Known Issues

- No password reset
- First request may be slow as the free tier Render server wakes up from sleep.

## Demo Video

https://github.com/user-attachments/assets/25d2093d-ecca-4af4-8441-505e52cbfb3b

## Future Enhancements

- Password reset functionality
- Aikido security scanning
- Save checklist progress to database
- Email verification on registration
