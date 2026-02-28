const studentsData = require('../models/studentsData');

// Get all students
exports.getAllStudents = (req, res) => {
  try {
    const students = studentsData.getAllStudents();
    res.status(200).json({
      success: true,
      message: 'Students retrieved successfully',
      data: students,
      count: students.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving students',
      error: error.message
    });
  }
};

// Get a single student by ID
exports.getStudentById = (req, res) => {
  try {
    const { id } = req.params;
    const student = studentsData.getStudentById(id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Student retrieved successfully',
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving student',
      error: error.message
    });
  }
};

// Add a new student
exports.addStudent = (req, res) => {
  try {
    const { name, email, enrollmentNumber, department, semester } = req.body;
    
    // Validation
    if (!name || !email || !enrollmentNumber || !department || !semester) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: name, email, enrollmentNumber, department, semester'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }
    
    const newStudent = studentsData.addStudent({
      name,
      email,
      enrollmentNumber,
      department,
      semester
    });
    
    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: newStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding student',
      error: error.message
    });
  }
};

// Update a student
exports.updateStudent = (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Email validation if email is being updated
    if (updateData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(updateData.email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format'
        });
      }
    }
    
    const updatedStudent = studentsData.updateStudent(id, updateData);
    
    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: updatedStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    });
  }
};

// Delete a student
exports.deleteStudent = (req, res) => {
  try {
    const { id } = req.params;
    const deletedStudent = studentsData.deleteStudent(id);
    
    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: deletedStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    });
  }
};

// Get students by department
exports.getStudentsByDepartment = (req, res) => {
  try {
    const { department } = req.query;
    
    if (!department) {
      return res.status(400).json({
        success: false,
        message: 'Department parameter is required'
      });
    }
    
    const students = studentsData.getStudentsByDepartment(department);
    
    res.status(200).json({
      success: true,
      message: `Students in ${department} retrieved successfully`,
      data: students,
      count: students.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving students by department',
      error: error.message
    });
  }
};
