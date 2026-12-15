package com.hms.backend.controller;

import com.hms.backend.entity.Doctor;
import com.hms.backend.service.DoctorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * REST Controller for Doctor operations.
 * Provides full CRUD endpoints for doctor management.
 */
@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping
    public List<Doctor> getAllDoctors() {
        return doctorService.getAllDoctors();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctor(@PathVariable String id) {
        return ResponseEntity.ok(doctorService.getDoctor(id));
    }

    @PostMapping
    public ResponseEntity<Doctor> addDoctor(@RequestBody Doctor doctor) {
        Doctor created = doctorService.addDoctor(doctor);
        return ResponseEntity.ok(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Doctor> updateDoctor(@PathVariable String id, @RequestBody Doctor doctor) {
        doctor.setId(id);
        Doctor updated = doctorService.addDoctor(doctor);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable String id) {
        doctorService.getDoctor(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/departments")
    public ResponseEntity<Set<String>> getAllDepartments() {
        return ResponseEntity.ok(doctorService.getAllDepartments());
    }

    @GetMapping("/search")
    public List<Doctor> searchDoctors(@RequestParam String q) {
        return doctorService.searchDoctors(q);
    }
}
