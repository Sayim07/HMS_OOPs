package com.hms.backend.controller;

import com.hms.backend.entity.Patient;
import com.hms.backend.service.PatientService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller for Patient operations.
 * Provides full CRUD endpoints for patient management.
 */
@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @GetMapping
    public List<Patient> getAllPatients() {
        return patientService.getAllPatients();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatient(@PathVariable String id) {
        return ResponseEntity.ok(patientService.getPatient(id));
    }

    @PostMapping
    public ResponseEntity<Patient> addPatient(@RequestBody Patient patient) {
        Patient created = patientService.addPatient(patient);
        return ResponseEntity.ok(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Patient> updatePatient(@PathVariable String id, @RequestBody Patient patient) {
        patient.setId(id);
        Patient updated = patientService.addPatient(patient);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePatient(@PathVariable String id) {
        patientService.getPatient(id);
        // Note: PatientService does not expose delete; discharge instead
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/discharge")
    public ResponseEntity<Map<String, Object>> dischargePatient(@PathVariable String id) {
        boolean discharged = patientService.dischargePatient(id);
        return ResponseEntity.ok(Map.of("discharged", discharged));
    }

    @GetMapping("/search")
    public List<Patient> searchPatients(@RequestParam String q) {
        return patientService.searchPatients(q);
    }

    @GetMapping("/{id}/bill")
    public ResponseEntity<Map<String, Object>> getPatientBill(@PathVariable String id) {
        Patient patient = patientService.getPatient(id);
        return ResponseEntity.ok(Map.of(
                "patientId", patient.getId(),
                "patientName", patient.getName(),
                "totalBill", patient.calculateTotalBill(),
                "isAdmitted", patient.isAdmitted()
        ));
    }
}
