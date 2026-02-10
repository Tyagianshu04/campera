// Seed script to populate MongoDB with initial data
const mongoose = require('mongoose');
require('dotenv').config();

const Club = require('./models/Club');
const Resource = require('./models/Resource');
const Event = require('./models/Event');
const College = require('./models/College');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/campera';

// Sample data
const clubs = [
  {
    name: 'Coding Club',
    description: 'Learn programming, participate in hackathons, and solve coding challenges',
    members: 450,
    category: 'Technical'
  },
  {
    name: 'AI & ML Society',
    description: 'Explore artificial intelligence and machine learning technologies',
    members: 320,
    category: 'Technical'
  },
  {
    name: 'Drama Society',
    description: 'Express yourself through theatre, acting, and stage performances',
    members: 195,
    category: 'Cultural'
  },
  {
    name: 'Sports Club',
    description: 'Stay fit, play sports, and participate in tournaments',
    members: 520,
    category: 'Sports'
  }
];

const resources = [
  {
    title: 'Data Structures & Algorithms Notes',
    subject: 'DSA',
    type: 'PDF',
    size: '12.5 MB',
    fileName: 'dsa_notes.pdf',
    uploadedBy: 'Admin',
    downloads: 0
  },
  {
    title: 'DBMS Complete Tutorial',
    subject: 'DBMS',
    type: 'Video',
    size: '450 MB',
    fileName: 'dbms_tutorial.mp4',
    uploadedBy: 'Admin',
    downloads: 0
  },
  {
    title: 'Machine Learning Handbook',
    subject: 'AI',
    type: 'PDF',
    size: '25.8 MB',
    fileName: 'ml_handbook.pdf',
    uploadedBy: 'Admin',
    downloads: 0
  }
];

const events = [
  {
    title: 'Tech Hackathon 2025',
    organizer: 'Coding Club',
    date: '2025-10-14',
    time: '9:00 AM',
    location: 'Main Auditorium',
    description: 'Join us for 24 hours of coding!',
    type: 'hackathon'
  },
  {
    title: 'Guest Lecture: AI in Healthcare',
    organizer: 'AI Society',
    date: '2025-10-11',
    time: '2:00 PM',
    location: 'Seminar Hall',
    description: 'Learn about AI applications in healthcare',
    type: 'lecture'
  }
];

const colleges = [
  {
    name: 'Indian Institute of Technology, Delhi',
    branches: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Electrical'],
    years: ['1st Year', '2nd Year', '3rd Year', '4th Year']
  },
  {
    name: 'National Institute of Technology, Trichy',
    branches: ['Computer Science', 'Electronics', 'Mechanical'],
    years: ['1st Year', '2nd Year', '3rd Year', '4th Year']
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Club.deleteMany({});
    await Resource.deleteMany({});
    await Event.deleteMany({});
    await College.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert new data
    await Club.insertMany(clubs);
    console.log(`✅ Inserted ${clubs.length} clubs`);

    await Resource.insertMany(resources);
    console.log(`✅ Inserted ${resources.length} resources`);

    await Event.insertMany(events);
    console.log(`✅ Inserted ${events.length} events`);

    await College.insertMany(colleges);
    console.log(`✅ Inserted ${colleges.length} colleges`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
