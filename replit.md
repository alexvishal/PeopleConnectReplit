# Contact Manager CRM

A simple, beautiful CRM application for managing contact information about people you meet.

## Overview

This is a full-stack web application built with React, TypeScript, Express, and Tailwind CSS. It provides an intuitive interface for storing and organizing contact details with modern UI/UX design patterns inspired by Linear and Notion.

## Features

- **Contact Management**: Add, edit, and delete contacts with essential information
- **Multiple View Modes**: Switch between card and table layouts
- **Search & Filter**: Quickly find contacts by searching across all fields
- **Dark Mode**: Full dark/light theme support with persistent preferences
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Clean UI**: Professional design with consistent spacing and typography

## Project Structure

### Frontend (`client/`)
- **React + TypeScript**: Modern component-based architecture
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **Shadcn UI**: High-quality, accessible component library
- **Wouter**: Lightweight client-side routing
- **TanStack Query**: Data fetching and state management

### Backend (`server/`)
- **Express.js**: RESTful API server
- **In-Memory Storage**: Fast, simple data persistence (MemStorage)
- **Zod Validation**: Type-safe request/response validation

### Shared (`shared/`)
- **Schema Definitions**: Shared types between frontend and backend
- **Validation Schemas**: Consistent data validation using Drizzle-Zod

## Technical Details

### Data Model
Contact schema includes:
- `id`: Unique identifier (UUID)
- `name`: Contact name (required)
- `email`: Email address (optional, validated)
- `phone`: Phone number (optional)
- `company`: Company/organization (optional)
- `notes`: Additional notes (optional)

### API Endpoints
- `GET /api/contacts` - Retrieve all contacts
- `GET /api/contacts/:id` - Retrieve specific contact
- `POST /api/contacts` - Create new contact
- `PATCH /api/contacts/:id` - Update existing contact
- `DELETE /api/contacts/:id` - Delete contact

### Design System
- **Color Palette**: Professional blue primary with neutral grays
- **Typography**: Inter font family for clean, modern text
- **Spacing**: Consistent 4px-based spacing system
- **Components**: Follows Shadcn design patterns with hover/active states
- **Accessibility**: Full keyboard navigation and ARIA labels

## Running the Application

The application runs on port 5000 with both frontend and backend served together:

```bash
npm run dev
```

## User Preferences

- Theme preference: Stored in localStorage, persists across sessions
- View mode preference: Can be toggled between cards and table layout
- Responsive behavior: Automatically adapts to screen size

## Recent Changes

- **2024-11-06**: Initial implementation
  - Created complete contact management system
  - Implemented CRUD operations with in-memory storage
  - Built responsive UI with card and table views
  - Added search and filter functionality
  - Implemented dark mode with theme toggle
  - Added form validation and error handling
  - Comprehensive end-to-end testing completed

## Future Enhancements

Potential features for next phase:
- Persistent database storage (PostgreSQL)
- Contact categories/tags for organization
- Activity timeline to track interactions
- Data export functionality (CSV, JSON)
- Contact photo/avatar upload
- Advanced filtering sidebar
- Keyboard shortcuts
- Bulk operations
