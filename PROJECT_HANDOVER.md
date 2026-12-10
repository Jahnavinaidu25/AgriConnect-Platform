# AgriConnect – Project Handover Document

**Project:** AgriConnect  
**Project Type:** Full-scale Agricultural Services Booking Platform  
**Started:** December 2026  
**Current Status:** Phase 1 – Environment and Project Setup

---

## 1. Project Overview

AgriConnect is a web and mobile platform designed to connect farmers with agricultural service providers.

The platform aims to make agricultural services accessible, affordable and convenient by allowing farmers to discover services, compare prices and book trusted providers.

The project is inspired by the capabilities of agricultural service marketplaces such as FarmJaan, but AgriConnect will have its own original design, branding and implementation.

## 2. Main User Roles

### Farmer
- Register and log in.
- Browse agricultural services.
- Search for nearby service providers.
- View service details and prices.
- Book agricultural services.
- Track booking status.
- Give ratings and reviews.

### Service Provider / Vendor
- Register and create a provider profile.
- Add agricultural equipment and services.
- Upload service images.
- Set prices and availability.
- Accept or reject booking requests.
- Manage bookings.

### Admin
- Manage farmers and service providers.
- Verify service providers.
- Manage service categories.
- Monitor bookings and payments.
- Handle complaints and reports.

## 3. Planned Service Categories

- Tractor rental
- Harvester rental
- Agricultural machinery rental
- Farm labour services
- Drone spraying
- Seeds and fertilizers
- Soil testing
- Cold storage
- Other agricultural services

Additional categories can be introduced during development.

## 4. Technology Stack

| Component | Technology |
|---|---|
| Website | Next.js |
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Mobile App | React Native |
| Mobile Framework | Expo |
| Backend | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| Realtime | Supabase Realtime |
| Secure Backend Operations | Supabase Edge Functions |
| Version Control | Git |
| Code Hosting | GitHub |
| Code Editor | VS Code |
| Android Testing | Expo Go |

### Future Integrations
- Google Maps API
- Razorpay payment gateway
- Weather API
- Push notifications
- Multilingual support
- AI-based agricultural features

## 5. Current Project Folder Structure

```text
AgriConnect/
│
├── website/
│   ├── app/
│   ├── public/
│   ├── package.json
│   ├── next.config.ts
│   └── README.md
│
├── mobile/
│   ├── App.tsx
│   ├── package.json
│   └── other Expo files
│
├── shared/
│
└── PROJECT_HANDOVER.md
```

Note: The Git repository is currently initialized inside the website folder. The mobile app, shared folder and handover document still need to be included in a root-level project repository.

## 6. Completed Work

### Development Environment
- Node.js installed.
- npm installed.
- Git installed and configured.
- Git Bash available.
- VS Code installed.
- Android Studio installed.
- Expo Go installed on Android phone.

### Website
- Created Next.js project.
- Configured TypeScript.
- Configured Tailwind CSS.
- Configured App Router.
- Successfully ran the development server.
- Website runs locally at http://localhost:3000.

### GitHub
- Created a private GitHub repository named AgriConnect.
- Connected the website's local Git repository.
- Resolved the initial README merge conflict.
- Successfully pushed the website code to GitHub.

GitHub repository:
https://github.com/Jahnavinaidu25/AgriConnect

### Mobile Application
- Created React Native application using Expo.
- Configured TypeScript.
- Successfully started the Expo development server.
- Opened the application on an Android phone using Expo Go.
- Replaced the default Expo screen with an AgriConnect welcome screen.
- Added Farmer and Service Provider buttons.

Important: The two welcome screen buttons are currently visual only. Their navigation and functionality have not been implemented.

## 7. Development Phases

### Phase 1 – Environment and Project Setup
- Install development tools.
- Create website.
- Create mobile application.
- Configure GitHub.
- Organize project folders.
- Create project documentation.
- Back up the complete project to GitHub.

Status: In progress.

### Phase 2 – Supabase Backend Setup
- Create Supabase account and project.
- Configure PostgreSQL database.
- Design database tables.
- Configure relationships.
- Configure Row Level Security (RLS).
- Connect website and mobile applications to Supabase.

### Phase 3 – Authentication and User Roles
- Farmer registration and login.
- Service provider registration and login.
- Admin authentication.
- Role-based access control.
- User profile management.

### Phase 4 – Dashboards
- Farmer dashboard.
- Service provider dashboard.
- Admin dashboard.

### Phase 5 – Agricultural Services Marketplace
- Service categories.
- Service listings.
- Search and filters.
- Provider profiles.
- Service details and pricing.

### Phase 6 – Booking Management
- Create bookings.
- Accept and reject requests.
- Booking status tracking.
- Booking history.
- Reviews and ratings.

### Phase 7 – Admin Management
- User management.
- Provider verification.
- Category management.
- Booking monitoring.
- Complaint management.

### Phase 8 – Advanced Features
- Location and maps.
- Payment integration.
- Notifications.
- Weather information.
- Multilingual support.
- Additional marketplace capabilities.

### Phase 9 – Testing and Deployment
- Website testing.
- Android application testing.
- Backend security testing.
- Bug fixing.
- Website deployment.
- Android application release.

## 8. Important Development Rules

1. Build a real working application, not just static screens.
2. Develop features step by step.
3. Keep website and mobile application connected to the same backend.
4. Use Supabase as the main backend.
5. Maintain proper database security using RLS.
6. Never upload passwords, API secrets or private keys to GitHub.
7. Do not modify the existing VAgriConnect project.
8. Update this handover document as development progresses.
9. Test every feature before marking it complete.
10. Do not mark a phase complete until all its tasks are verified.

## 9. Current Pending Tasks

- Complete root-level project Git setup.
- Include website, mobile, shared and handover documentation in GitHub.
- Review npm audit warnings in the mobile project.
- Create a Supabase account and project.
- Design the initial database architecture.

## 10. Important Commands

### Website

```powershell
cd website
npm install
npm run dev
```

### Mobile Application

```powershell
cd mobile
npm install
npx expo start
```

### Git

```powershell
git status
git add .
git commit -m "Describe your changes"
git push
```

---

**Project Goal:** Build a complete, secure and scalable agricultural services platform with a website and Android application using Next.js, React Native and Supabase.
## Latest Project Status � 10 December 2026

### GitHub Repositories
- Original website backup: https://github.com/Jahnavinaidu25/AgriConnect
- Complete platform monorepo: https://github.com/Jahnavinaidu25/AgriConnect-Platform

### Completed Work
- Next.js website created and tested.
- Expo mobile app created and tested using Expo Go.
- Initial AgriConnect welcome screen implemented.
- Shared folder created.
- Root Git monorepo initialized.
- Website and mobile Git histories backed up separately.
- Complete monorepo pushed to GitHub.
- Local main branch tracks origin/main.

### Current Project Structure
- website/ � Next.js + TypeScript
- mobile/ � React Native + Expo
- shared/ � Shared code
- PROJECT_HANDOVER.md � Project documentation

### Next Phase: Supabase Backend
1. Create Supabase project.
2. Configure PostgreSQL database.
3. Design users, providers, services and bookings tables.
4. Configure authentication.
5. Set up image storage.
6. Connect website and mobile app.
7. Implement role-based access.

### Important Instructions
- Never commit .env files or API secrets.
- Keep both GitHub repositories.
- Keep Git history backup folders.
- Update this document after major milestones.

