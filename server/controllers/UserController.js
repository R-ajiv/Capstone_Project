const mongoose = require('mongoose');
const express = require('express');
const bcrypt = require('bcryptjs');
const { z } = require('zod');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const app = express();
app.use(express.json());
dotenv.config();
const BCRYPT_SALT = bcrypt.genSaltSync(10);

exports.userSignup = async (req, res) => {
    const { username, name, email, password } = req.body;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*d)(?=.*[@$!%*?&])[A-Za-zd@$!%*?&]{6,}$/;

    try {
        const validationSchema = z.object({
            name: z.string().min(3, "Name is required"),
            email: z.string().email("Invalid email address"),
            username: z.string().min(3, "Username is required"),
            password: z.string().min(6, "Password must be at least 6 characters long")
        })

        const validationResult = validationSchema.safeParse({
            username,
            name,
            email,
            password
        });

        if (!validationResult.success) {
            return res.status(400).json({ error: validationResult.error.errors });
        }

        const { username: validUsername, name: validName, email: validEmail, password: validPassword } = validationResult.data;

        const hashedPassword = await bcrypt.hash(validPassword, BCRYPT_SALT);

        const user = await User.create({
            user_info: {
                username: validUsername,
                email: validEmail,
                name: validName,
                password: hashedPassword,
            }
        })

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

        res.status(201).json({ message: 'Signup successful', token: token });
    } catch (e) {
        if (e) throw e;
        res.status(500).json({ error: e.message });
    }
};

exports.userSignin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ 'user_info.email': email });

        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.user_info.password);

        if (!isPasswordValid) {
            return res.status(400).json({ error: 'Invalid password' });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

        res.status(200).json({ message: 'Signin successful', token: token });
    } catch (e) {
        if (e) throw e;
        res.status(500).json({ error: e.message });
    }
}

exports.addBookmark = async (req, res) => {
    const { plant_id } = req.body;
    const userId = req.userId;

    try {
        const user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        user.bookmarks.push({ plant_id });

        await user.save();

        res.status(200).json({ message: 'Bookmark added successfully' });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

exports.addNote = async (req, res) => {
    const { plant_id, note_text } = req.body;
    const userId = req.userId;

    try {
        const user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        user.notes.push({ plant_id, note_text });

        await user.save();

        res.status(200).json({ message: 'Note added successfully' });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

exports.getBookmarks = async (req, res) => {
    const userId = req.userId;

    try {
        const user = await User.findById(userId).populate('bookmarks.plant_id');

        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        res.status(200).json({ bookmarks: user.bookmarks });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.getProfile = async (req, res) => {
    const userId = req.userId;

    try {
        const user = await User.findById(userId).select('-user_info.password');
        const {bookmarks} = await User.findById(userId).populate({
            path: 'bookmarks.plant_id',
            select: 'botanical_name common_names plantImage'
        });
        const {notes} = await User.findById(userId).populate({
            path: 'notes.plant_id',
            select: 'botanical_name common_names plantImage'
        });
        // .populate('bookmarks.plant_id');

        const data = {user_info: user.user_info, bookmarks, notes};

        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        res.status(200).json({ profile: data });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.promoteToAdmin = async (req, res) => {
    const { email, secretKey } = req.body;

    // Add a secret key for security (set this in your .env file)
    const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'your-super-secret-admin-key-2024';

    if (secretKey !== ADMIN_SECRET) {
        return res.status(403).json({ error: 'Invalid secret key' });
    }

    try {
        const user = await User.findOneAndUpdate(
            { 'user_info.email': email },
            { $set: { 'user_info.role': 'admin' } },
            { new: true }
        ).select('-user_info.password');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json({ 
            message: 'User promoted to admin successfully', 
            user: user.user_info 
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};