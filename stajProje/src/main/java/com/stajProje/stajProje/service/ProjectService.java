package com.stajProje.stajProje.service;


import com.stajProje.stajProje.Employee;
import com.stajProje.stajProje.Project;
import com.stajProje.stajProje.ProjectStatus;
import com.stajProje.stajProje.repo.EmployeeRepository;
import com.stajProje.stajProje.repo.ProjectRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service//Genellikle iş mantığı (business logic) burada yazılır.
public class ProjectService {

    private final ProjectRepository projectRepository;
    //Spring Boot, bu sınıfı oluştururken ProjectRepository'yi otomatik olarak constructor ile enjekte eder.
    //Yani şu yapı kullanılmış: Constructor-based Dependency Injection
    //Böylece bu service sınıfı, veritabanıyla etkileşim kurmak için repository’ye ulaşabilir.


    private final EmployeeRepository employeeRepository;

    public ProjectService(ProjectRepository projectRepository,EmployeeRepository employeeRepository){
        this.projectRepository=projectRepository;
        this.employeeRepository=employeeRepository;
    }



    /*@Transactional
    public Project assignEmployeeToProject(Long projectId, Long employeeId){
        Project project=projectRepository.findById(projectId).orElseThrow(() -> new RuntimeException("Project not found with id: " + projectId));
        Employee employee=employeeRepository.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        project.getEmployees().add(employee);
        employeeRepository.save(employee);
        return projectRepository.save(project);
    }*/



    public Project assignEmployeeToProject(Long projectId, Long employeeId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found with id: " + projectId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        project.getEmployees().add(employee);

        if (project.getStatus() == ProjectStatus.YENI) {
            project.setStatus(ProjectStatus.DEVAM_EDIYOR);
        }

        return projectRepository.save(project);
    }











    public List<Project> getProjectsByEmployee(Long employeeId) {
        return projectRepository.findByEmployees_Id(employeeId);
    }



    public Set<Employee> getEmployeesFromSameProject(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        List<Project> projects = projectRepository.findByEmployees_Id(employeeId);

        for (Project project : projects) {
            // Kendisi dışında en az bir çalışan varsa
            if (project.getEmployees().size() > 1) {
                return project.getEmployees();
            }
        }

        return new HashSet<>();
    }



    public Set<Employee> getEmployeesFromThisProject(Long projectId){
        Project project=projectRepository.findById(projectId).orElseThrow(() -> new RuntimeException("Project not found with id: " + projectId));

        return project.getEmployees();
    }









    @Transactional
    public Project removeEmployeeFromProject(Long projectId, Long employeeId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found with id: " + projectId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        project.getEmployees().remove(employee);

        if (project.getEmployees().isEmpty()){
            project.setStatus(ProjectStatus.YENI);
        }
        employeeRepository.save(employee);


        return projectRepository.save(project);
    }





    public Project addProject(Project project) {
        Optional<Project> existingProject = projectRepository.findByName(project.getName());
        if (existingProject.isPresent()) {
            throw new IllegalArgumentException("Aynı isimde bir proje zaten mevcut.");
        }
        return projectRepository.save(project);
    }


    public List<Project> getAllProjects(){ //**
        return projectRepository.findAll();
    }


    public Project updateProject(Project project){
        return projectRepository.save(project);
    }




    public void deleteProject(Long id){ //**
        projectRepository.deleteById(id);
    }

    public Optional<Project> getProjectsByName(String name){
        return projectRepository.findByName(name);
    }

    public List<Project> getProjectsByStatus(ProjectStatus status){
        return projectRepository.findByStatus(status);
    }

    public Project getProjectById(Long id) { //**
        return projectRepository.findById(id).orElseThrow(() -> new RuntimeException("Project not found"));
    }








}

// Neden Service Katmanı Kullanılır?
//Controller doğrudan Repository yerine Service'e ulaşır.
//Böylece iş mantığı ayrıştırılır, kod daha temiz ve test edilebilir olur.
//Gerektiğinde ProjectService içine validasyon, loglama, hata yönetimi eklenebilir.

