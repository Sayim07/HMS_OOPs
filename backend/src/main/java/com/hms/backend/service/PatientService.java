package com.hms.backend.service;

import com.hms.backend.entity.Patient;
import com.hms.backend.exception.InvalidInputException;
import com.hms.backend.exception.PatientNotFoundException;
import com.hms.backend.repository.DoctorRepository;
import com.hms.backend.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service class for Patient business logic.
 * Ported from the existing Java CLI HospitalService patient operations.
 */
@Service
@Transactional
public class PatientService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public PatientService(PatientRepository patientRepository,
                          DoctorRepository doctorRepository) {
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    public Patient addPatient(Patient patient) {
        if (patient == null) {
            throw new InvalidInputException("Patient details cannot be null.");
        }
        if (patient.getId() == null || !patient.getId().toUpperCase().startsWith("PAT")) {
            throw new InvalidInputException("Patient ID must start with 'PAT' (e.g., PAT101).");
        }
        if (patientRepository.existsById(patient.getId())) {
            throw new InvalidInputException("Patient with ID " + patient.getId() + " already exists.");
        }
        // Validate that assigned doctor exists (if provided)
        if (patient.getAssignedDoctorId() != null && !patient.getAssignedDoctorId().trim().isEmpty()
                && !patient.getAssignedDoctorId().equalsIgnoreCase("NONE")) {
            if (!doctorRepository.existsById(patient.getAssignedDoctorId().toUpperCase())) {
                throw new InvalidInputException(
                        "Assigned doctor with ID " + patient.getAssignedDoctorId() + " does not exist.");
            }
        }
        validatePatient(patient);
        return patientRepository.save(patient);
    }

    public Patient getPatient(String patientId) {
        return patientRepository.findById(patientId.toUpperCase())
                .orElseThrow(() -> new PatientNotFoundException(patientId));
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public List<Patient> searchPatients(String query) {
        String lowerQuery = query.toLowerCase();
        return patientRepository.findAll().stream()
                .filter(p -> p.getId().toLowerCase().contains(lowerQuery)
                        || p.getName().toLowerCase().contains(lowerQuery))
                .collect(Collectors.toList());
    }

    public boolean dischargePatient(String patientId) {
        Patient patient = getPatient(patientId);
        if (!patient.isAdmitted()) {
            return false;
        }
        patient.setAdmitted(false);
        patientRepository.save(patient);
        return true;
    }

    private void validatePatient(Patient patient) {
        if (patient.getName() == null || patient.getName().trim().isEmpty()) {
            throw new InvalidInputException("Name cannot be null or empty.");
        }
        if (patient.getAge() <= 0 || patient.getAge() > 130) {
            throw new InvalidInputException("Age must be between 1 and 130.");
        }
        if (patient.getGender() == null || patient.getGender().trim().isEmpty()) {
            throw new InvalidInputException("Gender cannot be null or empty.");
        }
        if (patient.getContactNumber() == null || patient.getContactNumber().trim().length() < 7) {
            throw new InvalidInputException("Contact number must be at least 7 digits.");
        }
        if (patient.getDisease() == null || patient.getDisease().trim().isEmpty()) {
            throw new InvalidInputException("Disease description cannot be empty.");
        }
        if (patient.getBloodGroup() == null || patient.getBloodGroup().trim().isEmpty()) {
            throw new InvalidInputException("Blood group cannot be empty.");
        }
        if (patient.getDaysAdmitted() < 0) {
            throw new InvalidInputException("Days admitted cannot be negative.");
        }
        if (patient.getDailyRoomRate() < 0) {
            throw new InvalidInputException("Daily room rate cannot be negative.");
        }
        if (patient.getMedicineCharges() < 0) {
            throw new InvalidInputException("Medicine charges cannot be negative.");
        }
        if (patient.getLabCharges() < 0) {
            throw new InvalidInputException("Lab charges cannot be negative.");
        }
    }
}
