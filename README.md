# SkillSwap - Local Skill Exchange Platform

A modern, responsive web application that connects people who want to learn new skills with local experts who can teach them. Built with React, Tailwind CSS, and various animation libraries.

## Features

### Pages
- **Home Page** - Hero slider, popular skills, top providers, testimonials
- **Skill Details** - Detailed skill information with booking form
- **Login & Register** - Clean authentication UI (Firebase integration ready)
- **Profile** - User dashboard with editable profile and activity tracking

### Key Functionality
- Browse skills by category with ratings and reviews
- View detailed skill information and instructor profiles
- Book sessions with instructors
- User profile management
- Responsive design for mobile, tablet, and desktop

## Technologies Used

- **React** - UI library
- **React Router** - Navigation and routing
- **Tailwind CSS** - Styling
- **Swiper** - Hero carousel
- **AOS** - Scroll animations
- **Animate.css** - CSS animations
- **React Spring** - Spring animations
- **React Hot Toast** - Toast notifications

## Color Scheme

- Primary: Emerald (emerald-500)
- Background: Slate (slate-900, slate-800)
- Text: White, Gray shades
- Accents: Yellow (ratings), Red (errors)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── SkillDetails.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Profile.jsx
├── data/
│   └── skillsData.js
├── App.jsx
└── index.css
```

## Future Enhancements

- Firebase authentication integration
- Real-time booking system
- Payment processing
- User reviews and ratings
- Messaging between users
- Advanced search and filtering

## License

MIT License
