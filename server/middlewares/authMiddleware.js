const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const authMiddleware = (req,res,next)=>{
    const token = req.header('auth-token');

    if(!token){ 
        return res.status(401).json({message:'Access Denied'});
    }
    try{
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = verified.userId;
        next();
    }
    catch(e){
        res.status(400).json({message:"Invalid Token"});
    }
}

module.exports = authMiddleware;