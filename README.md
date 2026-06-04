# Artist Copyright Prep

A guided tool that walks artists through organizing their artwork information so they are ready to file a copyright registration with their country's Copyright Office.

This app is an organizational tool, not a legal service. If you choose to use this as a guided template or save information here, the only things stored are project names, titles, dates and descriptions.

## Tech Stack

- React, Express, Node.js, PostgreSQL, Supabase and Render

## Features

- Register and login
- Create, edit and delete copyright filing projects
- Add, edit and delete artwork details
- Step by step filing checklist
- Links to Canada, US and Mexico copyright offices
- Profile management
- No file uploads. organizes artwork information only

## Demo Video

https://github.com/user-attachments/assets/25d2093d-ecca-4af4-8441-505e52cbfb3b

## Live Demo

1. Backend API. https://final-project-artist-copyright-prep-task.onrender.com
2. Frontend. https://final-project-artist-copyright-prep-task-9rri.onrender.com

Note. Register/login requests may be slow to startup as the free tier server wakes up from sleep.

## Screenshots

![Landing Page](screenshots/Landing_acptm.png)
![Register](screenshots/Register_acptm.png)
![Login](screenshots/Login_acptm.png)
![Profile](screenshots/Profile_acptm.png)
![Dashboard](screenshots/Dashboard_acptm.png)
![Projects](screenshots/Projects_acptm.png)
![Filing Checklist Complete](screenshots/Filing%20Checklist%20Completed_acptm.png)

## Environment Variables

- DATABASE_URL. Supabase connection string
- JWT_SECRET. secret key for JWT tokens
- VITE_API_URL. backend API URL

## Installation

1. Clone the repository. git clone https://github.com/awbuild/artist-copyright-prep.git
2. Navigate to the project. cd artist-copyright-prep
3. Install client dependencies. cd client && npm install
4. Install server dependencies. cd ../server && npm install
5. Copy server/.env.example to server/.env and fill in your values
6. Create client/.env and add. VITE_API_URL=http://localhost:3001

## Known Issues

- No password reset functionality
- Register/login requests may be slow to startup as the free tier server wakes up from sleep

## Future Enhancements

- Password reset functionality
- Security scanning
- Save checklist progress to database
- Email verification on registration
