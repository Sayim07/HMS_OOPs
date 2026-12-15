package com.hms.backend.exception;

/**
 * Thrown when data validation fails during object creation or modification.
 */
public class InvalidInputException extends RuntimeException {

    public InvalidInputException(String message) {
        super("Validation Error: " + message);
    }
}
