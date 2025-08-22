package com.stajProje.stajProje.service;

import com.stajProje.stajProje.Employee;
import com.stajProje.stajProje.Project;
import com.stajProje.stajProje.repo.EmployeeRepository;
import com.stajProje.stajProje.repo.ProjectRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;  // ekledik
    private final ProjectRepository projectRepository;

    public EmployeeService(EmployeeRepository employeeRepository, PasswordEncoder passwordEncoder,ProjectRepository projectRepository) {
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
        this.projectRepository=projectRepository;
    }













     public Employee createEmployee(Employee employee){
        // Şifreyi encode et
         if(employeeRepository.existsByUsername(employee.getUsername())){
             throw new IllegalArgumentException("Bu kullanıcı adı zaten mevcut!");
         }
        employee.setPassword(passwordEncoder.encode(employee.getPassword()));
        return employeeRepository.save(employee);
    }








    public List<Employee> getAllEmployees(){ //**
        return employeeRepository.findAll();
    }

    public Optional<Employee> getEmployeeById(Long id){
        return employeeRepository.findById(id);
    }

    public Optional<Employee> getEmployeeByUsername(String username) {
        return employeeRepository.findByUsername(username);
    }



    public void deleteEmployee(Long id){ //**
        Employee employee=employeeRepository.findById(id).orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));

        List<Project> projects=projectRepository.findAll();

        for (Project project: projects){
            if (project.getEmployees().contains(employee)){
                project.getEmployees().remove(employee);
                projectRepository.save(project);
            }
        }


        employeeRepository.deleteById(id);
    }

    public Employee updateEmployee(Employee employee){

        if (employee.getPassword() != null) {
            employee.setPassword(passwordEncoder.encode(employee.getPassword()));
        }

        return employeeRepository.save(employee);
    }



}
