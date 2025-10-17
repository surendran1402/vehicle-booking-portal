# Vehicle Booking System - React Frontend

A modern React-based faculty vehicle booking management system with TypeScript support.

## Features

- **Authentication System**: Login with admin/faculty roles
- **Dashboard**: Overview of booking statistics
- **Record Management**: Add, view, and manage booking records
- **File Upload**: PDF document upload for proof
- **Status Management**: Approve/reject booking requests (admin only)
- **Responsive Design**: Modern UI with Bootstrap and custom CSS
- **Real-time Updates**: Dynamic status updates and pagination

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Bootstrap 5, Custom CSS
- **Icons**: FontAwesome
- **Backend**: Node.js, Express, MongoDB (separate backend project)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (for backend)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. The application will open at `http://localhost:3000`

### Login Credentials

- **Admin**: admin@gmail.com / admin123
- **Faculty**: faculty@gmail.com / faculty123

## Project Structure

```
src/
├── components/
│   ├── Login.tsx              # Login component
│   ├── Dashboard.tsx          # Dashboard component
│   ├── RecordList.tsx         # Records listing with pagination
│   ├── AddRecord.tsx          # Add new booking record
│   ├── ViewProfile.tsx        # User profile view
│   ├── Sidebar.tsx            # Navigation sidebar
│   └── ProtectedRoute.tsx     # Authentication guard
├── App.tsx                    # Main app component with routing
├── App.css                    # Global styles
├── index.tsx                  # App entry point
└── index.css                  # Base styles
```

## API Endpoints

The frontend communicates with the backend API at `http://localhost:3000`:

- `GET /api/facultyRecords` - Fetch all records
- `POST /api/facultyRecords` - Create new record
- `PATCH /api/updateStatus/:id` - Update record status

## Features Overview

### Authentication
- Role-based access control (admin/faculty)
- Protected routes with authentication guard
- Local storage for session management

### Record Management
- Add new booking records with file upload
- View all records with pagination
- Sort by status and purpose
- Admin can approve/reject requests
- Faculty can view their request status

### File Upload
- PDF-only file uploads
- 5MB file size limit
- File validation and error handling

### Responsive Design
- Mobile-friendly interface
- Modern gradient designs
- Smooth animations and transitions

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Migration from Angular

This project was successfully migrated from Angular to React, maintaining all original functionality:

- ✅ All components converted to React functional components
- ✅ Angular services converted to React hooks and Axios
- ✅ Angular routing converted to React Router
- ✅ Authentication guard implemented as ProtectedRoute component
- ✅ All styling preserved and enhanced
- ✅ File upload functionality maintained
- ✅ API integration preserved

## Backend Integration

Make sure the backend server is running on `http://localhost:3000` before starting the frontend. The backend handles:

- MongoDB database operations
- File upload processing
- API endpoints for CRUD operations
- CORS configuration for frontend communication
