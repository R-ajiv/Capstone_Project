const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    quiz_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
        required: true
    },
    answers: [
        {
            question_index: {
                type: Number,
                required: true
            },
            selected_answer: {
                type: Number,
                required: true
            },
            is_correct: {
                type: Boolean,
                required: true
            }
        }
    ],
    score: {
        type: Number,
        required: true
    },
    total_questions: {
        type: Number,
        required: true
    },
    percentage: {
        type: Number,
        required: true
    },
    time_taken: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

const QuizResultModel = mongoose.model('QuizResult', quizResultSchema);
module.exports = QuizResultModel;

