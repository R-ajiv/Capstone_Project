const mongoose = require('mongoose');
const { z } = require('zod');
const Quiz = require('../models/Quiz');
const QuizResult = require('../models/QuizResult');
const User = require('../models/User');

exports.getAllQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find({ is_active: true }).select('-questions.correct_answer');
        res.status(200).json({ quizzes });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.getQuizById = async (req, res) => {
    const { quiz_id } = req.params;

    if (!quiz_id) {
        return res.status(400).json({ error: 'Quiz ID is required' });
    }

    try {
        const quiz = await Quiz.findById(quiz_id).select('-questions.correct_answer');

        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }

        res.status(200).json({ quiz });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.createQuiz = async (req, res) => {
    const { title, description, ayush_system, difficulty, questions, time_limit } = req.body;

    try {
        const validationSchema = z.object({
            title: z.string().min(3, "Title is required"),
            description: z.string().min(10, "Description must be at least 10 characters"),
            ayush_system: z.enum(['Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'Yoga & Naturopathy', 'General']).optional(),
            difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
            questions: z.array(z.object({
                question_text: z.string().min(5, "Question text is required"),
                options: z.array(z.string()).length(4, "Must have exactly 4 options"),
                correct_answer: z.number().min(0).max(3),
                explanation: z.string().optional()
            })).min(1, "At least one question is required"),
            time_limit: z.number().optional()
        });

        const validationResult = validationSchema.safeParse({
            title,
            description,
            ayush_system,
            difficulty,
            questions,
            time_limit
        });

        if (!validationResult.success) {
            return res.status(400).json({ error: validationResult.error.errors });
        }

        const quiz = await Quiz.create(validationResult.data);

        res.status(201).json({ message: 'Quiz created successfully', quiz });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.updateQuiz = async (req, res) => {
    const { quiz_id } = req.params;
    const { title, description, ayush_system, difficulty, questions, time_limit, is_active } = req.body;

    if (!quiz_id) {
        return res.status(400).json({ error: 'Quiz ID is required' });
    }

    try {
        const validationSchema = z.object({
            title: z.string().min(3, "Title is required").optional(),
            description: z.string().min(10, "Description must be at least 10 characters").optional(),
            ayush_system: z.enum(['Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'Yoga & Naturopathy', 'General']).optional(),
            difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
            questions: z.array(z.object({
                question_text: z.string().min(5, "Question text is required"),
                options: z.array(z.string()).length(4, "Must have exactly 4 options"),
                correct_answer: z.number().min(0).max(3),
                explanation: z.string().optional()
            })).optional(),
            time_limit: z.number().optional(),
            is_active: z.boolean().optional()
        });

        const validationResult = validationSchema.safeParse({
            title,
            description,
            ayush_system,
            difficulty,
            questions,
            time_limit,
            is_active
        });

        if (!validationResult.success) {
            return res.status(400).json({ error: validationResult.error.errors });
        }

        const quiz = await Quiz.findByIdAndUpdate(quiz_id, validationResult.data, { new: true });

        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }

        res.status(200).json({ message: 'Quiz updated successfully', quiz });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.deleteQuiz = async (req, res) => {
    const { quiz_id } = req.params;

    if (!quiz_id) {
        return res.status(400).json({ error: 'Quiz ID is required' });
    }

    try {
        const quiz = await Quiz.findByIdAndDelete(quiz_id);

        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }

        res.status(200).json({ message: 'Quiz deleted successfully' });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.submitQuiz = async (req, res) => {
    const { quiz_id } = req.params;
    const { answers, time_taken } = req.body;
    const userId = req.userId;

    if (!quiz_id) {
        return res.status(400).json({ error: 'Quiz ID is required' });
    }

    try {
        const validationSchema = z.object({
            answers: z.array(z.object({
                question_index: z.number(),
                selected_answer: z.number().min(0).max(3)
            })),
            time_taken: z.number().min(0)
        });

        const validationResult = validationSchema.safeParse({ answers, time_taken });

        if (!validationResult.success) {
            return res.status(400).json({ error: validationResult.error.errors });
        }

        const quiz = await Quiz.findById(quiz_id);

        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }

        let score = 0;
        const processedAnswers = validationResult.data.answers.map(answer => {
            const question = quiz.questions[answer.question_index];
            const is_correct = question.correct_answer === answer.selected_answer;
            if (is_correct) score++;

            return {
                question_index: answer.question_index,
                selected_answer: answer.selected_answer,
                is_correct
            };
        });

        const total_questions = quiz.questions.length;
        const percentage = (score / total_questions) * 100;

        const quizResult = await QuizResult.create({
            user_id: userId,
            quiz_id,
            answers: processedAnswers,
            score,
            total_questions,
            percentage,
            time_taken: validationResult.data.time_taken
        });

        await User.findByIdAndUpdate(userId, {
            $push: {
                quizProgress: {
                    quiz_id,
                    score,
                    total_questions,
                    attempted_at: new Date()
                }
            }
        });

        res.status(201).json({
            message: 'Quiz submitted successfully',
            result: {
                score,
                total_questions,
                percentage,
                answers: processedAnswers
            }
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.getQuizResults = async (req, res) => {
    const userId = req.userId;

    try {
        const results = await QuizResult.find({ user_id: userId })
            .populate('quiz_id', 'title description difficulty')
            .sort({ createdAt: -1 });

        res.status(200).json({ results });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.getLeaderboard = async (req, res) => {
    const { quiz_id } = req.params;

    try {
        const leaderboard = await QuizResult.find(quiz_id ? { quiz_id } : {})
            .populate('user_id', 'user_info.username user_info.name')
            .sort({ percentage: -1, time_taken: 1 })
            .limit(10);

        res.status(200).json({ leaderboard });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

