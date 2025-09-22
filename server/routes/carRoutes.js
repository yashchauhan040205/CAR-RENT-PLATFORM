import express from 'express';
import { 
  getAllCars, 
  getCarById, 
  createCar, 
  updateCar, 
  deleteCar,
  getCarsByOwner
} from '../controllers/carController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllCars);
router.get('/:id', getCarById);

// Protected routes
router.post('/', protect, createCar);
router.put('/:id', protect, updateCar);
router.delete('/:id', protect, deleteCar);
router.get('/owner/cars', protect, getCarsByOwner);

export default router;
