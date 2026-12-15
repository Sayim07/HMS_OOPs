package com.hms.backend.config;

import com.hms.backend.entity.Appointment;
import com.hms.backend.entity.Doctor;
import com.hms.backend.entity.Patient;
import com.hms.backend.repository.AppointmentRepository;
import com.hms.backend.repository.DoctorRepository;
import com.hms.backend.repository.PatientRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * DataLoader seeds initial sample data on application startup
 * if the database is empty. Ported from the existing Java CLI seed data.
 */
@Component
public class DataLoader implements CommandLineRunner {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;

    public DataLoader(PatientRepository patientRepository,
                      DoctorRepository doctorRepository,
                      AppointmentRepository appointmentRepository) {
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Only seed if database is empty
        if (doctorRepository.count() > 0 || patientRepository.count() > 0) {
            return;
        }

        // Sample Doctors
        doctorRepository.save(Doctor.builder()
                .id("DOCT101").name("Aarav Sharma").age(45).gender("Male")
                .contactNumber("9876543210").specialization("Cardiology")
                .qualification("MD, DM (Cardio)").consultationFee(80.0)
                .department("Cardiology").experienceYears(18).build());

        doctorRepository.save(Doctor.builder()
                .id("DOCT102").name("Priya Nair").age(38).gender("Female")
                .contactNumber("9876543211").specialization("Neurology")
                .qualification("MD, DM (Neuro)").consultationFee(95.0)
                .department("Neurology").experienceYears(12).build());

        doctorRepository.save(Doctor.builder()
                .id("DOCT103").name("Johnathan Miller").age(50).gender("Male")
                .contactNumber("9876543212").specialization("Orthopedics")
                .qualification("MS (Ortho)").consultationFee(75.0)
                .department("Orthopedics").experienceYears(22).build());

        doctorRepository.save(Doctor.builder()
                .id("DOCT104").name("Sunita Gupta").age(34).gender("Female")
                .contactNumber("9876543213").specialization("Pediatrics")
                .qualification("MD (Pediatrics)").consultationFee(60.0)
                .department("Pediatrics").experienceYears(8).build());

        // Sample Patients
        patientRepository.save(Patient.builder()
                .id("PAT101").name("Rahul Verma").age(29).gender("Male")
                .contactNumber("9123456780").disease("Chest Pain").bloodGroup("B+")
                .assignedDoctorId("DOCT101").roomType("Deluxe").daysAdmitted(3)
                .dailyRoomRate(120.0).medicineCharges(85.0).labCharges(150.0)
                .admitted(true).build());

        patientRepository.save(Patient.builder()
                .id("PAT102").name("Ananya Singh").age(24).gender("Female")
                .contactNumber("9123456781").disease("Migraine").bloodGroup("O+")
                .assignedDoctorId("DOCT102").roomType("General").daysAdmitted(1)
                .dailyRoomRate(60.0).medicineCharges(45.0).labCharges(90.0)
                .admitted(false).build());

        patientRepository.save(Patient.builder()
                .id("PAT103").name("Michael Scott").age(48).gender("Male")
                .contactNumber("9123456782").disease("Fractured Fibula").bloodGroup("A+")
                .assignedDoctorId("DOCT103").roomType("General").daysAdmitted(5)
                .dailyRoomRate(60.0).medicineCharges(110.0).labCharges(200.0)
                .admitted(true).build());

        // Sample Appointments
        appointmentRepository.save(Appointment.builder()
                .id("APT501").patientId("PAT101").doctorId("DOCT101")
                .date("2026-11-05").timeSlot("10:00 AM")
                .reason("Follow-up ECG consultation").status("BOOKED").build());

        appointmentRepository.save(Appointment.builder()
                .id("APT502").patientId("PAT102").doctorId("DOCT102")
                .date("2026-11-06").timeSlot("11:30 AM")
                .reason("Routine migraine assessment").status("BOOKED").build());
    }
}
