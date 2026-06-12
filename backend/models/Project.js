const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    techStack: [String],
    githubLink: { type: String },
    category: { type: String, enum: ['Software', 'Hardware/IoT'] }
});

// This targets your exact 'Visaal_24' collection in Atlas
module.exports = mongoose.model('Project', ProjectSchema, 'Visaal_24');