package com.stajProje.stajProje.controller;
import com.stajProje.stajProje.Employee;
import com.stajProje.stajProje.Project;
import com.stajProje.stajProje.repo.EmployeeRepository;
import com.stajProje.stajProje.repo.ProjectRepository;
import com.stajProje.stajProje.service.ProjectService;
import com.stajProje.stajProje.ProjectStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/projects")
@CrossOrigin(origins = "*")
public class ProjectController {
    private final ProjectService projectService;
    private final ProjectRepository projectRepository;
    private final EmployeeRepository employeeRepository;



    @Autowired
    public ProjectController(ProjectService projectService,ProjectRepository projectRepository, EmployeeRepository employeeRepository){
        this.projectService=projectService;
        this.projectRepository=projectRepository;
        this.employeeRepository=employeeRepository;
    }

    @PostMapping("/{projectId}/assign/{employeeId}")
    public ResponseEntity<Project> assignEmployeeToProject(
            @PathVariable Long projectId,
            @PathVariable Long employeeId) {

        Project project=projectRepository.findById(projectId).orElseThrow(() -> new RuntimeException("Project not found with id: " + projectId));
        Employee employee=employeeRepository.findById(employeeId).orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));

        if (project.getEmployees().contains(employee)){
            throw new RuntimeException("Bu çalışan zaten bu projeye atanmış!");
        }

        Project updatedProject=projectService.assignEmployeeToProject(projectId, employeeId);
        return ResponseEntity.ok(updatedProject);
    }


    @PutMapping("/{projectId}/complete")
    public Project completeProject(@PathVariable Long projectId){
        Project project=projectService.getProjectById(projectId);
        project.setStatus(ProjectStatus.TAMAMLANDI);
        return projectService.updateProject(project);
    }



    @GetMapping("/my-projects/{employeeId}")
    public List<Project> getProjectsByEmployee(@PathVariable Long employeeId) {
        return projectService.getProjectsByEmployee(employeeId);
    }


    @GetMapping("/my-teammates/{employeeId}")
    public Set<Employee> getEmployeesFromMyProject(@PathVariable Long employeeId){
        return projectService.getEmployeesFromSameProject(employeeId);
    }


    @GetMapping("/employeesFromThisProject/{projectId}")
    public Set<Employee> getEmployeesOfThisProject(@PathVariable Long projectId){
        return projectService.getEmployeesFromThisProject(projectId);
    }







    @DeleteMapping("/{projectId}/remove/{employeeId}")
    public ResponseEntity<String> removeEmployeeFromProject(
            @PathVariable Long projectId,
            @PathVariable Long employeeId) {

        Project project = projectService.removeEmployeeFromProject(projectId, employeeId);
        return ResponseEntity.ok("Employee removed from project.");
    }






    @GetMapping
    public List<Project> getAll(){ //**
        return projectService.getAllProjects();
    }


    @GetMapping("/{id}") //**
    public Project getProjectById(@PathVariable Long id) {
        return projectService.getProjectById(id);
    }



    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody Project project) {
        try {
            Project savedProject = projectService.addProject(project);
            return ResponseEntity.ok(savedProject);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    @PutMapping("/{id}")
    public Project update(@PathVariable Long id, @RequestBody Project project){
        project.setId(id);
        return projectService.updateProject(project);
    }

    @DeleteMapping("/{id}") //**
    public void delete(@PathVariable Long id){
        projectService.deleteProject(id);
    }

    @GetMapping("/byName")
    public Optional<Project> getByName(@RequestParam String name){
        return projectService.getProjectsByName(name);
    }


    @GetMapping("/byStatus")
    public List<Project> getByStatus(@RequestParam ProjectStatus status) {
        return projectService.getProjectsByStatus(status);
    }







}

//parametreler:
//@RequestParam: URL'de anahtar-değer çifti ile veri gönderiyorsan.
//@PathVariable:  URL’nin path (yol) kısmından veri alır URL’nin parçası olarak gönderilen veri alınacaksa (özellikle id gibi tanımlayıcılar için)
//@RequestBody: Kullanıcıdan komple bir nesne (JSON olarak) alacaksan
