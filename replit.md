# EduConnect

## Overview

EduConnect is a web-based mentoring platform that connects students with mentors through structured mentoring sessions and study groups. The platform allows users to browse available mentoring opportunities, join study groups, and participate in collaborative learning experiences. Built as a single-page application using vanilla HTML, CSS, and JavaScript, it provides a lightweight and responsive solution for educational networking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application follows a client-side single-page application (SPA) pattern with hash-based routing. All pages are dynamically rendered within a single HTML container, providing smooth navigation without page reloads. The architecture separates concerns into distinct modules:

- **View Layer**: HTML templates and CSS styling with mobile-first responsive design
- **Application Logic**: JavaScript handles user interactions, data management, and routing
- **Data Layer**: Static mock data and localStorage for persistence

### Authentication System
Authentication is implemented using browser localStorage for session management. User credentials are stored locally, and the current session is maintained through a `currentUser` object in localStorage. This approach provides immediate feedback and offline capability while maintaining simplicity for the prototype.

### Data Storage Strategy
The application uses localStorage as the primary data persistence mechanism:
- **User Data**: Stored in `educonnect_users` key with hashed passwords
- **Session Management**: Current user stored in `educonnect_currentUser` key
- **Study Groups**: Managed through `educonnect_grupos` key with group metadata

### Routing Implementation
Hash-based routing (#/login, #/signup, #/dashboard, #/grupos) enables single-page navigation without server-side routing requirements. The router monitors hash changes and renders appropriate page components dynamically.

### Component Structure
- **Authentication Components**: Login and signup forms with validation
- **Dashboard**: Mentoring session discovery and browsing interface
- **Groups Management**: Study group creation and membership management
- **Navigation**: Persistent header with authenticated user controls

## External Dependencies

### Static Data Sources
- **Mock Mentoring Data**: Predefined mentoring sessions stored in `data.js` with mentors, schedules, and subject areas
- **Browser APIs**: localStorage for data persistence, window.location.hash for routing

### Third-Party Services
Currently no external services or APIs are integrated. The application operates entirely client-side with mock data and localStorage persistence.

### Future Integration Points
The architecture supports future integration with:
- Backend authentication services
- Real-time communication systems
- External calendar services
- Payment processing systems
- Video conferencing platforms