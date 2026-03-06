package com.edutrack.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

import com.edutrack.exception.StudentNotFoundException;
import com.edutrack.model.Student;
import com.edutrack.repository.StudentRepository;

@Service
public class StudentServiceImpl implements StudentService{
	@Autowired
	private StudentRepository studentRepository;
	
	@Override
	public Student saveStudent(Student student) {
		student.setCreatedAt(LocalDateTime.now());
		return studentRepository.save(student);
	}

	@Override
	public List<Student> getAllStudents() {
		return studentRepository.findAll();
	}

	@Override
	public Student getStudentById(Long id) {
		return studentRepository.findById(id)
				.orElseThrow(()-> new StudentNotFoundException("Student not Found with Id: "+ id));	
	}

	@Override
	public void deleteStudent(Long id) {
		if(!studentRepository.existsById(id)) {
			throw new StudentNotFoundException("Student Not found with id: "+id);
		}
		studentRepository.deleteById(id);
	}

	@Override
	public Student updateStudent( Long id, Student updatedStudent) {
		Student existingStudent = studentRepository.findById(id)
				.orElseThrow(()-> new StudentNotFoundException("Student not found with this id: "+id));
		existingStudent.setName(updatedStudent.getName());
		existingStudent.setEmail(updatedStudent.getEmail());
		existingStudent.setPhone(updatedStudent.getPhone());
		existingStudent.setCourse(updatedStudent.getCourse());
		existingStudent.setAddress(updatedStudent.getAddress());
		
		return studentRepository.save(existingStudent);
	}
	

}
