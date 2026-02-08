const express = require('express');
const router = express.Router();

const {
  createCar,
  getCars,
  getCarById,
  getCarByMongoId,
  updateCar,
  deleteCar,
  hardDeleteCar,
  getCarsByType,
  getCarsByLocation,
  getAvailableCars,
  searchCars,
  updateAvailability,
  addUnavailableDates,
  removeUnavailableDates,
  incrementRentedCount,
  updateRating
} = require('../controllers/car/carController');

const { protect } = require('../middleware/auth');
const {
  validateCreateCar,
  validateUpdateCar,
  validateCarId,
  validateMongoId,
  validateCarQuery,
  validateAvailability,
  validateRating
} = require('../validators/carValidator');

// Public routes (no authentication required)
router.get('/', validateCarQuery, getCars);
router.get('/type/:type', validateCarQuery, getCarsByType);
router.get('/location', validateCarQuery, getCarsByLocation);
router.get('/available', validateCarQuery, getAvailableCars);
router.get('/search', validateCarQuery, searchCars);
router.get('/:id', validateCarId, getCarById);

// Protected routes (authentication required)
router.use(protect); // Apply auth middleware to all routes below

// @route   POST /api/cars
// @desc    Create a new car
// @access  Private
router.post('/', validateCreateCar, createCar);

// @route   GET /api/cars/mongo/:id
// @desc    Get car by MongoDB ObjectId
// @access  Private
router.get('/mongo/:id', validateMongoId, getCarByMongoId);

// @route   PUT /api/cars/:id
// @desc    Update car
// @access  Private
router.put('/:id', validateCarId, validateUpdateCar, updateCar);

// @route   DELETE /api/cars/:id
// @desc    Soft delete car
// @access  Private
router.delete('/:id', validateCarId, deleteCar);

// @route   DELETE /api/cars/:id/hard
// @desc    Hard delete car (permanent)
// @access  Private
router.delete('/:id/hard', validateCarId, hardDeleteCar);

// @route   PATCH /api/cars/:id/availability
// @desc    Update car availability
// @access  Private
router.patch('/:id/availability', validateCarId, validateAvailability, updateAvailability);

// @route   POST /api/cars/:id/unavailable-dates
// @desc    Add unavailable dates to car
// @access  Private
router.post('/:id/unavailable-dates', validateCarId, validateAvailability, addUnavailableDates);

// @route   DELETE /api/cars/:id/unavailable-dates
// @desc    Remove unavailable dates from car
// @access  Private
router.delete('/:id/unavailable-dates', validateCarId, validateAvailability, removeUnavailableDates);

// @route   PATCH /api/cars/:id/increment-rented
// @desc    Increment car rented count
// @access  Private
router.patch('/:id/increment-rented', validateCarId, incrementRentedCount);

// @route   PATCH /api/cars/:id/rating
// @desc    Update car rating
// @access  Private
router.patch('/:id/rating', validateCarId, validateRating, updateRating);

module.exports = router;
