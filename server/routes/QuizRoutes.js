const express = require('express');
const quizController = require('../controllers/QuizController');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

const router = express.Router();

router.get('/all', quizController.getAllQuizzes);
router.get('/results', authMiddleware, quizController.getQuizResults);
router.get('/leaderboard/:quiz_id?', quizController.getLeaderboard);
router.get('/:quiz_id', quizController.getQuizById);
router.post('/create', adminMiddleware, quizController.createQuiz);
router.put('/update/:quiz_id', adminMiddleware, quizController.updateQuiz);
router.delete('/delete/:quiz_id', adminMiddleware, quizController.deleteQuiz);
router.post('/submit/:quiz_id', authMiddleware, quizController.submitQuiz);

module.exports = router;

