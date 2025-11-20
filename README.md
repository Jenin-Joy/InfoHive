# InfoHive

A comprehensive educational management system built with React and Vite, designed to streamline administrative and staff operations for educational institutions.

## Overview

InfoHive is a multi-role platform that provides separate dashboards and interfaces for administrators, staff members, and students. The system enables efficient management of student records, staff information, and educational processes through an intuitive web-based interface.

## Features

- **Admin Dashboard**: Manage students, staff, and system-wide operations
- **Staff Dashboard**: Access student information and manage classroom activities
- **Student Portal**: View student-related information
- **Authentication**: Secure login system for different user roles
- **Responsive Design**: Mobile-friendly interface with Bootstrap
- **Material UI Components**: Modern, professional UI elements
- **Real-time Data**: Supabase integration for database operations

## Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **UI Libraries**: 
  - Material-UI (MUI) 7.3.5
  - Bootstrap 5.3.8
  - React Bootstrap 2.10.10
- **Routing**: React Router DOM 7.9.4
- **Database**: Supabase 2.78.0
- **Styling**: CSS Modules, Emotion (CSS-in-JS)
- **Icons**: React Icons 5.5.0, MUI Icons

## Project Structure

```
src/
├── admin/                    # Admin panel components
│   ├── components/          # Reusable UI components
│   │   ├── navbar/
│   │   └── sidebar/
│   ├── dashboard/
│   ├── home/
│   ├── staff/
│   └── studentlist/
├── staff/                    # Staff panel components
│   ├── components/
│   │   ├── navbar/
│   │   └── sidebar/
│   ├── dashboard/
│   ├── home/
│   └── student/
├── guest/                    # Public-facing pages
│   └── Login.jsx
├── routes/                   # Route definitions
│   ├── AdminRoutes.jsx
│   ├── MainRoutes.jsx
│   └── StaffRoutes.jsx
├── service/                  # API & service layers
│   ├── adminService.js
│   ├── staffService.js
│   └── studentService.js
├── hooks/                    # Custom React hooks
│   └── useTheme.js
├── global/                   # Global utilities
│   └── supabase.js
└── assets/                   # Static assets
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Jenin-Joy/InfoHive.git
cd InfoHive
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env.local` file in the root directory with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Getting Started

### Development Server

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Check code quality with ESLint:

```bash
npm run lint
```

## Available Routes

- `/` - Main entry point
- `/login` - User authentication
- `/admin/*` - Admin dashboard and management
- `/staff/*` - Staff dashboard and operations
- `/student/*` - Student portal

## Development Guidelines

### Component Structure
- Place reusable components in respective role folders (admin, staff)
- Use CSS Modules for component-specific styling
- Implement custom hooks for shared logic

### Services
- API calls and business logic are handled in the `service/` directory
- Create separate service files for each module (admin, staff, student)

### Styling
- Combine CSS Modules with MUI components for consistency
- Use Emotion for dynamic styling when needed
- Follow responsive design principles with Bootstrap grid

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## License

This project is private and not licensed for public distribution.

## Support

For issues or questions, please contact the development team or open an issue in the repository.

## Author

- **Jenin Joy** - Project Owner

---

**Last Updated**: November 2025
