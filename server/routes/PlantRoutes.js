const express = require('express');
const plantController = require('../controllers/PlantController');
const adminMiddleware = require('../middlewares/adminMiddleware');

const router = express.Router();

router.get('/all', plantController.getAllPlants);
router.get('/search', plantController.searchPlants);
router.get('/filter', plantController.applyFilter);
router.get('/:plant_id', plantController.getPlant);
router.post('/add', adminMiddleware, plantController.addPlant);
router.put('/edit/:plant_id', adminMiddleware, plantController.editPlant);
router.delete('/delete/:plant_id', adminMiddleware, plantController.deletePlant);

module.exports = router;