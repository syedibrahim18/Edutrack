package com.edutrack.service;

import java.util.List;
import java.util.Optional;

import com.edutrack.model.Student;

public interface StudentService {
	Student saveStudent(Student student);
	
	List<Student> getAllStudents();
	
	Student getStudentById(Long id);
	
	void deleteStudent(Long id);
	
	Student updateStudent(Long id, Student updatedStudent);
	
}
