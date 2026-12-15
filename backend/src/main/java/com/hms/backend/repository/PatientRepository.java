package com.hms.backend.repository;

import com.hms.backend.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for Patient entities.
 * Provides CRUD operations and custom queries for patient management.
 */
@Repository
public interface PatientRepository extends JpaRepository<Patient, String> {

    boolean existsById(String id);
}
