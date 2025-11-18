const mongoose = require('mongoose');
const express = require('express');
const bcrypt = require('bcryptjs');
const {z} = require('zod');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const Plant = require('../models/Plant');

const app = express();
app.use(express.json());
dotenv.config();

exports.getPlant = async (req, res) => {
    const {plant_id} = req.params;

    if (!plant_id) {
        return res.status(400).json({error: 'Plant ID is required'});
    }

    try {
        const plant = await Plant.findById(plant_id);

        if (!plant) {
            return res.status(404).json({error: 'Plant not found'});
        }

        res.status(200).json({plant});
    } catch (e) {
        res.status(400).json({error: e.message});
    }
}

exports.getAllPlants = async (req, res) => {
    try {
        const plants = await Plant.find({});
        res.status(200).json({plants: plants});
    } catch (e) {
        res.status(400).json({error: e.message});
    }
}

exports.addPlant = async (req, res) => {
    const {
        botanical_name,
        common_names,
        habitat,
        medicinal_uses,
        cultivation_methods,
        description,
        plantImage,
        category,
        threeDModel,
        parts_used,
        benefits,
        geographical_availability,
        ayush_system,
        region,
        type
    } = req.body;

    try {
        const validationSchema = z.object({
            botanical_name: z.string().min(3, "Botanical name is required"),
            common_names: z.string().min(3, "Common names are required"),
            habitat: z.string().min(3, "Habitat is required"),
            medicinal_uses: z.string().min(3, "Medicinal uses are required"),
            cultivation_methods: z.string().min(3, "Cultivation methods are required"),
            description: z.string().min(3, "Description is required"),
            plantImage: z.string().min(3, "Plant image is required"),
            category: z.array(z.string()).min(1, "Category is required"),
            threeDModel: z.string().min(3, "3D model is required"),
            parts_used: z.array(z.string()).optional(),
            benefits: z.array(z.string()).optional(),
            geographical_availability: z.array(z.string()).optional(),
            ayush_system: z.enum(['Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'Yoga & Naturopathy']).optional(),
            region: z.enum(['Tropical', 'Subtropical', 'Temperate', 'Arid', 'Alpine', 'Coastal', 'Mediterranean']).optional(),
            type: z.enum(['Herb', 'Shrub', 'Tree', 'Climber', 'Creeper', 'Aquatic']).optional()
        })

        const validationResult = validationSchema.safeParse({
            botanical_name,
            common_names,
            habitat,
            medicinal_uses,
            cultivation_methods,
            description,
            plantImage,
            category,
            threeDModel,
            parts_used,
            benefits,
            geographical_availability,
            ayush_system,
            region,
            type
        });

        if (!validationResult.success) {
            return res.status(400).json({error: validationResult.error.errors});
        }

        const validatedData = validationResult.data;

        const plant = await Plant.create(validatedData);

        res.status(201).json({message: 'Plant added successfully', plant});
    } catch (e) {
        res.status(500).json({error: e.message});
    }
}

exports.editPlant = async (req, res) => {
    const {plant_id} = req.params;

    if (!plant_id) {
        return res.status(400).json({error: 'Plant ID is required'});
    }

    const {
        botanical_name,
        common_names,
        habitat,
        medicinal_uses,
        cultivation_methods,
        description,
        plantImage,
        category,
        threeDModel,
        parts_used,
        benefits,
        geographical_availability,
        ayush_system,
        region,
        type
    } = req.body;

    try {
        const validationSchema = z.object({
            botanical_name: z.string().min(3, "Botanical name is required"),
            common_names: z.string().min(3, "Common names are required"),
            habitat: z.string().min(3, "Habitat is required"),
            medicinal_uses: z.string().min(3, "Medicinal uses are required"),
            cultivation_methods: z.string().min(3, "Cultivation methods are required"),
            description: z.string().min(3, "Description is required"),
            plantImage: z.string().min(3, "Plant image is required"),
            category: z.array(z.string()).min(1, "Category is required"),
            threeDModel: z.string().min(3, "3D model is required"),
            parts_used: z.array(z.string()).optional(),
            benefits: z.array(z.string()).optional(),
            geographical_availability: z.array(z.string()).optional(),
            ayush_system: z.enum(['Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'Yoga & Naturopathy']).optional(),
            region: z.enum(['Tropical', 'Subtropical', 'Temperate', 'Arid', 'Alpine', 'Coastal', 'Mediterranean']).optional(),
            type: z.enum(['Herb', 'Shrub', 'Tree', 'Climber', 'Creeper', 'Aquatic']).optional()
        })

        const validationResult = validationSchema.safeParse({
            botanical_name,
            common_names,
            habitat,
            medicinal_uses,
            cultivation_methods,
            description,
            plantImage,
            category,
            threeDModel,
            parts_used,
            benefits,
            geographical_availability,
            ayush_system,
            region,
            type
        });

        if (!validationResult.success) {
            return res.status(400).json({error: validationResult.error.errors});
        }

        const validatedData = validationResult.data;

        const plant = await Plant.findByIdAndUpdate(plant_id, validatedData, { new: true });

        if (!plant) {
            return res.status(404).json({error: 'Plant not found'});
        }

        res.status(200).json({message: 'Plant updated successfully', plant});
    } catch (e) {
        res.status(500).json({error: e.message});
    }
}

exports.deletePlant = async (req, res) => {
    const {plant_id} = req.params;

    if (!plant_id) {
        return res.status(400).json({error: 'Plant ID is required'});
    }

    try {
        const plant = await Plant.findByIdAndDelete(plant_id);

        if (!plant) {
            return res.status(404).json({error: 'Plant not found'});
        }

        res.status(200).json({message: 'Plant deleted'});
    } catch (e) {
        res.status(400).json({error: e.message});
    }
}

exports.searchPlants = async (req, res) => {
    const { query } = req.query;

    try {
        let plants;
        if (!query) {
            plants = await Plant.find({});
        } else {
            plants = await Plant.find({
                $or: [
                    {common_names: {$regex: query, $options: 'i'}},
                    {botanical_name: {$regex: query, $options: 'i'}}
                ]
            });
        }

        if (plants.length === 0) {
            return res.status(404).json({ message: 'No plants found' });
        }

        res.status(200).json({ plants });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

exports.applyFilter = async (req, res) => {
    const { medicinalUse, region, type, ayushSystem } = req.query;

    let query = {};

    if (medicinalUse) {
        query.medicinal_uses = { $regex: medicinalUse, $options: 'i' };
    }

    if (region) {
        query.region = region;
    }

    if (type) {
        query.type = type;
    }

    if (ayushSystem) {
        query.ayush_system = ayushSystem;
    }

    try {
        const plants = await Plant.find(query);

        if (plants.length === 0) {
            return res.status(404).json({ message: 'No plants found' });
        }

        res.status(200).json({ plants });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};