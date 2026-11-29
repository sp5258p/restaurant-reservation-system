# The Bistro — Restaurant Reservation & Table Management System

A beginner-friendly React application for managing restaurant reservations and table availability. This project is based on the requirements in **Project 9.docx**.

## Features

- Dashboard with reservation, guest and table summaries.
- Create reservations with customer name, phone, optional email, date, time, party size and table.
- Form validation for required fields, phone number, email and table capacity.
- Reservation list with guest search and date filtering.
- Delete reservations; the assigned table becomes available again.
- Table layout showing available and reserved tables.
- Reports with totals and table occupancy.
- React Router navigation between pages.
- Context API and `useReducer` for shared application state.
- `useEffect` and browser Local Storage to preserve data after refresh.
- Responsive layout for desktop, tablet and mobile screens.

## Technology

- React 18
- JavaScript (ES6+)
- React Router DOM 6
- CSS
- Browser Local Storage
- Create React App

## Requirements

Install the following before running the project:

1. **Node.js LTS** — https://nodejs.org/
2. **Visual Studio Code** — https://code.visualstudio.com/
3. **Git** — https://git-scm.com/downloads
4. A GitHub account — https://github.com/

After installing Node.js, open Command Prompt or the VS Code terminal and check:

```bash
node -v
npm -v
git --version
```

## Run the project on your computer

1. Extract the downloaded ZIP file.
2. Open the extracted `restaurant-reservation-system` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Install dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm start
```

6. Open the address shown in the terminal. Usually it is:

```text
http://localhost:3000
```

To stop the server, click the terminal and press `Ctrl + C`.

## Project structure

```text
restaurant-reservation-system/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Layout.js
│   │   ├── Sidebar.js
│   │   ├── StatCard.js
│   │   └── StatusBadge.js
│   ├── context/
│   │   └── RestaurantContext.js
│   ├── data/
│   │   └── initialData.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── NewReservation.js
│   │   ├── Reports.js
│   │   ├── Reservations.js
│   │   └── Tables.js
│   ├── styles/
│   │   └── index.css
│   ├── App.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## How to use the application

1. Open **New reservation**.
2. Enter the guest's name and phone number. Email is optional.
3. Select a future date, time, party size and an available table.
4. Click **Confirm reservation**.
5. Open **Reservations** to search by guest name/phone or filter by date.
6. Use **Delete** to remove a booking. Its table becomes available again.
7. Open **Table layout** to see table availability.
8. Open **Reports** to view totals. The reset button clears all reservation data stored by this app in the current browser.

### Important table rule

Each table can hold one active reservation at a time in this demonstration. The selected table's capacity must be equal to or greater than the party size.

## Upload this project to GitHub (beginner steps)

### Step 1 — Create a GitHub repository

1. Sign in at https://github.com/.
2. Click the **+** icon in the top-right corner.
3. Select **New repository**.
4. Repository name: `restaurant-reservation-system`
5. Add a description, for example: `A React-based restaurant reservation and table management system.`
6. Select **Public** if you want everyone to view your project.
7. Do **not** select “Add a README file” because this project already contains one.
8. Click **Create repository**.

Keep the new repository page open. GitHub will show a repository URL similar to `https://github.com/YOUR-USERNAME/restaurant-reservation-system.git`. Use your actual URL.

### Step 2 — Open your project folder in VS Code

1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Choose the extracted `restaurant-reservation-system` folder.
5. Confirm that you can see `package.json`, `README.md`, `public` and `src` in the Explorer panel.

### Step 3 — Install and test the project

Open **Terminal → New Terminal** in VS Code and run:

```bash
npm install
npm start
```

Check the website in your browser. Once you have confirmed it works, stop the server with `Ctrl + C`.

### Step 4 — Configure Git

In the VS Code terminal, run these commands one at a time:

```bash
git init
git add .
git commit -m "Initial commit: restaurant reservation system"
```

If Git asks you to configure your identity, use the name and email associated with your Git commits:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Then run the `git add` and `git commit` commands again if the first commit did not complete.

### Step 5 — Connect your local project to GitHub

Copy your actual repository URL from GitHub and run:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/restaurant-reservation-system.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not type the example URL unchanged.

If GitHub asks you to authenticate, complete the browser sign-in or the authentication method shown by Git.

### Step 6 — Verify your upload

1. Return to your GitHub repository page.
2. Refresh the page.
3. Check that `src`, `public`, `package.json`, `.gitignore` and `README.md` are visible.
4. Open `README.md` and confirm that the project information is displayed.

Your project is now uploaded to a public GitHub repository.

## How to upload future changes

Whenever you modify your project, open the terminal in the project folder and run:

```bash
git add .
git commit -m "Describe the changes you made"
git push
```

For example:

```bash
git add .
git commit -m "Improve reservation form validation"
git push
```

## Build for production

To create an optimized production build:

```bash
npm run build
```

The generated production files will be placed in the `build/` folder. The `build/` folder is excluded from Git by `.gitignore`; this is intentional because GitHub should contain your source code, not generated dependencies or build output.

## Deploy (optional)

You can deploy the project using Netlify, Vercel or another static hosting provider. Build the project with `npm run build` first. For a single-page React application, configure the hosting provider to redirect application routes to `index.html`.

## Data and limitations

- This is a frontend demonstration project.
- Reservation data is stored in the browser's Local Storage, not in a central database.
- Data is specific to the browser and device where it was entered.
- Clearing browser site data can remove saved reservations.
- There is no login system, online payment, server API or multi-device synchronization.
- The sample table layout is a visual management view, not a drag-and-drop architectural floor plan.

## License

This project is provided for educational and portfolio purposes. You may adapt it for your coursework and personal portfolio.
