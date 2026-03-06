package com.edutrack.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.edutrack.model.Student;
import com.edutrack.repository.StudentRepository;
import com.edutrack.service.StudentService;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/students") //resource name
public class StudentController {
	
	@Autowired
	private StudentService studentService;
	
	@PostMapping
	public Student createStudent(@RequestBody Student student) {
		return studentService.saveStudent(student);
	}
	
	@GetMapping
	public List<Student> getAllStudents(){
		return studentService.getAllStudents();
	}
	
	@GetMapping("/{id}")
	public Student getStudentsById(@PathVariable("id") Long id){
		return studentService.getStudentById(id);
	}
	
	@DeleteMapping("/{id}")
	public String deleteStudent(@PathVariable Long id) {
		 studentService.deleteStudent(id);
		 return "Data Deleted Successfully";
		 
	}
	
	@PutMapping("/{id}")
	public Student updateStudent(
	        @PathVariable Long id,
	        @RequestBody Student student) {

	    return studentService.updateStudent(id, student);
	}

}
