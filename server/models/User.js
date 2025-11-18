const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    user_info: {
        username: {
            type: String,
            required: true,
            minlength: [3, 'Username should not be less than 3'],
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        name: {
            type: String,
            required: true,
            minlength: [3, 'Name should not be less than 3'],
        },
        password: {
            type: String,
            required: true,
            minlength: [6, 'Password should not be less than 6'],
        },
        profile_img: {
            type: String,
            default: () => {
                return `https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png?20150327203541`
            }
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        }
    },
    bookmarks: [
        {
            plant_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Plant',
            }
        }
    ],
    notes: [
        {
            plant_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Plant',
            },
            note_text: {
                type: String,
            },
        }
    ],
    quizProgress: [
        {
            quiz_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Quiz',
            },
            score: {
                type: Number,
            },
            total_questions: {
                type: Number,
            },
            attempted_at: {
                type: Date,
                default: Date.now
            }
        }
    ]
},
    {
        timestamps: true,
    })

const UserModel = mongoose.model('User', UserSchema);
module.exports = UserModel; 