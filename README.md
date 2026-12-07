# 🚀 Team Availability Tracker

A responsive and database-driven web application that helps teams monitor and manage member availability in real time. Team members can update their availability status using interactive toggles, while the dashboard automatically displays the current availability statistics.

## 🌐 Live Demo

**Live Website:** https://team-availability-tracker-1d92.onrender.com

**GitHub Repository:** https://github.com/GowthamR-2007/Team-Availability-Tracker

---

## 📌 Project Overview

The Team Availability Tracker is designed to simplify team coordination by providing a centralized dashboard to monitor the availability of team members.

The application allows users to view team member details, update availability status, and track the number of available and unavailable members. All availability changes are stored in MongoDB, ensuring that the saved status remains consistent even after refreshing the page.

## ✨ Key Features

- **Real-Time Availability Management** – Update member availability using interactive toggle switches.
- **Dynamic Dashboard** – Displays total members, available members, and unavailable members.
- **Database Integration** – Stores member information and availability status in MongoDB Atlas.
- **Persistent Data** – Retains saved availability states after page refresh.
- **Interactive UI** – Green cards indicate available members, while grey cards indicate unavailable members.
- **Responsive Design** – Optimized for desktop, tablet, and mobile screens.
- **API Integration** – RESTful API endpoints for retrieving and updating member information.
- **Error Handling** – Reverts unsuccessful availability updates and displays an error message.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| Git & GitHub | Version control |
| Render | Application deployment |

## 🎨 UI Design

The application features a modern and elegant visual design using:

- Soft Blush
- Crimson Silk
- Ruby Red
- Deep Bordeaux

The interface uses bold typography, elegant cards, smooth layouts, and clear availability indicators to provide a professional user experience.

## 📂 Project Structure

```text
Team-Availability-Tracker/
│
├── backend/
│   ├── models/
│   │   └── Member.js
│   ├── .env
│   └── server.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/GowthamR-2007/Team-Availability-Tracker.git
```

### 2. Navigate to the Project Folder

```bash
cd Team-Availability-Tracker
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the MongoDB connection string with your own MongoDB Atlas connection string.

### 5. Run the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:5000
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/members` | Retrieve all team members |
| PATCH | `/members/:id` | Update a member's availability |

## 📊 Dashboard Information

The dashboard provides three important statistics:

- **Total Members:** Displays the total number of registered team members.
- **Available Now:** Displays the number of members currently available.
- **Unavailable:** Displays the number of members currently unavailable.

All statistics are dynamically calculated based on the saved database values.

## 📱 Responsive Design

The application is designed to provide a consistent experience across different screen sizes.

Add your project screenshots here:

### Desktop View
_Add desktop screenshot here._

### Mobile View
_Add mobile screenshot here._

## 🚀 Deployment

The application is deployed using **Render**, with MongoDB Atlas providing cloud database storage.

- Frontend and backend are served through the Node.js application.
- MongoDB Atlas stores team member details and availability states.
- Render hosts the application and provides the public live URL.

## 🔒 Security

- Environment variables are used to protect database credentials.
- `.env` files are excluded from GitHub using `.gitignore`.
- Database connection credentials should never be shared publicly.

## 🎯 Project Objective

The main objective of this project is to develop a simple, efficient, and responsive team availability management system that improves team coordination and provides instant visibility into member availability.

## 👨‍💻 Developer

**Developed by GowthamR-2007**

GitHub: https://github.com/GowthamR-2007

---

⭐ If you find this project useful, consider giving the repository a star!

**Thank you for visiting the Team Availability Tracker project!**
