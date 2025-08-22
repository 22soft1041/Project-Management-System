package com.stajProje.stajProje.repo;


import com.stajProje.stajProje.Employee;
import com.stajProje.stajProje.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee,Long> {
    Optional<Employee> findById(Long id);
    Optional<Employee> findByUsername(String username);
    boolean existsByUsername(String username);


}
