const express = require('express');
const userController = require('../controllers/UserController');
const app = express();
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/signup', userController.userSignup);
router.post('/signin', userController.userSignin);
router.post('/user/addBookmark', authMiddleware, userController.addBookmark);
router.post('/user/addNote', authMiddleware, userController.addNote);
router.get('/user/getBookmarks', authMiddleware, userController.getBookmarks);
router.get('/user/profile', authMiddleware, userController.getProfile);
router.post('/user/promote-admin', userController.promoteToAdmin);

module.exports = router;