const mongoose = require('mongoose');
const Course = require('./models/Course');
require('dotenv').config();

const sampleCourses = [
  {
    title: "React Native Fundamentals",
    description: "Learn the basics of React Native development, including components, state management, and navigation.",
    instructor: "John Doe",
    price: 49.99,
    duration: "8 hours",
    category: "Mobile Development",
    image: "https://via.placeholder.com/300x200/FFA500/FFFFFF?text=React+Native",
    rating: 4.5,
    studentsEnrolled: 1250,
  },
  {
    title: "Advanced JavaScript Concepts",
    description: "Master advanced JavaScript topics including closures, prototypes, async/await, and ES6+ features.",
    instructor: "Jane Smith",
    price: 79.99,
    duration: "12 hours",
    category: "Programming",
    image: "https://via.placeholder.com/300x200/FFA500/FFFFFF?text=JavaScript",
    rating: 4.8,
    studentsEnrolled: 2100,
  },
  {
    title: "UI/UX Design Principles",
    description: "Learn essential design principles for creating beautiful and user-friendly interfaces.",
    instructor: "Mike Johnson",
    price: 59.99,
    duration: "10 hours",
    category: "Design",
    image: "https://via.placeholder.com/300x200/FFA500/FFFFFF?text=UI+UX",
    rating: 4.6,
    studentsEnrolled: 890,
  },
  {
    title: "Node.js Backend Development",
    description: "Build scalable backend applications with Node.js, Express, and MongoDB.",
    instructor: "Sarah Wilson",
    price: 69.99,
    duration: "15 hours",
    category: "Backend Development",
    image: "https://via.placeholder.com/300x200/FFA500/FFFFFF?text=Node.js",
    rating: 4.7,
    studentsEnrolled: 1650,
  },
  {
    title: "Python for Data Science",
    description: "Learn Python programming for data analysis, visualization, and machine learning.",
    instructor: "David Brown",
    price: 89.99,
    duration: "20 hours",
    category: "Data Science",
    image: "https://via.placeholder.com/300x200/FFA500/FFFFFF?text=Python",
    rating: 4.9,
    studentsEnrolled: 3200,
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/online_courses');

    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');

    // Insert sample courses
    const courses = await Course.insertMany(sampleCourses);
    console.log(`Seeded ${courses.length} courses successfully`);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedDatabase();
