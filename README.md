# Nyko

Nyko is a mobile app in active development, designed to help students discover, apply for and manage internship opportunities in a more focused and structured way.

The idea behind Nyko comes from a common problem many students face: finding relevant internships is often time-consuming because opportunities are spread across several different platforms, such as LinkedIn, company career pages and university portals.

Nyko aims to create a dedicated mobile experience for internships, making it easier for students to find relevant opportunities and for companies to connect with students looking for practical experience.

## Overview

Nyko is being developed as a mobile-first platform for internship discovery and application management.

The current version focuses on the student side of the application and includes a welcome screen, an onboarding flow, an Explore tab where users can browse internship opportunities and apply for roles, and an Applications tab where applied roles are displayed with job details and application status.

The Profile tab is currently under development.

The app currently uses demo data to represent internships, user preferences and application statuses. A production backend has not been implemented yet, but it is planned as a core part of the platform.

## Tech Stack

### Current Frontend

- React Native
- Expo
- TypeScript
- Expo Router
- React Context
- React Native SVG
- Expo Linear Gradient
- Expo Blur
- Figma

### Planned Backend Stack

The backend has not been implemented yet, but the planned custom backend stack is:

- Node.js
- NestJS
- TypeScript
- PostgreSQL
- Prisma

## Features

### Onboarding

The onboarding flow is designed to collect relevant student preferences, such as study area, interests, location and preferred internship setup.

These preferences are intended to support a more personalized internship discovery experience.

### Explore

The Explore tab allows users to browse internship opportunities through a mobile-first card interface.

Each internship card includes key information such as:

- Role title
- Company
- Location
- Work setup
- Internship type
- Technologies or tools
- Short role description

Users can apply for internships directly from the Explore tab. Applied roles are saved and displayed in the Applications tab.

### Apply Flow

Users can apply for a role directly from the internship card in the Explore tab.

When a user applies, the selected role is added to the Applications tab. This creates a simple application flow where the user can move from discovering an internship to tracking it in one place.

### Applications

The Applications tab displays roles that the user has applied for.

Each application card includes job-related information such as:

- Role title
- Company
- Location
- Work setup
- Relevant tags
- Job description
- Application status

This section is designed to help students keep track of their internship applications in one place.

### Profile

The Profile tab is currently under development.

The goal is to create a digital student profile where users can present relevant information such as:

- Education
- Skills
- Projects
- CV
- Portfolio
- Personal presentation

### Filtering and Preferences

Nyko includes preference-based filtering concepts, allowing users to narrow down internship opportunities based on interests, tools, location, work setup and company type.

The long-term goal is to make internship recommendations more relevant to each student.

## Screenshots

<p align="center">
  <img src="assets/readme/welcome.png" width="240" alt="Welcome screen" />
    <img src="assets/readme/onboarding.png" width="240" alt="Onboarding screen" />
  <img src="assets/readme/explore.png" width="240" alt="Explore screen" />
  <img src="assets/readme/applications.png" width="240" alt="Applications screen" />
    <img src="assets/readme/profile.png" width="240" alt="Profile screen" />

</p>

## Design

The user interface is designed with a modern mobile-first approach. The visual identity uses a dark purple gradient, rounded cards, soft contrast and clear navigation patterns.

The design process started in Figma and was then translated into React Native components.

The current design focuses on:

- Mobile-first navigation
- Card-based internship browsing
- Clear application status indicators
- Reusable UI components
- A modern dark interface
- A consistent visual identity

## Project Status

Nyko is currently in active development.

The current version includes:

- Welcome screen
- Onboarding flow
- Explore tab
- Internship cards
- Apply functionality
- Applications tab
- Applied roles overview
- Job detail presentation
- Application status display
- Early profile screen
- Preference and filtering concepts
- Reusable components
- Local state management
- Demo data representation

The Profile tab is currently being developed.

The project does not currently include a production backend, authentication, database connection or real student/company data.

## Planned Backend

A backend is planned as a core part of the project. The backend will support the functionality needed to turn the current frontend implementation into a functional platform for students and companies.

The planned backend stack is:

- Node.js
- NestJS
- TypeScript
- PostgreSQL
- Prisma

The backend is planned to support:

- User authentication
- Student accounts
- Company accounts
- Student profiles
- Internship listings
- Application handling
- Application status updates
- Saved user preferences
- API endpoints for the mobile app
- Database storage

## Vision

Nyko is being developed with the goal of creating a more focused and structured way for students and companies to connect around internship opportunities.

For students, the goal is to make it easier to discover relevant internships, apply for roles and keep track of applications in one place.

For companies, the long-term goal is to provide a clearer way to publish internship opportunities and reach students whose education, interests and skills match the role.

## Future Development

Planned improvements include:

- Backend integration
- Authentication flow
- Database connection
- Real internship listings
- Company dashboard
- Student profile editing
- Improved filtering logic
- Saved and skipped internships
- Push notifications
- Improved application status handling
- Analytics for applications
- More advanced matching logic

## Repository Notice

Nyko is currently in active development. This repository is public to show the current progress of the project and its frontend implementation.

The project uses demo data and does not include real users, real companies, private API keys or production backend logic.

No open-source license has been added to this repository.
