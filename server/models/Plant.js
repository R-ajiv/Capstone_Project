const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
    botanical_name: {
        type: String,
        required: true,
        unique: true
    },
    common_names: {
        type: String,
        required: true
    },
    habitat: {
        type: String,
        required: true
    },
    medicinal_uses: {
        type: String,
        required: true
    },
    cultivation_methods: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    plantImage: {
        type: String,
        required: true
    },
    category: [{
        type: String,
        required: true
    }],
    threeDModel: {
        type: String,
        required: true
    },
    parts_used: [{
        type: String,
        enum: ['roots', 'leaves', 'flowers', 'seeds', 'bark', 'fruits', 'whole plant', 'stem', 'rhizome', 'bulb']
    }],
    benefits: [{
        type: String
    }],
    geographical_availability: [{
        type: String
    }],
    ayush_system: {
        type: String,
        enum: ['Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'Yoga & Naturopathy'],
        default: 'Ayurveda'
    },
    region: {
        type: String,
        enum: ['Tropical', 'Subtropical', 'Temperate', 'Arid', 'Alpine', 'Coastal', 'Mediterranean']
    },
    type: {
        type: String,
        enum: ['Herb', 'Shrub', 'Tree', 'Climber', 'Creeper', 'Aquatic']
    }
}, {
    timestamps: true
});

const PlantModel = mongoose.model('Plant', plantSchema);
module.exports = PlantModel;