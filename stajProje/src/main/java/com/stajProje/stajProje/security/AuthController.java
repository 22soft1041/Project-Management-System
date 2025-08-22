package com.stajProje.stajProje.security;


import com.stajProje.stajProje.Employee;
import com.stajProje.stajProje.repo.EmployeeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*") // Frontend 3001 portu için izin ver
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(AuthenticationManager authenticationManager,
                          CustomUserDetailsService userDetailsService,
                          JwtUtil jwtUtil,
                          EmployeeRepository employeeRepository,
                          PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtUtil = jwtUtil;
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
    }


    /*@PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            Employee employee = employeeRepository.findByUsername(request.getUsername())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));

            if (!passwordEncoder.matches(request.getPassword(), employee.getPassword())) {
                return ResponseEntity.status(401).body("Yanlış şifre");
            }

            // Rolü de token’a ekliyoruz
            String token = jwtUtil.generateToken(employee.getUsername(), employee.getRole());

            return ResponseEntity.ok(Map.of("token", token));
        } catch (UsernameNotFoundException e) {
            return ResponseEntity.status(401).body("Kullanıcı bulunamadı");
        }
    }*/


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            Employee employee = employeeRepository.findByUsername(request.getUsername())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));

            if (!passwordEncoder.matches(request.getPassword(), employee.getPassword())) {
                return ResponseEntity.status(401).body("Yanlış şifre");
            }

            String token = jwtUtil.generateToken(employee.getUsername(), employee.getRole());

            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "id", employee.getId(),
                    "role", employee.getRole(),
                    "username", employee.getUsername()
            ));
        } catch (UsernameNotFoundException e) {
            return ResponseEntity.status(401).body("Kullanıcı bulunamadı");
        }
    }




    // Basit register (isteğe bağlı)
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Employee employee) {
        if(employeeRepository.findByUsername(employee.getUsername()).isPresent()){
            return ResponseEntity.badRequest().body("Kullanıcı adı zaten mevcut");
        }

        // Şifreyi hashle
        employee.setPassword(passwordEncoder.encode(employee.getPassword()));

        employeeRepository.save(employee);
        return ResponseEntity.ok("Kullanıcı oluşturuldu");
    }
}

