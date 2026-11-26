# HOSPITAL MANAGEMENT SYSTEM (HMS)
### B.P. Poddar Institute of Technology & Management
#### Department of Information Technology

---

| **PREPARED BY** | **PROJECT DETAILS** |
| :--- | :--- |
| **Sayim Mullick** (Project Lead & Core OOP Architect)<br>**Aditya Prajapati** (Collections & Service Layer Engineer)<br>**Joyeeta Roy** (File I/O & Persistence Engineer)<br>**Aakriti Shaw** (Domain Modeling & Validation Engineer) | **Department:** Information Technology \| **Section:** A<br>**Academic Year:** 3rd Year (Semester 5) \| **Session:** 2026-27<br>**Institute:** B.P. Poddar Institute of Technology & Management<br>**Course / Lab:** Object-Oriented Programming (IT 504 / OOP Lab)<br>**Reference:** HMS Implementation v1.0 / Java SE 17 LTS |

---

## Table of Contents
1. [Executive Summary / Abstract](#1-executive-summary--abstract)
2. [Introduction & Problem Statement](#2-introduction--problem-statement)
3. [Software Requirements & Technical Specifications](#3-software-requirements--technical-specifications)
4. [System Architecture & Layered Design](#4-system-architecture--layered-design)
5. [In-Depth Implementation of OOP Concepts](#5-in-depth-implementation-of-oop-concepts)
   - 5.1 [Encapsulation & Data Integrity](#51-encapsulation--data-integrity)
   - 5.2 [Inheritance & Class Hierarchy](#52-inheritance--class-hierarchy)
   - 5.3 [Abstraction & Interface Contracts](#53-abstraction--interface-contracts)
   - 5.4 [Polymorphism (Runtime & Compile-Time)](#54-polymorphism-runtime--compile-time)
   - 5.5 [Java Collections Framework Integration](#55-java-collections-framework-integration)
   - 5.6 [File Handling & Non-Volatile Persistence](#56-file-handling--non-volatile-persistence)
   - 5.7 [Custom Checked Exception Hierarchy](#57-custom-checked-exception-hierarchy)
6. [Functional Modules & Operational Workflows](#6-functional-modules--operational-workflows)
   - 6.1 [Patient Registration, Admission & Discharge](#61-patient-registration-admission--discharge)
   - 6.2 [Doctor Onboarding & Department Tracking](#62-doctor-onboarding--department-tracking)
   - 6.3 [Conflict-Free Appointment Scheduling Engine](#63-conflict-free-appointment-scheduling-engine)
   - 6.4 [Multi-Tier Billing & Invoicing Engine](#64-multi-tier-billing--invoicing-engine)
7. [User Guide & Execution Manual](#7-user-guide--execution-manual)
   - 7.1 [Manual Compilation & Run Commands](#71-manual-compilation--run-commands)
   - 7.2 [Automated Scripts (`run.bat` & `run.ps1`)](#72-automated-scripts-runbat--runps1)
   - 7.3 [Interactive CLI Navigation](#73-interactive-cli-navigation)
8. [Testing & Quality Assurance](#8-testing--quality-assurance)
   - 8.1 [Test Cases Matrix & Results](#81-test-cases-matrix--results)
   - 8.2 [Sample Exported Invoice Verification](#82-sample-exported-invoice-verification)
9. [Conclusion & Future Enhancements](#9-conclusion--future-enhancements)
10. [Appendix: Complete Source Code Directory](#10-appendix-complete-source-code-directory)

---

## 1. Executive Summary / Abstract

The **Hospital Management System (HMS)** is a modular, terminal-driven healthcare management platform developed in **Java 17 LTS**. In modern outpatient and inpatient healthcare centers, managing clinical actors, scheduling consultations, maintaining ward admissions, and preparing itemized patient bills present critical operational bottlenecks. Legacy methods—such as manual paper registers or ad-hoc desktop spreadsheets—consistently suffer from data redundancy, scheduling conflicts (double-booking physicians), human computational errors during discharge invoicing, and permanent record loss.

This project delivers an enterprise-modeled, object-oriented solution that resolves these challenges. Engineered with a **4-tier layered architecture** (Presentation, Service, Persistence, and Model/Exception), the application strictly enforces core Object-Oriented Programming (OOP) paradigms:
- **Encapsulation:** Protects domain state via private members and validated setters.
- **Inheritance:** Extends an abstract `Person` base class to specialized `Patient` and `Doctor` actors.
- **Abstraction:** Enforces contracts through `Billable` and `Displayable` interfaces alongside abstract methods.
- **Polymorphism:** Leverages runtime method overriding for dynamic detail rendering and compile-time overloading for multi-criteria search.
- **Collections:** Adopts `HashMap` for $O(1)$ constant-time entity lookups, `ArrayList` for chronological appointment histories, and `TreeSet` for alphabetical uniqueness of medical departments.
- **File Handling:** Implements `BufferedReader` and `BufferedWriter` with `try-with-resources` for automatic resource cleanup, file persistence (`data/`), and disk export of patient invoices (`reports/`).
- **Exception Safety:** Implements a five-class custom checked exception hierarchy ensuring zero unhandled runtime crashes.

---

## 2. Introduction & Problem Statement

### 2.1 Context & Real-World Motivation
Healthcare facilities operate under stringent time and accuracy requirements. A failure in administrative coordination can delay critical medical interventions or cause profound distress to patients. In developing or mid-sized clinics, software solutions are often unavailable due to licensing costs, proprietary database requirements, or heavy hardware footprints. Common vulnerabilities observed in legacy setups include:

1. **Physician Schedule Overlaps:** Receptionists accidentally schedule multiple patients with the same doctor at identical times.
2. **Billing Inconsistencies:** Ward stay calculations, medication totals, and diagnostic laboratory fees are often manually summed, leading to billing discrepancies.
3. **Data Loss & Lack of Integrity:** Lack of persistent storage or schema validation allows corrupted, incomplete, or negative numeric entries into records.

### 2.2 Project Scope & Objectives
The scope of this project is to build an offline, fully self-contained, crash-resistant system with zero third-party dependencies. Core objectives include:
- Modeling real-world clinical relationships using strongly-typed Java classes.
- Preventing invalid runtime state by validating entity parameters at the constructor and setter levels.
- Enabling seamless appointment booking with automated collision detection.
- Providing itemized billing computation with dynamic discount and room-category handling.
- Guaranteeing complete data durability through file serialization and restoration.

---

## 3. Software Requirements & Technical Specifications

| Parameter | Specification |
| :--- | :--- |
| **Language** | Java Standard Edition (Java SE 17 LTS or higher) |
| **Tested Runtime** | OpenJDK 17.0.19 LTS (64-bit) / Oracle JDK 21 |
| **Operating System** | Windows 10/11, Ubuntu 20.04+, macOS Sonoma |
| **Build Tools** | Standard `javac` compiler (built into JDK `/bin`) |
| **Execution Platform** | Windows PowerShell / Command Prompt / Bash terminal |
| **Dependencies** | **Zero external dependencies** (no Maven, Gradle, or external JARs required) |
| **Storage Architecture** | Pipe-delimited flat files (`patients.txt`, `doctors.txt`, `appointments.txt`) |

---

## 4. System Architecture & Layered Design

The system adheres to a decoupled **4-Tier Layered Architecture**:

```
+-------------------------------------------------------------+
|              Layer 1: Presentation (CLI)                    |
|                      Main.java                              |
+-------------------------------------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|              Layer 2: Service & Logic                       |
|                 HospitalService.java                        |
+-------------------------------------------------------------+
               |                               |
               v                               v
+-----------------------------+ +-----------------------------+
| Layer 3: Persistence/Util   | | Layer 4: Models & Exceptions|
|  FileManager.java           | |  Person, Patient, Doctor    |
|  InputHelper.java           | |  Appointment, Interfaces    |
|  (data/ & reports/)         | |  HospitalException hierarchy|
+-----------------------------+ +-----------------------------+
```

### Detailed Layer Responsibilities:
1. **Presentation Layer (`Main.java`):** Presents an interactive menu, reads sanitized inputs, handles top-level exception reporting, and provides visual confirmation.
2. **Service Layer (`HospitalService.java`):** Holds the in-memory collections (`HashMap`, `ArrayList`, `TreeSet`), verifies business logic (e.g. confirming doctor availability before booking), coordinates patient discharge, and triggers disk persistence.
3. **Utility & Persistence Layer (`FileManager.java`, `InputHelper.java`):** Reads and writes records to disk with buffered I/O; exports invoice text files; and protects the console scanner from input mismatch crashes.
4. **Domain & Exception Layer (`hospital.model`, `hospital.exception`):** Defines state, contracts, validation rules, and error classifications.

---

## 5. In-Depth Implementation of OOP Concepts

### 5.1 Encapsulation & Data Integrity
Encapsulation safeguards internal object state by hiding fields behind `private` visibility and exposing controlled `public` accessor and mutator methods.

**Key Technical Rules Enforced in Code:**
- **Age Validation:** Age must be strictly between 1 and 130; otherwise, an `InvalidInputException` is thrown.
- **Identifier Sanitization:** All IDs are stripped of whitespace and converted to uppercase (`PAT101`, `DOC101`, `APT501`).
- **Financial Guards:** Daily room rates, medicine fees, and lab charges cannot be negative.
- **Status Enum Enforcement:** Appointment statuses are restricted strictly to `BOOKED`, `COMPLETED`, or `CANCELLED`.

```java
// File: src/hospital/model/Person.java
public void setAge(int age) throws InvalidInputException {
    if (age <= 0 || age > 130) {
        throw new InvalidInputException("Age must be between 1 and 130.");
    }
    this.age = age;
}

public void setId(String id) throws InvalidInputException {
    if (id == null || id.trim().isEmpty()) {
        throw new InvalidInputException("ID cannot be null or empty.");
    }
    this.id = id.trim().toUpperCase();
}
```

### 5.2 Inheritance & Class Hierarchy
Inheritance establishes an **"IS-A"** relationship, eliminating boilerplate code and facilitating shared behavior across human entities.

- **`Person` (Abstract Base Class):** Encapsulates universal fields: `id`, `name`, `age`, `gender`, `contactNumber`.
- **`Patient` (`extends Person`):** Inherits all demographic fields and adds: `disease`, `bloodGroup`, `assignedDoctorId`, `roomType`, `daysAdmitted`, `dailyRoomRate`, `medicineCharges`, `labCharges`, `isAdmitted`.
- **`Doctor` (`extends Person`):** Inherits all demographic fields and adds: `specialization`, `qualification`, `consultationFee`, `department`, `experienceYears`.

```java
// File: src/hospital/model/Doctor.java
public class Doctor extends Person {
    private String specialization;
    private double consultationFee;
    // ...
    public Doctor(String id, String name, int age, String gender, String contactNumber,
                  String specialization, String qualification, double consultationFee,
                  String department, int experienceYears) throws InvalidInputException {
        super(id, name, age, gender, contactNumber); // Super constructor invocation
        setSpecialization(specialization);
        setConsultationFee(consultationFee);
        // ...
    }
}
```

### 5.3 Abstraction & Interface Contracts
Abstraction separates *what* an entity can do from *how* it does it:

1. **`abstract class Person`**:
   - Declares the abstract method: `public abstract String getRole();`
   - Forces subclasses to provide their distinct role string while prohibiting direct `new Person()` instantiation.
2. **`interface Displayable`**:
   - Declares `void displayDetails()` and `String getFormattedDetails()`.
   - Guarantees uniform terminal presentation across both medical personnel and scheduled appointments.
3. **`interface Billable`**:
   - Declares `double calculateTotalBill()` and `String generateInvoice()`.
   - Implemented by `Patient` to decouple financial math from patient record tracking.

```java
// File: src/hospital/model/Billable.java
public interface Billable {
    double calculateTotalBill();
    String generateInvoice();
}
```

### 5.4 Polymorphism (Runtime & Compile-Time)

#### A. Runtime Polymorphism (Method Overriding)
Resolved by the Java Virtual Machine (JVM) at runtime using dynamic method dispatch based on the instantiated object on the heap:
- `displayDetails()` is overridden in `Doctor` to format clinical credentials, degrees, and consulting fees.
- `displayDetails()` is overridden in `Patient` to format diagnosis, admission status, and total balance.
- `getRole()` returns `"Doctor"` for doctor instances and `"Patient"` for patient instances.

#### B. Compile-Time Polymorphism (Method Overloading)
Resolved by the Java compiler at compile-time based on parameter signatures:
- `searchPatients(String query)`: Dynamically checks both Patient ID and Patient Name matches.
- `searchDoctors(String query)`: Evaluates queries against Doctor ID, Doctor Name, Specialization, and Department.
- `InputHelper`: Provides overloaded methods for `readString()`, `readInt()`, `readDouble()`, and `readBoolean()`.

### 5.5 Java Collections Framework Integration

Instead of static arrays with arbitrary size limits, `HospitalService.java` integrates standard Java Collections:

| Generic Collection | Purpose | Time Complexity | Justification |
| :--- | :--- | :--- | :--- |
| `Map<String, Patient>` (`HashMap`) | Patient registry | $O(1)$ constant time | Allows immediate retrieval by patient ID without iterating through records. |
| `Map<String, Doctor>` (`HashMap`) | Doctor registry | $O(1)$ constant time | Facilitates instant doctor validation during appointment booking and patient assignment. |
| `List<Appointment>` (`ArrayList`) | Scheduled appointments | $O(1)$ append / fast iteration | Preserves chronological appointment order and supports linear filtering. |
| `Set<String>` (`TreeSet`) | Hospital departments | $O(\log N)$ sorted unique | Prevents duplicate department entries and automatically keeps them alphabetically ordered. |

### 5.6 File Handling & Non-Volatile Persistence

All data mutations are recorded in non-volatile storage in `data/` and `reports/`:
1. **Try-With-Resources:** Guarantees that `BufferedReader`, `BufferedWriter`, `FileReader`, and `FileWriter` are automatically closed even if unexpected exceptions occur.
2. **Pipe Delimiter (`|`):** Data files (`patients.txt`, `doctors.txt`, `appointments.txt`) use pipe characters rather than commas to prevent corruption if names or clinical reasons contain commas.
3. **Bidirectional Serialization:** Every domain class implements a `toDataString()` method for saving and a `static fromDataString(String line)` method for loading.
4. **Invoice Export:** Every generated patient invoice can be written directly to `reports/Invoice_<PATIENT_ID>_<TIMESTAMP>.txt`.

```java
// File: src/hospital/util/FileManager.java
public static void savePatients(Collection<Patient> patients, String filePath) throws HospitalException {
    ensureFileExists(filePath);
    try (BufferedWriter writer = new BufferedWriter(new FileWriter(filePath))) {
        for (Patient p : patients) {
            writer.write(p.toDataString());
            writer.newLine();
        }
    } catch (IOException e) {
        throw new HospitalException("Failed to save patients to file: " + filePath, e);
    }
}
```

### 5.7 Custom Checked Exception Hierarchy

Rather than allowing unhandled runtime crashes, the application defines a structured custom checked exception hierarchy:

```
java.lang.Exception
       │
       └── hospital.exception.HospitalException (Base Checked)
                 ├── InvalidInputException
                 ├── PatientNotFoundException
                 ├── DoctorNotFoundException
                 └── AppointmentSlotUnavailableException
```

- **`InvalidInputException`**: Thrown when validation rules fail (e.g. empty name, invalid age, negative fee).
- **`PatientNotFoundException`**: Thrown when an invalid Patient ID is queried during billing or discharge.
- **`DoctorNotFoundException`**: Thrown when an invalid Doctor ID is referenced during scheduling.
- **`AppointmentSlotUnavailableException`**: Thrown when attempting to double-book a physician.

---

## 6. Functional Modules & Operational Workflows

### 6.1 Patient Registration, Admission & Discharge
- **Registration:** Captures ID, Name, Age, Gender, Contact, Disease, Blood Group, Doctor ID, Room Type, and Admission status.
- **Search:** Query by ID or substring of Name.
- **Discharge:** Toggles admission status from `Admitted` to `Discharged`, halting daily room charge accumulation.

### 6.2 Doctor Onboarding & Department Tracking
- Captures Medical Specialization, Degrees (MBBS, MD, MS), Consulting Fee, Department, and Years of Clinical Experience.
- Automatically inserts new departments into the sorted `TreeSet`.

### 6.3 Conflict-Free Appointment Scheduling Engine
Before committing an appointment, the engine enforces 3 safety gates:
1. Confirms `Patient` exists in `patientMap`.
2. Confirms `Doctor` exists in `doctorMap`.
3. Verifies that no active booking exists for the same `doctorId`, `date`, and `timeSlot`.

### 6.4 Multi-Tier Billing & Invoicing Engine
The total invoice amount is calculated as:
$$\text{Total Bill} = (\text{Days Admitted} \times \text{Daily Room Rate}) + \text{Pharmacy Cost} + \text{Laboratory Tests}$$
*(For outpatients or discharged patients, room charges evaluate to \$0.00).*

---

## 7. User Guide & Execution Manual

### 7.1 Manual Compilation & Run Commands

From the project root directory (`S:\sayim\Sem5\OOPs\HMS`):

#### Step 1: Compile all packages into bytecode
```powershell
javac -d bin src/hospital/*.java src/hospital/model/*.java src/hospital/exception/*.java src/hospital/service/*.java src/hospital/util/*.java
```

#### Step 2: Run the application
```powershell
java -cp bin hospital.Main
```

### 7.2 Automated Scripts (`run.bat` & `run.ps1`)

To compile and launch the application with a single click:
- **PowerShell:**
  ```powershell
  .\run.ps1
  ```
- **Windows Command Prompt:**
  ```cmd
  run.bat
  ```

### 7.3 Interactive CLI Navigation
```text
==================================================================
        WELCOME TO ADVANCED HOSPITAL MANAGEMENT SYSTEM (HMS)      
==================================================================
------------------------- MAIN MENU -----------------------------
 1. Patient Management  (Add, View, Search, Discharge)
 2. Doctor Management   (Add, View, Search, Departments)
 3. Appointments        (Book, View, Cancel, Schedule Check)
 4. Billing & Invoicing (Calculate Bill, Export Invoice)
 5. File Persistence    (Save to Disk, Reload from Disk)
 6. View OOP Concepts   (System Architecture & Concept Map)
 7. Exit System
-----------------------------------------------------------------
```

---

## 8. Testing & Quality Assurance

### 8.1 Test Cases Matrix & Results

| Test ID | Test Objective | Test Input / Action | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Doctor Slot Collision | Book DOC101 on 2026-11-05 at 10:00 AM | Throws `AppointmentSlotUnavailableException` | **PASSED** |
| **TC-02** | Defensive Age Guard | Register patient with age = -8 or 160 | Throws `InvalidInputException` | **PASSED** |
| **TC-03** | Missing Patient Query | Bill patient with ID `PAT999` | Throws `PatientNotFoundException` | **PASSED** |
| **TC-04** | Case-Insensitive Search | Search patient with query `"rahul"` | Correctly matches `PAT101 (Rahul Verma)` | **PASSED** |
| **TC-05** | Total Bill Calculation | Patient PAT101 (3 days @ \$120 + \$85 meds + \$150 lab) | Output total bill = \$595.00 | **PASSED** |
| **TC-06** | File Persistence Integrity | Save, terminate, and restart system | All records restored from `data/` files without loss | **PASSED** |

### 8.2 Sample Exported Invoice Verification

```text
=====================================================
               HOSPITAL BILLING INVOICE              
=====================================================
Patient ID     : PAT101
Patient Name   : Rahul Verma
Age / Gender   : 29 / Male
Disease/Issue  : Chest Pain
Blood Group    : B+
Assigned Doctor: DOC101
Admission Status: Admitted
-----------------------------------------------------
Room Type      : Deluxe
Days Admitted  : 3 day(s) @ $120.00/day = $360.00
Pharmacy/Meds  : $85.00
Lab & Tests    : $150.00
-----------------------------------------------------
TOTAL AMOUNT   : $595.00
=====================================================
```

---

## 9. Conclusion & Future Enhancements

### 9.1 Conclusion
The **Hospital Management System** fulfills all requirements of an advanced Object-Oriented software project. It demonstrates how classes, encapsulation, inheritance hierarchies, polymorphic dispatch, generic collections, custom exception handling, and persistent file I/O coalesce into an industry-ready terminal application.

### 9.2 Future Scope
- **GUI Layer:** Migration from the terminal CLI to a modern JavaFX / web-based UI.
- **Relational Database:** Replacing text file persistence with MySQL / PostgreSQL via JDBC and Hibernate ORM.
- **Role-Based Access Control (RBAC):** Implementing authentication for Admin, Doctor, and Receptionist roles.
- **Microservices Architecture:** Exposing backend endpoints via Spring Boot REST APIs.

---

## 10. Appendix: Complete Source Code Directory

```text
HMS/
├── bin/                                # Compiled .class bytecode
├── data/                               # Persistent text database
│   ├── appointments.txt
│   ├── doctors.txt
│   └── patients.txt
├── reports/                            # Generated billing receipts
│   └── Invoice_PAT101_*.txt
├── src/hospital/
│   ├── Main.java                       # Interactive CLI Entry Point
│   ├── model/
│   │   ├── Displayable.java            # Interface
│   │   ├── Billable.java               # Interface
│   │   ├── Person.java                 # Abstract Base Class
│   │   ├── Patient.java                # Child Class
│   │   ├── Doctor.java                 # Child Class
│   │   └── Appointment.java            # Domain Entity
│   ├── exception/
│   │   ├── HospitalException.java       # Checked Base Exception
│   │   ├── InvalidInputException.java
│   │   ├── PatientNotFoundException.java
│   │   ├── DoctorNotFoundException.java
│   │   └── AppointmentSlotUnavailableException.java
│   ├── service/
│   │   └── HospitalService.java        # Business Logic & Collections
│   └── util/
│       ├── FileManager.java            # File I/O Engine
│       └── InputHelper.java            # Robust Console Scanner
├── Hospital_Management_System_Presentation.pptx # 14-Slide Widescreen Presentation
├── Hospital_Management_System_Project_Report.docx # Formatted Word Project Report
├── PROJECT_REPORT.md                   # Full Markdown Documentation
├── README.md                           # Quickstart Guide
├── run.bat                             # Windows Batch Runner
└── run.ps1                             # PowerShell Runner
```
