const express = require("express");
const router = express.Router();
const Car = require("../models/Car");

// Get all cars
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch cars" });
  }
});

// Get car by ID
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    res.json(car);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch car" });
  }
});

// Create new car
router.post("/", async (req, res) => {
  try {
    const carData = {
      ...req.body,
      updatedAt: new Date()
    };
    const car = new Car(carData);
    await car.save();
    res.status(201).json({ message: "Car created successfully", car });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create car" });
  }
});

// Update car
router.put("/:id", async (req, res) => {
  try {
    const carData = {
      ...req.body,
      updatedAt: new Date()
    };
    const car = await Car.findByIdAndUpdate(
      req.params.id,
      carData,
      { new: true, runValidators: true }
    );
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    res.json({ message: "Car updated successfully", car });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update car" });
  }
});

// Delete car
router.delete("/:id", async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    res.json({ message: "Car deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete car" });
  }
});

// Toggle car availability
router.patch("/:id/availability", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }
    car.available = !car.available;
    car.updatedAt = new Date();
    await car.save();
    res.json({ message: `Car ${car.available ? 'activated' : 'deactivated'} successfully`, car });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update car availability" });
  }
});

module.exports = router;
