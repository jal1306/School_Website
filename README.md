# Nalanda Horizon International School — Website & Admin CMS

A modern, responsive K–12 school website built with **React.js + Tailwind CSS** on the frontend and **Node.js + Express.js + SQLite (SQL)** on the backend.

## Features

### Public Website
1. **Home**: Hero banner, school tagline & stats, short introduction, Principal message, Academics overview, Facilities showcase, Latest events, Achievements, Gallery preview, Admission enquiry CTA, Contact details, Google Map, and Footer.
2. **About Us**: School introduction, history, vision, mission, and Principal/Director photo & message.
3. **Academics**: Available classes (Nursery to Grade XII), curriculum, teaching methodology, and wing details.
4. **Facilities**: Smart classrooms, Computer & AI lab, Science labs, Library, Multi-sport playground, GPS-tracked transportation, Auditorium, and Student care.
5. **Events**: Upcoming & Previous events with date, time, location, category, and photo.
6. **Gallery**: Album/category filtering (`School Campus`, `Annual Function`, `Sports`, `Cultural Activities`, `Educational Trips`, `Celebrations`, `Classroom Activities`, `Other School Events`), image grid, and full-screen lightbox with Prev/Next and keyboard support.
7. **Achievements**: Category-filtered Student, Academic, Sports, Competition, and School Awards.
8. **Admission**: Step-by-step admission process, available classes, eligibility, required documents, important dates, instructions, and interactive Admission Enquiry Form with instant Reference ID.
9. **Contact Us**: Address, phones, emails, office timings, social media links, interactive Google Map, and Contact Form.

### Admin Panel (`/admin`)
- Secure JWT login (`/admin/login`)
- Default Staff Credentials:
  - **Email:** `admin@nalandahorizon.edu.in`
  - **Password:** `Admin@1234`
- Manage Home & Banner, About & Principal, Academics, Facilities (+ image upload), Events (+ image upload), Gallery (create albums + multi-image upload + delete images), Achievements (+ image upload), Admission Enquiries (view details & update status/notes), Contact Enquiries, and School Contact & Map settings.

## Running Locally

```bash
# 1. Install root, server, and client dependencies (already installed)
npm run install:all

# 2. Run both Express API (http://localhost:5000) and Vite React app (http://localhost:5173)
npm run dev
```

Or build the frontend for single-server production serving (`http://localhost:5000`):
```bash
npm run build
npm start
```
