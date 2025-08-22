package com.stajProje.stajProje.controller;

import com.stajProje.stajProje.Employee;
import com.stajProje.stajProje.repo.EmployeeRepository;
import com.stajProje.stajProje.service.EmployeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {
    private final EmployeeService employeeService;
    private final EmployeeRepository employeeRepository;

    EmployeeController(EmployeeService employeeService, EmployeeRepository employeeRepository){
        this.employeeService=employeeService;
        this.employeeRepository=employeeRepository;
    }

   /* @PostMapping
    public Employee createEmployee(@RequestBody Employee employee){ //**
        return employeeService.createEmployee(employee);
    }*/


    @PostMapping
    public ResponseEntity<?> createEmployee(@RequestBody Employee employee) {
        try {
            Employee savedEmployee = employeeService.createEmployee(employee);
            return ResponseEntity.ok(savedEmployee);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }









    @GetMapping
    public List<Employee> getAllEmployees(){ //**
        return employeeService.getAllEmployees();
    }

    @GetMapping("/{id}") //**
    public Employee getEmployee(@PathVariable Long id){
        return employeeService.getEmployeeById(id).orElseThrow();
    }

    @DeleteMapping("/{id}") //**
    public void deleteEmployee(@PathVariable Long id){
        employeeService.deleteEmployee(id);
    }

    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employee){
        return employeeService.updateEmployee(employee);
    }

    @GetMapping("/byUsername/{username}")
    public Employee getEmployeeByUsername(@PathVariable String username) {
        return employeeService.getEmployeeByUsername(username)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

}
