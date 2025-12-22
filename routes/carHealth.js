const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const auth = require('../middleware/auth');

// @route   GET /api/cars/:id/health
// @desc    Get car health data
// @access  Private
router.get('/:id/health', auth, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // In a real app, this would be connected to actual vehicle telemetry
    // For demo purposes, we'll simulate some realistic data
    const now = new Date();
    const healthData = {
      ...car.toObject(),
      // Simulate some realistic fluctuations in health data
      healthStatus: {
        engine: getRandomHealthStatus(car.healthStatus.engine),
        tires: getRandomHealthStatus(car.healthStatus.tires),
        battery: getRandomHealthStatus(car.healthStatus.battery),
        lastCheck: now
      },
      // Simulate fuel consumption (1-3% per request)
      fuelLevel: Math.max(0, Math.min(100, car.fuelLevel - (Math.random() * 2 + 1))),
      // Simulate mileage increase (5-15km per request)
      currentMileage: car.currentMileage + Math.floor(Math.random() * 10) + 5,
      // Update last check time
      lastUpdated: now
    };

    // If fuel is critically low, set a warning
    if (healthData.fuelLevel < 10) {
      healthData.healthStatus.engine = 'warning';
    }

    // If maintenance is due soon (within 7 days), set a warning
    const daysToMaintenance = Math.ceil((car.nextMaintenance - now) / (1000 * 60 * 60 * 24));
    if (daysToMaintenance <= 7) {
      healthData.healthStatus.engine = 'needs_maintenance';
    }

    // Save the updated data (in a real app, this would be updated by IoT devices)
    await Car.findByIdAndUpdate(req.params.id, healthData);

    res.json(healthData);
  } catch (err) {
    console.error('Error fetching car health data:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper function to simulate minor health status changes
function getRandomHealthStatus(currentStatus) {
  const statuses = ['excellent', 'good', 'needs_maintenance', 'warning'];
  const currentIndex = statuses.indexOf(currentStatus);
  
  // 70% chance to stay the same, 20% to improve, 10% to get worse
  const rand = Math.random();
  if (rand < 0.7) return currentStatus;
  if (rand < 0.9) {
    // Get better (but not beyond 'excellent')
    return statuses[Math.max(0, currentIndex - 1)] || currentStatus;
  } else {
    // Get worse (but not beyond 'warning')
    return statuses[Math.min(statuses.length - 1, currentIndex + 1)] || currentStatus;
  }
}

// @route   POST /api/cars/:id/request-service
// @desc    Request maintenance service
// @access  Private
router.post('/:id/request-service', auth, async (req, res) => {
  try {
    const { serviceType, description } = req.body;
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // In a real app, this would create a service request
    // and notify the service team
    const serviceRequest = {
      serviceType,
      description,
      requestedBy: req.user.id,
      car: car._id,
      status: 'pending',
      createdAt: new Date()
    };

    // Here you would typically save to a ServiceRequest model
    // await ServiceRequest.create(serviceRequest);

    // For demo, we'll just return the would-be service request
    res.json({
      message: 'Service request submitted successfully',
      serviceRequest: {
        ...serviceRequest,
        car: {
          _id: car._id,
          name: car.name,
          licensePlate: car.licensePlate
        },
        user: {
          _id: req.user.id,
          name: req.user.name,
          email: req.user.email
        }
      }
    });
  } catch (err) {
    console.error('Error creating service request:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/cars/:id/emergency
// @desc    Request emergency assistance
// @access  Private
router.post('/:id/emergency', auth, async (req, res) => {
  try {
    const { emergencyType, location, description } = req.body;
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // In a real app, this would trigger emergency services
    // and notify the nearest service provider
    const emergencyRequest = {
      emergencyType,
      location: location || 'Current location',
      description,
      user: req.user.id,
      car: car._id,
      status: 'dispatched',
      createdAt: new Date(),
      estimatedArrival: new Date(Date.now() + 30 * 60 * 1000) // 30 minutes from now
    };

    // Here you would typically save to an EmergencyRequest model
    // await EmergencyRequest.create(emergencyRequest);

    // For demo, we'll just return the would-be emergency request
    res.json({
      message: 'Emergency assistance has been dispatched',
      emergencyRequest: {
        ...emergencyRequest,
        car: {
          _id: car._id,
          name: car.name,
          licensePlate: car.licensePlate,
          color: car.color
        },
        user: {
          _id: req.user.id,
          name: req.user.name,
          phone: req.user.phone
        }
      }
    });
  } catch (err) {
    console.error('Error handling emergency request:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
