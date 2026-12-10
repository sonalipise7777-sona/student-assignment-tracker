# Student Assignment & Performance Tracker

A full-stack web application built with **Next.js 14, TypeScript, MongoDB, and Tailwind CSS**. This platform allows administrators to manage users, teachers to create and evaluate assignments, and students to submit their work and track their performance.

## 🚀 Technologies Used
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB & Mongoose
- **Authentication**: JWT (`jose`) & `bcryptjs`
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form & Zod
- **Data Fetching**: Fetch API

## ✨ Features
- **Role-Based Access Control**: Separate dashboards for Admin, Teacher, and Student.
- **Authentication**: Secure login and registration using HttpOnly cookies and JWT.
- **Admin Module**: Manage students, teachers, and classes. Activate/Deactivate accounts.
- **Teacher Module**: Create, edit, and delete assignments. Grade student submissions with feedback.
- **Student Module**: View available assignments for their class, submit answers, and track grades/feedback.
- **Modern UI**: Fully responsive design with custom modals, toast messages, and intuitive navigation.

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/student-assignment-tracker.git
   cd student-assignment-tracker