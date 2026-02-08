const Car = require('../../../models/car');

// @desc    Update car availability
// @route   PATCH /api/cars/:id/availability
// @access  Private
exports.updateAvailability = async (req, res) => {
  try {
    const { unavailableDates, isAvailableToday } = req.body;
    const carId = req.params.id;
    
    const car = await Car.findOne({ id: carId, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    // Update availability
    if (unavailableDates) {
      car.availability.unavailableDates = unavailableDates;
    }
    
    if (isAvailableToday !== undefined) {
      car.availability.isAvailableToday = isAvailableToday;
    }
    
    await car.save();
    
    res.status(200).json({
      success: true,
      data: car,
      message: 'Car availability updated successfully'
    });
  } catch (error) {
    console.error('Error updating car availability:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating car availability',
      error: error.message
    });
  }
};

// @desc    Add unavailable dates to car
// @route   POST /api/cars/:id/unavailable-dates
// @access  Private
exports.addUnavailableDates = async (req, res) => {
  try {
    const { dates } = req.body;
    const carId = req.params.id;
    
    if (!dates || !Array.isArray(dates)) {
      return res.status(400).json({
        success: false,
        message: 'Dates array is required'
      });
    }
    
    const car = await Car.findOne({ id: carId, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    await car.addUnavailableDates(dates);
    
    res.status(200).json({
      success: true,
      data: car,
      message: 'Unavailable dates added successfully'
    });
  } catch (error) {
    console.error('Error adding unavailable dates:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding unavailable dates',
      error: error.message
    });
  }
};

// @desc    Remove unavailable dates from car
// @route   DELETE /api/cars/:id/unavailable-dates
// @access  Private
exports.removeUnavailableDates = async (req, res) => {
  try {
    const { dates } = req.body;
    const carId = req.params.id;
    
    if (!dates || !Array.isArray(dates)) {
      return res.status(400).json({
        success: false,
        message: 'Dates array is required'
      });
    }
    
    const car = await Car.findOne({ id: carId, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    await car.removeUnavailableDates(dates);
    
    res.status(200).json({
      success: true,
      data: car,
      message: 'Unavailable dates removed successfully'
    });
  } catch (error) {
    console.error('Error removing unavailable dates:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing unavailable dates',
      error: error.message
    });
  }
};

// @desc    Increment car rented count
// @route   PATCH /api/cars/:id/increment-rented
// @access  Private
exports.incrementRentedCount = async (req, res) => {
  try {
    const carId = req.params.id;
    
    const car = await Car.findOne({ id: carId, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    await car.incrementRentedCount();
    
    res.status(200).json({
      success: true,
      data: car,
      message: 'Rented count incremented successfully'
    });
  } catch (error) {
    console.error('Error incrementing rented count:', error);
    res.status(500).json({
      success: false,
      message: 'Error incrementing rented count',
      error: error.message
    });
  }
};

// @desc    Update car rating
// @route   PATCH /api/cars/:id/rating
// @access  Private
exports.updateRating = async (req, res) => {
  try {
    const { rating } = req.body;
    const carId = req.params.id;
    
    if (typeof rating !== 'number' || rating < 0 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be a number between 0 and 5'
      });
    }
    
    const car = await Car.findOne({ id: carId, isActive: true });
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    await car.updateRating(rating);
    
    res.status(200).json({
      success: true,
      data: car,
      message: 'Car rating updated successfully'
    });
  } catch (error) {
    console.error('Error updating car rating:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating car rating',
      error: error.message
    });
  }
};
