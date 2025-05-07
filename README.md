# Pay Point

Pay Point is a modern payment gateway application built with React and Vite. It provides users with a seamless experience for managing bills, transactions, and profiles. The application is styled using Tailwind CSS and includes features like authentication, responsive design, and data visualization.

## Live Demo

[Pay Point Live](https://pay-point-101.web.app)

---

## Project Structure

The project is organized into the following structure:

```
pay-point/
├── public/
│   ├── billdata.json # Sample bill data for the application
│   ├── CNAME # Custom domain configuration
│   ├── vite.svg # Vite logo
├── src/
│   ├── assets/ # Static assets like images
│   │   ├── bank.png
│   │   ├── bkash.png
│   │   ├── cool-bg.png
│   │   ├── electricity.jpeg
│   │   ├── fast-transiction.jpeg
│   │   ├── gas.jpeg
│   │   ├── global.jpeg
│   │   ├── login-bg.jpeg
│   │   ├── logo.png
│   │   ├── marchent.png
│   │   ├── master.png
│   │   ├── nagad.png
│   │   └── ...
│   ├── Components/ # Reusable components
│   │   ├── BillDetailsPage/
│   │   ├── Dashboard/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── Loader/
│   │   ├── NavBar/
│   │   ├── NoBill/
│   │   ├── PaymentGateWay/
│   │   ├── Profile/
│   │   ├── Slider/
│   │   ├── Sologan/
│   │   ├── StayConnect/
│   │   └── Update/
│   ├── Context/ # Context API for state management
│   │   ├── PayContext.jsx
│   │   └── PayContextProvider.jsx
│   ├── Layout/ # Layout components
│   │   ├── Login.jsx
│   │   ├── MainLayOut.jsx
│   │   └── Register.jsx
│   ├── Pages/ # Page components
│   │   ├── BillPage/
│   │   ├── Home/
│   │   └── Transiction/
│   ├── Router/ # Routing configuration
│   │   ├── PrivateRouter.jsx
│   │   └── Router.jsx
│   ├── index.css # Global styles
│   ├── main.jsx # Application entry point
├── .firebaserc # Firebase project configuration
├── .gitignore # Git ignore file
├── firebase.json # Firebase hosting configuration
├── index.html # HTML entry point
├── package.json # Project dependencies and scripts
├── README.md # Project documentation
└── vite.config.js # Vite configuration
```

---

## Features

- **Authentication**: User login and registration with Firebase.
- **Profile Management**: Update user profile information, including name and photo.
- **Bill Management**: View and pay bills with a responsive UI.
- **Transaction History**: Track past transactions with detailed information.
- **Data Visualization**: Display spending trends using charts.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS.
- **Toast Notifications**: Real-time feedback using `react-toastify`.

---

## Technologies Used

- **Frontend**: React, Tailwind CSS, DaisyUI
- **State Management**: Context API
- **Routing**: React Router
- **Backend**: Firebase Authentication and Hosting
- **Charts**: Chart.js with `react-chartjs-2`
- **Animations**: AOS (Animate on Scroll)

---

