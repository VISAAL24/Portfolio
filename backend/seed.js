const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas for a clean seed..."))
  .catch(err => console.error("Atlas connection error:", err));

const sampleProjects = [
  {
    title: "Movie Recommendation App",
    description: "Movie recommendation web application that suggests films based on user preferences and search behavior. Implements user authentication, personalized recommendations, and dynamic data fetching.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js (MERN)", "JavaScript", "HTML", "CSS", "JWT Authentication"],
    githubLink: "https://github.com/VISAAL24",
    category: "Software"
  },
  {
    title: "Dream Journal App",
    description: "Dream journal application built using the MERN stack to help users record, organize, and reflect on their dreams. Supports secure user authentication, CRUD operations for dream entries, and categorization with timestamps.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js (MERN Stack)", "JavaScript", "JWT Authentication", "HTML", "CSS"],
    githubLink: "https://github.com/VISAAL24",
    category: "Software"
  },
  {
    title: "Smart Agriculture Monitoring System",
    description: "IoT-based smart agriculture system using ESP32 that monitors environmental conditions and detects animal intrusion using ESP32-CAM. The system collects real-time sensor data and sends alerts to farmers via a GSM module.",
    techStack: ["IoT", "Embedded Systems", "ESP32", "ESP32-CAM", "GSM Module", "Sensor Interfacing", "Serial Communication"],
    githubLink: "https://github.com/VISAAL24",
    category: "Hardware/IoT"
  },
  {
    title: "Temperature Automation For Poultry",
    description: "Temperature automation system for poultry farms using the PIC16F877A microcontroller. Implements real-time temperature sensing and automatic control of a heater and cooling fan to maintain optimal environmental conditions.",
    techStack: ["PIC16F877A Microcontroller", "Embedded C", "DHT11 Sensor", "DC Fan", "Heater", "Mist Generator (Cooler)", "LCD Display"],
    githubLink: "https://github.com/VISAAL24",
    category: "Hardware/IoT"
  }
];

const seedDB = async () => {
  try {
    await Project.deleteMany({});
    await Project.insertMany(sampleProjects);
    console.log("Database successfully cleared and re-seeded with pristine text data!");
    process.exit();
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedDB();