const Car = require('../../../models/car');

// @desc    Get car by ID
// @route   GET /api/cars/:id
// @access  Public
exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findOne({ id: req.params.id, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: car
    });
  } catch (error) {
    console.error('Error getting car:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving car',
      error: error.message
    });
  }
};

// @desc    Get car by MongoDB ObjectId
// @route   GET /api/cars/mongo/:id
// @access  Private
exports.getCarByMongoId = async (req, res) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: car
    });
  } catch (error) {
    console.error('Error getting car by MongoDB ID:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid car ID'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error retrieving car',
      error: error.message
    });
  }
};
