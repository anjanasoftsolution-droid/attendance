const express = require('express');
const Student = require('../models/Student');
const router = express.Router();

// Add Student
router.post('/', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: 'Student added', student });
  } catch (error) {
    res.status(500).json({ message: 'Add failed', error });
  }
});

// Get All Students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Fetch failed', error });
  }
});

// Update Student
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Student updated', student });
  } catch (error) {
    res.status(500).json({ message: 'Update failed', error });
  }
});

// Delete Student
router.delete('/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Delete failed', error });
  }
});

module.exports = router;