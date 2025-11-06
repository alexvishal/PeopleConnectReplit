# Contact Manager CRM

A comprehensive, beautifully designed CRM application for managing contacts and tracking interactions.

## Overview

This is a full-stack web application built with React, TypeScript, Express, PostgreSQL, and Tailwind CSS. It provides an intuitive interface for storing and organizing contact details with modern UI/UX design patterns inspired by Linear and Notion.

## Features

- **Contact Management**: Add, edit, and delete contacts with comprehensive information
- **Contact Photos**: Upload and display contact photos (2MB max, base64 storage)
- **Tags & Categories**: Organize contacts with customizable tags and filter by tag
- **Activity Timeline**: Track all interactions (calls, emails, meetings, notes) with timestamps
- **Multiple View Modes**: Switch between card and table layouts
- **Search & Filter**: Search across all fields including tags, filter by specific tags
- **Data Export**: Export contacts to CSV or JSON format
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
- **PostgreSQL Database**: Persistent data storage with Drizzle ORM
- **Zod Validation**: Type-safe request/response validation
- **Cascade Deletes**: Activities automatically deleted when contact is removed

### Shared (`shared/`)
- **Schema Definitions**: Shared types between frontend and backend
- **Validation Schemas**: Consistent data validation using Drizzle-Zod

## Technical Details

### Data Model

**Contacts Table:**
- `id`: Unique identifier (serial/auto-increment)
- `name`: Contact name (required)
- `email`: Email address (optional, validated)
- `phone`: Phone number (optional)
- `company`: Company/organization (optional)
- `notes`: Additional notes (optional)
- `tags`: Array of tag strings for categorization
- `photoUrl`: Base64-encoded photo data (max 2MB)

**Activities Table:**
- `id`: Unique identifier (serial/auto-increment)
- `contactId`: Foreign key to contacts (cascade delete)
- `type`: Activity type (call, email, meeting, note)
- `description`: Activity description (required)
- `createdAt`: Timestamp of creation

### API Endpoints

**Contacts:**
- `GET /api/contacts` - Retrieve all contacts
- `GET /api/contacts/:id` - Retrieve specific contact
- `POST /api/contacts` - Create new contact
- `PATCH /api/contacts/:id` - Update existing contact
- `DELETE /api/contacts/:id` - Delete contact (cascades to activities)

**Activities:**
- `GET /api/contacts/:id/activities` - Retrieve all activities for a contact
- `POST /api/contacts/:id/activities` - Create new activity for a contact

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

- **2024-11-06**: Phase 2 Enhancements
  - **Database Migration**: Migrated from in-memory storage to PostgreSQL with Drizzle ORM
  - **Tags System**: Added tags field with TagInput component, tag display in all views, and tag-based filtering
  - **Activity Timeline**: Created activities table, timeline UI component, and activity tracking (calls, emails, meetings, notes)
  - **Data Export**: Implemented CSV and JSON export functionality with dropdown menu
  - **Photo Upload**: Added photo upload capability with base64 storage, preview, and display across all views
  - **Contact Detail Page**: New page with full contact info, photo, and activity timeline
  - **Click-to-View**: Made contact cards clickable to navigate to detail page
  - All features tested and working with PostgreSQL persistence

- **2024-11-06**: Initial MVP
  - Created complete contact management system
  - Implemented CRUD operations with in-memory storage
  - Built responsive UI with card and table views
  - Added search and filter functionality
  - Implemented dark mode with theme toggle
  - Added form validation and error handling
  - Comprehensive end-to-end testing completed

## Future Enhancements

Potential features for future phases:
- Advanced filtering sidebar with multiple criteria
- Keyboard shortcuts for power users
- Bulk operations (import, edit, delete)
- Contact relationships/connections
- Reminders and follow-up notifications
- Custom fields for contacts
- Integration with email/calendar
- Analytics and insights dashboard
- Contact sharing and permissions
