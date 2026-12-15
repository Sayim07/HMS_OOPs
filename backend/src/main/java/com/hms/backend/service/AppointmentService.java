package com.hms.backend.service;

import com.hms.backend.entity.Appointment;
import com.hms.backend.exception.AppointmentSlotUnavailableException;
import com.hms.backend.exception.DoctorNotFoundException;
import com.hms.backend.exception.InvalidInputException;
import com.hms.backend.exception.PatientNotFoundException;
import com.hms.backend.repository.AppointmentRepository;
import com.hms.backend.repository.DoctorRepository;
import com.hms.backend.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service class for Appointment business logic.
 * Ported from the existing Java CLI HospitalService appointment operations.
 * Includes slot conflict detection and validation.
 */
@Service
@Transactional
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentService(AppointmentRepository appointmentRepository,
                              PatientRepository patientRepository,
                              DoctorRepository doctorRepository) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    public Appointment bookAppointment(String appointmentId, String patientId, String doctorId,
                                      String date, String timeSlot, String reason) {
        // Verify patient exists
        if (!patientRepository.existsById(patientId.toUpperCase())) {
            throw new PatientNotFoundException(patientId);
        }
        // Verify doctor exists
        if (!doctorRepository.existsById(doctorId.toUpperCase())) {
            throw new DoctorNotFoundException(doctorId);
        }

        // Check if appointment ID already exists
        if (appointmentRepository.existsById(appointmentId.toUpperCase())) {
            throw new InvalidInputException("Appointment with ID " + appointmentId + " already exists.");
        }

        // Check slot conflict for the doctor
        List<Appointment> conflicting = appointmentRepository
                .findByDoctorIdAndDateAndTimeSlotAndStatusNot(doctorId, date, timeSlot, "CANCELLED");
        if (!conflicting.isEmpty()) {
            throw new AppointmentSlotUnavailableException(
                    "Doctor " + doctorId + " already has an appointment booked on " + date + " at " + timeSlot
            );
        }

        Appointment newAppt = new Appointment(
                appointmentId.toUpperCase(),
                patientId.toUpperCase(),
                doctorId.toUpperCase(),
                date,
                timeSlot,
                reason,
                "BOOKED"
        );
        return appointmentRepository.save(newAppt);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public List<Appointment> getAppointmentsForDoctor(String doctorId) {
        return appointmentRepository.findByDoctorId(doctorId.toUpperCase());
    }

    public List<Appointment> getAppointmentsForPatient(String patientId) {
        return appointmentRepository.findByPatientId(patientId.toUpperCase());
    }

    public boolean updateAppointmentStatus(String appointmentId, String newStatus) {
        var appointmentOpt = appointmentRepository.findById(appointmentId.toUpperCase());
        if (appointmentOpt.isPresent()) {
            Appointment appt = appointmentOpt.get();
            appt.setStatus(newStatus.toUpperCase());
            appointmentRepository.save(appt);
            return true;
        }
        return false;
    }

    public void deleteAppointment(String appointmentId) {
        if (!appointmentRepository.existsById(appointmentId.toUpperCase())) {
            throw new InvalidInputException("Appointment with ID " + appointmentId + " not found.");
        }
        appointmentRepository.deleteById(appointmentId.toUpperCase());
    }
}
