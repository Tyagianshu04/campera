# Campera - Smart Student Dashboard

A modern, responsive student dashboard built with React and Tailwind CSS. Campera helps college students track their academic progress, assignments, events, and more in one centralized platform.

## Features

- 📊 **Smart Profile Dashboard** - Track syllabus progress, attendance, and study hours
- 🎯 **Benchmark Comparisons** - See how you compare to your classmates
- 📅 **Upcoming Deadlines** - Never miss an assignment again
- 🎉 **Events Calendar** - Stay updated with club activities and campus events
- 🏆 **Badges & Milestones** - Celebrate your achievements
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Project Structure

```
src/
├── components/
│   ├── Navbar.js           # Top navigation bar
│   ├── ProfileSidebar.js   # Left sidebar with student profile
│   ├── Dashboard.js        # Center column main dashboard
│   ├── WidgetsPanel.js     # Right panel with widgets
│   ├── SkillTags.js        # Skill tags component
│   ├── BenchmarkCard.js    # Progress comparison cards
│   ├── StudyTracker.js     # Study hours tracker
│   ├── Badges.js           # Badges and milestones
│   ├── DeadlineWidget.js   # Upcoming deadlines
│   └── EventsWidget.js     # Upcoming events
├── App.js                  # Main app component
├── index.js                # App entry point
└── index.css               # Global styles with Tailwind

```

## Technologies Used

- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **React Scripts** - Build tooling

## Customization

### Colors

The app uses a custom color palette defined in `tailwind.config.js`. You can customize the primary and purple color schemes:

```javascript
colors: {
  primary: { /* blue shades */ },
  purple: { /* purple shades */ }
}
```

### Mock Data

All data is currently mocked. You can update the data in the respective component files:
- Student info: `ProfileSidebar.js`
- Skills: `SkillTags.js`
- Deadlines: `DeadlineWidget.js`
- Events: `EventsWidget.js`
- Study hours: `StudyTracker.js`

## Future Enhancements

- Backend integration for real data
- User authentication
- Real-time notifications
- Calendar integration
- Grade tracking
- Study group finder
- Resource sharing

## License

This project is open source and available under the MIT License.
