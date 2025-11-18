const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

const adminMiddleware = async (req, res, next) => {
    const token = req.header('auth-token');

    if (!token) {
        return res.status(401).json({ message: 'Access Denied' });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = verified.userId;

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.user_info.role !== 'admin') {
            return res.status(403).json({ message: 'Access Denied. Admin only.' });
        }

        next();
    } catch (e) {
        res.status(400).json({ message: "Invalid Token" });
    }
}

module.exports = adminMiddleware;

