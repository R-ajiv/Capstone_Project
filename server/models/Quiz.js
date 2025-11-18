const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    ayush_system: {
        type: String,
        enum: ['Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'Yoga & Naturopathy', 'General'],
        default: 'General'
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Medium'
    },
    questions: [
        {
            question_text: {
                type: String,
                required: true
            },
            options: [
                {
                    type: String,
                    required: true
                }
            ],
            correct_answer: {
                type: Number,
                required: true,
                min: 0,
                max: 3
            },
            explanation: {
                type: String
            }
        }
    ],
    time_limit: {
        type: Number,
        default: 600
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const QuizModel = mongoose.model('Quiz', quizSchema);
module.exports = QuizModel;

