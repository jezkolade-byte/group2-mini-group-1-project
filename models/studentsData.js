// In-memory data storage for students
let students = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    enrollmentNumber: 'EN001',
    department: 'Computer Science',
    semester: 4
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    enrollmentNumber: 'EN002',
    department: 'Information Technology',
    semester: 3
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike@example.com',
    enrollmentNumber: 'EN003',
    department: 'Computer Science',
    semester: 2
  }
];

let nextId = 4;

module.exports = {
  getAllStudents: () => students,
  
  getStudentById: (id) => {
    return students.find(student => student.id == id);
  },
  
  addStudent: (studentData) => {
    const newStudent = {
      id: nextId++,
      ...studentData
    };
    students.push(newStudent);
    return newStudent;
  },
  
  updateStudent: (id, studentData) => {
    const index = students.findIndex(student => student.id == id);
    if (index !== -1) {
      students[index] = { ...students[index], ...studentData, id };
      return students[index];
    }
    return null;
  },
  
  deleteStudent: (id) => {
    const index = students.findIndex(student => student.id == id);
    if (index !== -1) {
      const deletedStudent = students[index];
      students.splice(index, 1);
      return deletedStudent;
    }
    return null;
  },
  
  getStudentsByDepartment: (department) => {
    return students.filter(student => student.department === department);
  }
};
