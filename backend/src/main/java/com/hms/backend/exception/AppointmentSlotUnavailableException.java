package com.hms.backend.exception;

/**
 * Thrown when an appointment slot is already booked or invalid.
 */
public class AppointmentSlotUnavailableException extends RuntimeException {

    public AppointmentSlotUnavailableException(String message) {
        super("Appointment Slot Unavailable: " + message);
    }
}
