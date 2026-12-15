package com.hms.backend.repository;

import com.hms.backend.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for Doctor entities.
 * Provides CRUD operations and custom queries for doctor management.
 */
@Repository
public interface DoctorRepository extends JpaRepository<Doctor, String> {

    boolean existsById(String id);
}
