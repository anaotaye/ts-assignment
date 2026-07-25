import studentData from "../data/students.json" with { type: "json" };

const { students } = studentData;

// validation helper function
const validateStudent = (student) => {
  if (!student.name || typeof student.name !== "string") {
    return { valid: false, message: "Invalid or missing name" };
  }
  if (!student.age || typeof student.age !== "number" || student.age <= 0) {
    return { valid: false, message: "Invalid or missing age" };
  }
  if (!student.course || typeof student.course !== "string") {
    return { valid: false, message: "Invalid or missing course" };
  }
  if (!student.level || typeof student.level !== "string") {
    return { valid: false, message: "Invalid or missing level" };
  }
  return { valid: true };
};

//  get all students
export const getAllStudents = (req, res) => {
  res.status(200).json(students);
};

// create a new student
export const createStudent = (req, res) => {
  const { name, age, course, level } = req.body;
  const newStudent = { id: students.length + 1, name, age, course, level };

  const validationResult = validateStudent(newStudent);

  if (!validationResult.valid) {
    return res.status(400).json({ error: validationResult.message });
  }

  students.push(newStudent);
  res.status(201).json(newStudent);
};

// get a student by id
export const getStudentById = (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  res.status(200).json(student);
};

// update a student by id
export const updateStudentById = (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((s) => s.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  const updatedStudent = {
    ...students[studentIndex],
    ...req.body,
  };

  const validationResult = validateStudent(updatedStudent);

  if (!validationResult.valid) {
    return res.status(400).json({ error: validationResult.message });
  }

  students[studentIndex] = updatedStudent;
  res.status(200).json(updatedStudent);
};

// delete a student by id
export const deleteStudentById = (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex((s) => s.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  students.splice(studentIndex, 1);
  res.status(200).json({ message: "Student deleted successfully" });
};
