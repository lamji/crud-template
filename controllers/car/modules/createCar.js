const Car = require('../../../models/car');

// @desc    Create a new car
// @route   POST /api/cars
// @access  Private
exports.createCar = async (req, res) => {
  try {
    const carData = req.body;
    
    // Create new car
    const car = new Car(carData);
    await car.save();
    
    res.status(201).json({
      success: true,
      data: car,
      message: 'Car created successfully'
    });
  } catch (error) {
    console.error('Error creating car:', error);
    
    if (error.code === 11000) {
      // Duplicate key error (car ID already exists)
      return res.status(400).json({
        success: false,
        message: 'Car ID already exists'
      });
    }
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating car',
      error: error.message
    });
  }
};
