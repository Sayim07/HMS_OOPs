package com.hms.backend.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

/**
 * JPA Entity representing a Patient in the Hospital Management System.
 * Ported from the existing Java CLI Patient model.
 */
@Entity
@Table(name = "patients")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Patient {

    @Id
    @Column(name = "id", length = 20, nullable = false, unique = true)
    private String id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "age", nullable = false)
    private int age;

    @Column(name = "gender", nullable = false, length = 20)
    private String gender;

    @Column(name = "contact_number", nullable = false, length = 20)
    private String contactNumber;

    @Column(name = "disease", nullable = false, length = 100)
    private String disease;

    @Column(name = "blood_group", nullable = false, length = 10)
    private String bloodGroup;

    @Column(name = "assigned_doctor_id", length = 20)
    private String assignedDoctorId;

    @Column(name = "room_type", length = 20)
    private String roomType;

    @Column(name = "days_admitted")
    private int daysAdmitted;

    @Column(name = "daily_room_rate")
    private double dailyRoomRate;

    @Column(name = "medicine_charges")
    private double medicineCharges;

    @Column(name = "lab_charges")
    private double labCharges;

    @Column(name = "is_admitted")
    @JsonProperty("isAdmitted")
    private boolean admitted;

    /**
     * Calculates the total bill for this patient.
     * Room charges only apply if the patient is admitted.
     */
    public double calculateTotalBill() {
        double roomTotal = isAdmitted ? (daysAdmitted * dailyRoomRate) : 0.0;
        return roomTotal + medicineCharges + labCharges;
    }
}
