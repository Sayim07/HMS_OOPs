package com.hms.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

/**
 * JPA Entity representing an Appointment between a Patient and a Doctor.
 * Ported from the existing Java CLI Appointment model.
 */
@Entity
@Table(name = "appointments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appointment {

    @Id
    @Column(name = "id", length = 20, nullable = false, unique = true)
    private String id;

    @Column(name = "patient_id", nullable = false, length = 20)
    private String patientId;

    @Column(name = "doctor_id", nullable = false, length = 20)
    private String doctorId;

    @Column(name = "date", nullable = false, length = 20)
    private String date;

    @Column(name = "time_slot", nullable = false, length = 20)
    private String timeSlot;

    @Column(name = "reason", nullable = false, length = 255)
    private String reason;

    @Column(name = "status", nullable = false, length = 20)
    private String status;
}
