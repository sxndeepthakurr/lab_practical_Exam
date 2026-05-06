const express = require("express");
const router = express.Router();
const Course = require("../models/course");


router.post("/courses", async (req, res) => {
  try {
    const { courseName, trainer, duration, fees } = req.body;

    if (!courseName || !trainer || !duration || !fees) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (duration <= 0 || fees <= 0) {
      return res.status(400).json({ message: "Duration and fees must be greater than 0" });
    }

    const course = new Course(req.body);
    const savedCourse = await course.save();

    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/courses", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/courses/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

router.put("/courses/:id", async (req, res) => {
  try {
    const { duration, fees } = req.body;

    if (duration !== undefined && duration <= 0) {
      return res.status(400).json({ message: "Duration must be greater than 0" });
    }

    if (fees !== undefined && fees <= 0) {
      return res.status(400).json({ message: "Fees must be greater than 0" });
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(updatedCourse);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
});


router.delete("/courses/:id", async (req, res) => {
  try {
    const deletedCourse = await Course.findByIdAndDelete(req.params.id);

    if (!deletedCourse) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
});


router.get("/courses/cheap", async (req, res) => {
  try {
    const courses = await Course.find({ fees: { $lt: 5000 } });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;