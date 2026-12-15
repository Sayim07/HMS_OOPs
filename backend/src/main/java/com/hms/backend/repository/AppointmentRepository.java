package com.hms.backend.repository;

import com.hms.backend.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Appointment entities.
 * Provides CRUD operations and custom queries for appointment management.
 */
@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, String> {

    boolean existsById(String id);

    List<Appointment> findByDoctorId(String doctorId);

    List<Appointment> findByPatientId(String patientId);

    List<Appointment> findByDoctorIdAndDateAndTimeSlotAndStatusNot(String doctorId, String date, String timeSlot, String status);
}
