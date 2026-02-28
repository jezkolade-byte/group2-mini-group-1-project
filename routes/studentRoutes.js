const express = require('express');
const studentController = require('../controllers/studentController');

const router = express.Router();

// Route definitions
// GET all students
router.get('/', studentController.getAllStudents);

// GET students by department
router.get('/by-department', studentController.getStudentsByDepartment);

// GET a single student by ID
router.get('/:id', studentController.getStudentById);

// POST a new student (Create)
router.post('/', studentController.addStudent);

// PUT update a student (Update)
router.put('/:id', studentController.updateStudent);

// DELETE a student (Delete)
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
