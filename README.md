# Digital Services Company

A modern **full-stack company portfolio and service platform** built with **React.js**, **Redux Toolkit (RTK Query)**, and a **Laravel REST API** (`back_dream`).

The website presents our company, services, monthly subscription plans, portfolio projects, team, client reviews, authentication, and contact information.

## 🎯 Project Goal

The goal of this project is to create a modern, scalable, and professional web platform for a digital services company.

The website allows visitors and clients to:

* Discover our company and team
* Learn about our digital services and animations
* View monthly subscription prices and plan details
* Explore our completed portfolio projects
* Read client reviews and chat with support
* Register, log in, manage their profile, and save favorite services
* Order subscription plans and complete payments
* Contact our company

The project focuses on practicing:

* React.js & Vite
* JavaScript / JSX
* React Router DOM (Public & Protected Routes)
* Redux Toolkit & RTK Query
* PHP & Laravel REST API
* Clean Backend Architecture (Repositories, Service Layer, Form Requests, Policies)
* Relational Database Design (Migrations, Factories, Seeders)
* Reusable components
* Responsive & modern UI design

## 🛠️ Technologies

### Frontend

* React.js
* JavaScript / JSX
* Vite
* React Router DOM
* Redux Toolkit & RTK Query
* CSS / Tailwind CSS

### Backend (`back_dream`)

* PHP & Laravel
* Laravel Sanctum / Auth
* MySQL / Relational Database
* Eloquent ORM (Migrations, Factories, Seeders)
* RESTful API (Form Requests, Policies, Repositories, Service Layer)

## ✨ Features

* Modern and responsive design
* Home, Services, Projects, Pricing, Reviews, About Us, and Contact pages
* User authentication (`Login` & `Register`) with `PublicRoute` and `ProtectedRoute`
* Client profile management and favorite services (`ServiceLike`)
* Interactive subscription plan modal (`PlanDetailModal`) and order/payment flow
* Live/support chat page (`Chat.jsx`)
* Client reviews and ratings system
* Services, projects, pricing, and reviews loaded from the Laravel REST API
* Redux Toolkit & RTK Query state management and caching
* Mobile-friendly navigation and reusable React components
* Contact form
* Privacy Policy, Terms of Use, Refund Policy, and Shipping Policy

## 📄 Pages

### 🏠 Home

* Hero section
* About section
* Services section
* Animation services section
* Portfolio showcase section
* Pricing preview section
* Contact section

### 💼 Services & Projects

* Display company services (`Services.jsx`)
* Service descriptions and interactive cards (`ServiceCard.jsx`)
* Favorite services for authenticated clients (`FavoriteServices.jsx`)
* Completed portfolio projects (`Projects.jsx`)

### 💳 Pricing & Orders

* Monthly subscription plans (`Pricing.jsx`)
* Detailed plan modal (`PlanDetailModal.jsx`)
* Plan ordering (`Order`) and payment handling (`PaymentController`)

### 👥 About Us & Reviews

* Company introduction, mission, and vision (`AboutUs.jsx`)
* Our Team (`TeamCard.jsx`)
* Client testimonials and ratings (`Reviews.jsx`)

### 🔐 Auth, Client & Chat

* Login & Register (`Login.jsx`, `Register.jsx`)
* Client Profile (`Profile.jsx`) & Favorites (`FavoriteServices.jsx`)
* Interactive Chat (`Chat.jsx`)

### 📞 Contact & Legal

* Contact form (`Contact.jsx`)
* Privacy Policy (`PrivacyPolicy.jsx`)
* Terms of Use (`TermsOfUse.jsx`)
* Refund Policy (`RefundPolicy.jsx`)
* Shipping Policy (`ShippingPolicy.jsx`)

## 🗄️ Database & Backend (`back_dream`)

The project uses a relational database managed by **Laravel** migrations, factories, and seeders, exposing a RESTful API (`routes/api.php` and `routes/auth.php`) backed by Models (`User`, `Service`, `ServiceLike`, `Pricing`, `Project`, `Review`, `Order`), Controllers, Form Requests, Policies, Repositories, and `ServiceManager`.

## 📁 Project Structure

### Frontend (`frontend/`)

```text
src/
│
├── assets/
│   ├── images/
│   ├── react.svg
│   └── vite.svg
│
├── components/
│   ├── client/
│   │   ├── FavoriteServices.jsx
│   │   └── Profile.jsx
│   ├── layout/
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── PlanDetailModal.jsx
│   ├── ServiceCard.jsx
│   └── TeamCard.jsx
│
├── layouts/
│   ├── MainPages.jsx
│   ├── ProtectedRoute.jsx
│   └── PublicRoute.jsx
│
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── AboutUs.jsx
│   ├── Chat.jsx
│   ├── Contact.jsx
│   ├── Home.jsx
│   ├── Pricing.jsx
│   ├── PrivacyPolicy.jsx
│   ├── Projects.jsx
│   ├── RefundPolicy.jsx
│   ├── Reviews.jsx
│   ├── Services.jsx
│   ├── ShippingPolicy.jsx
│   └── TermsOfUse.jsx
│
├── redux/
│   ├── services/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── projectApi.js
│   │   ├── reviewsApi.js
│   │   └── servicesApi.js
│   └── store.js
│
├── sections/
│   ├── AboutSection.jsx
│   ├── AnimationSevices.jsx
│   ├── ContactSection.jsx
│   ├── Hero.jsx
│   ├── PortfolioSection.jsx
│   ├── PricingSection.jsx
│   └── ServicesSection.jsx
│
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

### Backend (`back_dream/`)

```text
back_dream/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Auth/
│   │   │   ├── PaymentController.php
│   │   │   ├── PricingController.php
│   │   │   ├── ProfileController.php
│   │   │   ├── ProjectController.php
│   │   │   ├── ReviewController.php
│   │   │   └── ServiceController.php
│   │   ├── Middleware/
│   │   └── Requests/
│   │       ├── Auth/
│   │       ├── StorePricingRequest.php
│   │       ├── StoreProjectRequest.php
│   │       ├── StoreReviewRequest.php
│   │       ├── StoreServiceRequest.php
│   │       ├── UpdatePricingRequest.php
│   │       ├── UpdateProjectRequest.php
│   │       ├── UpdateReviewRequest.php
│   │       └── UpdateServiceRequest.php
│   ├── Models/
│   │   ├── Order.php
│   │   ├── Pricing.php
│   │   ├── Project.php
│   │   ├── Review.php
│   │   ├── Service.php
│   │   ├── ServiceLike.php
│   │   └── User.php
│   ├── Policies/
│   ├── Repositories/
│   └── Services/
│       └── ServiceManager.php
│
├── database/
│   ├── factories/
│   ├── migrations/
│   └── seeders/
│
└── routes/
    ├── api.php
    ├── auth.php
    └── web.php
```

## 🚀 Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Go to the project folder:

```bash
cd <your-project-folder>
```

### Backend Setup (`back_dream`)

```bash
cd back_dream
composer install
cp .env.example .env
php artisan key:generate
```

Configure your database credentials inside `.env`, then run migrations and seeders:

```bash
php artisan migrate --seed
php artisan serve
```

### Frontend Setup

Open a new terminal in the frontend directory:

```bash
npm install
npm run dev
```

## 🧠 Purpose

This project is a full-stack company portfolio and client service platform created to present our digital services and online presence.

The main objective is to build a modern, scalable, and responsive web application where potential and registered clients can:

* Discover our company
* View our services and portfolio projects
* See monthly subscription prices and place orders
* Learn about our team and read client reviews
* Manage their client profile, favorites, and support chat
* Contact our company

The **Laravel REST API (`back_dream`)** powers the backend with clean architecture patterns (Repositories, Service Layer, Form Requests, and Policies), communicating seamlessly with the **React + Redux Toolkit (RTK Query)** frontend.

## 👨‍💻 Author

**Mouad Laalam**

Full Stack Developer — Laravel & React.js