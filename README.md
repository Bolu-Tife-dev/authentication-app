Next.js Authentication Project 🔐

A modern authentication system built with Next.js, JWT, Supabase, and Tailwind CSS. This project demonstrates secure user registration, login, and protected routes, perfect for portfolio projects or learning full-stack development.

Features ✨

User Authentication: Secure login and signup using JWT tokens.

Supabase Integration: Backend database and authentication management.

Protected Routes: Only authenticated users can access certain pages.

Responsive UI: Built with Tailwind CSS for a clean, modern look.

User Profile: Display and update user information after login.

JWT Token Handling: Securely store and validate access tokens.

Tech Stack 🛠️

Frontend: Next.js

Backend/Database: Supabase

Authentication: JWT (JSON Web Tokens)

Styling: Tailwind CSS

State Management: React Context API (optional, for auth state)

Getting Started 🚀
Prerequisites

Node.js >= 18.x

npm or yarn

Supabase account

Installation

Clone the repository

git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name

Install dependencies

npm install
# or
yarn install

Set up environment variables
Create a .env.local file in the root directory:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your_jwt_secret

Run the development server

npm run dev
# or
yarn dev

Open http://localhost:3000
 to see the app in action.

Folder Structure 📂
/app
  /auth           # Login and signup pages
  /dashboard      # Protected user pages
/components       # Reusable UI components
/lib              # Supabase client and JWT helpers
/styles           # Tailwind CSS styles
Usage 🖥️

Signup: Create a new account with email and password.

Login: Authenticate with registered credentials.

Dashboard: Access protected pages with JWT token validation.

Profile: Update your user details in Supabase.

Contributing 🤝

Contributions are welcome! If you want to improve the project:

Fork the repository

Create a new branch (git checkout -b feature/your-feature)

Commit your changes (git commit -m 'Add new feature')

Push to the branch (git push origin feature/your-feature)

Open a Pull Request