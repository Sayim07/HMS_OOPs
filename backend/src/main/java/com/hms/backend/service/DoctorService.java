package com.hms.backend.service;

import com.hms.backend.entity.Doctor;
import com.hms.backend.exception.InvalidInputException;
import com.hms.backend.exception.DoctorNotFoundException;
import com.hms.backend.repository.DoctorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Service class for Doctor business logic.
 * Ported from the existing Java CLI HospitalService doctor operations.
 */
@Service
@Transactional
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public Doctor addDoctor(Doctor doctor) {
        if (doctor == null) {
            throw new InvalidInputException("Doctor details cannot be null.");
        }
        if (doctor.getId() == null || !doctor.getId().toUpperCase().startsWith("DOCT")) {
            throw new InvalidInputException("Doctor ID must start with 'DOCT' (e.g., DOCT101).");
        }
        if (doctorRepository.existsById(doctor.getId())) {
            throw new InvalidInputException("Doctor with ID " + doctor.getId() + " already exists.");
        }
        validateDoctor(doctor);
        return doctorRepository.save(doctor);
    }

    public Doctor getDoctor(String doctorId) {
        return doctorRepository.findById(doctorId.toUpperCase())
                .orElseThrow(() -> new DoctorNotFoundException(doctorId));
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Set<String> getAllDepartments() {
        return doctorRepository.findAll().stream()
                .map(Doctor::getDepartment)
                .collect(Collectors.toSet());
    }

    public List<Doctor> searchDoctors(String query) {
        String lowerQuery = query.toLowerCase();
        return doctorRepository.findAll().stream()
                .filter(d -> d.getId().toLowerCase().contains(lowerQuery)
                        || d.getName().toLowerCase().contains(lowerQuery)
                        || d.getSpecialization().toLowerCase().contains(lowerQuery)
                        || d.getDepartment().toLowerCase().contains(lowerQuery))
                .collect(Collectors.toList());
    }

    private void validateDoctor(Doctor doctor) {
        if (doctor.getName() == null || doctor.getName().trim().isEmpty()) {
            throw new InvalidInputException("Name cannot be null or empty.");
        }
        if (doctor.getAge() <= 0 || doctor.getAge() > 130) {
            throw new InvalidInputException("Age must be between 1 and 130.");
        }
        if (doctor.getGender() == null || doctor.getGender().trim().isEmpty()) {
            throw new InvalidInputException("Gender cannot be null or empty.");
        }
        if (doctor.getContactNumber() == null || doctor.getContactNumber().trim().length() < 7) {
            throw new InvalidInputException("Contact number must be at least 7 digits.");
        }
        if (doctor.getSpecialization() == null || doctor.getSpecialization().trim().isEmpty()) {
            throw new InvalidInputException("Specialization cannot be empty.");
        }
        if (doctor.getQualification() == null || doctor.getQualification().trim().isEmpty()) {
            throw new InvalidInputException("Qualification cannot be empty.");
        }
        if (doctor.getConsultationFee() < 0) {
            throw new InvalidInputException("Consultation fee cannot be negative.");
        }
        if (doctor.getDepartment() == null || doctor.getDepartment().trim().isEmpty()) {
            throw new InvalidInputException("Department cannot be empty.");
        }
        if (doctor.getExperienceYears() < 0) {
            throw new InvalidInputException("Experience years cannot be negative.");
        }
    }
}
