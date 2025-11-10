import express from 'express';
import {
  createCar,
  deleteCar,
  getCars,
  getCarsById,
  updateCar
} from '../controllers/carController.js';
import { uploads } from '../middlewares/uploads.js';

const carRouter = express.Router();

// ✅ Get all cars
carRouter.get('/', getCars);

// ✅ Get a single car by ID
carRouter.get('/:id', getCarsById);

// ✅ Create a new car (POST)
carRouter.post('/', uploads.single('image'), createCar);

// ✅ Update a car by ID
carRouter.put('/:id', uploads.single('image'), updateCar);

// ✅ Delete a car by ID
carRouter.delete('/:id', deleteCar);

export default carRouter;
