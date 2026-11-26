# Hospital Management System (HMS)
## Slide-by-Slide Viva / Presentation Defense Script

This guide provides an exact, professional script for presenting `Hospital_Management_System_Presentation.pptx` during your project defense, semester viva, or academic evaluation.

---

### Slide 1: Title Slide & Academic Intro
> **What to Say:**  
> "Good morning / afternoon, respected faculty members and evaluators.  
> On behalf of our team from the **Department of Information Technology, B.P. Poddar Institute of Technology & Management**, I am pleased to present our Semester 5 Object-Oriented Programming project: the **Hospital Management System (HMS)**.  
> Our project team comprises **Sayim Mullick** as Project Lead and Core OOP Architect, **Aditya Prajapati** managing Collections and the Service Layer, **Joyeeta Roy** handling File I/O and Persistence, and **Aakriti Shaw** leading Domain Modeling and Validation.  
> This system is built in pure **Java 17 LTS** with zero external dependencies, modeling real-world healthcare administration through strict Object-Oriented paradigms, custom checked exceptions, and non-volatile file persistence."

---

### Slide 2: Project Overview & Objectives
> **What to Say:**  
> "Healthcare environments require rapid, 100% accurate coordination. Traditional paper logs or fragmented spreadsheets frequently lead to double-booked doctors, calculation errors in billing, and catastrophic data loss during system failures.  
> Our system addresses this by providing a unified terminal application with an automated appointment conflict detector, multi-factor inpatient billing, defensive validation, and dual-mode file persistence."

---

### Slide 3: System Architecture & Layered Design
> **What to Say:**  
> "To maintain clean code and separation of concerns, we implemented a 4-tier layered architecture:  
> 1. **Presentation Layer (`Main.java`):** An intuitive, interactive CLI menu.  
> 2. **Service Layer (`HospitalService.java`):** Coordinates business logic, collections, and conflict checking.  
> 3. **Utility & Persistence Layer (`FileManager.java` & `InputHelper.java`):** Handles file reading/writing with try-with-resources and crash-proof console input.  
> 4. **Domain & Exception Layer:** Encapsulates models (`Person`, `Patient`, `Doctor`, `Appointment`) and a 5-tier checked exception hierarchy."

---

### Slide 4: Core OOP Concept 1 - Encapsulation & Data Integrity
> **What to Say:**  
> "Encapsulation protects object state. Every single variable in our model classes is declared `private`. Access is granted exclusively through validated getters and setters.  
> Our setters do not simply assign values—they act as defensive checkpoints. For instance, age must strictly fall between 1 and 130, consultation fees cannot be negative, and IDs are automatically trimmed and normalized to uppercase. If any constraint is violated, an `InvalidInputException` is immediately thrown."

---

### Slide 5: Core OOP Concept 2 - Inheritance & Hierarchy
> **What to Say:**  
> "We established an **IS-A** inheritance hierarchy using an abstract parent class called `Person`.  
> Both `Patient` and `Doctor` inherit foundational demographic attributes such as ID, name, age, gender, and contact info, invoking `super()` in their constructors. Subclasses then specialize: `Patient` introduces clinical diagnosis, room category, and admission status, while `Doctor` adds medical degrees, specialization, and consultation fees. This completely eliminates code duplication."

---

### Slide 6: Core OOP Concept 3 - Abstraction & Interfaces
> **What to Say:**  
> "Abstraction separates specification from implementation:  
> - `Person` is an **abstract class** with an abstract method `public abstract String getRole()`. It cannot be instantiated directly with `new Person()`.  
> - `Displayable` is an interface enforcing `displayDetails()` across models for consistent CLI formatting.  
> - `Billable` is an interface declaring `calculateTotalBill()` and `generateInvoice()`, decoupling billing math from patient tracking."

---

### Slide 7: Core OOP Concept 4 - Polymorphism
> **What to Say:**  
> "We implemented both forms of polymorphism:  
> 1. **Runtime Polymorphism (Method Overriding):** When `displayDetails()` or `getRole()` is invoked on a `Person` reference, the JVM dynamically resolves the concrete method in `Doctor` or `Patient` at runtime.  
> 2. **Compile-Time Polymorphism (Method Overloading):** Demonstrated in `searchPatients()` and `searchDoctors()`, where multi-criteria queries dynamically search across IDs, names, specializations, and departments."

---

### Slide 8: Java Collections Framework Integration
> **What to Say:**  
> "Rather than using fixed-size arrays, we leveraged Java's Collections Framework for optimal performance:  
> - `HashMap<String, Patient>` and `HashMap<String, Doctor>` provide **O(1)** constant-time lookup by ID.  
> - `ArrayList<Appointment>` maintains a chronological log of scheduled appointments.  
> - `TreeSet<String>` maintains a unique, case-insensitive, alphabetically sorted set of hospital departments."

---

### Slide 9: File Handling & Non-Volatile Persistence
> **What to Say:**  
> "For non-volatile storage, `FileManager.java` uses `BufferedReader` and `BufferedWriter` wrapped inside **try-with-resources** to eliminate memory leaks.  
> Records are serialized into pipe-delimited text files in the `data/` directory (`patients.txt`, `doctors.txt`, `appointments.txt`). This allows commas in patient names or notes without corrupting files. Furthermore, patient invoices are automatically exported as formatted text receipts in the `reports/` folder."

---

### Slide 10: Custom Checked Exception Hierarchy
> **What to Say:**  
> "To guarantee that the application never terminates unexpectedly, we engineered a custom checked exception hierarchy rooted in `HospitalException`.  
> - `InvalidInputException` handles malformed entries.  
> - `PatientNotFoundException` and `DoctorNotFoundException` handle missing entity lookups.  
> - `AppointmentSlotUnavailableException` triggers when an appointment collision occurs.  
> All exceptions are caught in `Main.java` to display clean, user-friendly error messages."

---

### Slide 11: Core Functional Modules & Workflows
> **What to Say:**  
> "Our application features four main functional modules:  
> 1. **Patient Management:** Admission, room allocation, search, and discharge.  
> 2. **Doctor Management:** Specialty onboarding and department indexing.  
> 3. **Appointment Scheduling:** Interactive booking with real-time slot conflict prevention.  
> 4. **Billing Engine:** Multi-factor calculation `(days * room rate) + pharmacy + lab tests`, with full invoice generation."

---

### Slide 12: Compilation, Setup & Execution Commands
> **What to Say:**  
> "Compiling and running the application requires standard Java 17+:  
> - To compile: `javac -d bin src/hospital/*.java src/hospital/model/*.java src/hospital/exception/*.java src/hospital/service/*.java src/hospital/util/*.java`  
> - To run: `java -cp bin hospital.Main`  
> We have also provided automated scripts: `run.ps1` for PowerShell and `run.bat` for Windows Command Prompt."

---

### Slide 13: Testing & System Verification
> **What to Say:**  
> "We subjected the system to comprehensive boundary and stress testing:  
> - Slot conflict detection passed: Booking an already reserved slot threw `AppointmentSlotUnavailableException`.  
> - Negative fee and out-of-range age inputs were intercepted with `InvalidInputException`.  
> - Cold restarts verified that 100% of serialized records were accurately restored from disk."

---

### Slide 14: Conclusion & Future Scope
> **What to Say:**  
> "In conclusion, this Hospital Management System bridges theoretical OOP principles and practical software engineering.  
> For future roadmap extensions, we plan to implement a JavaFX graphical interface, connect to a PostgreSQL database via JDBC, and implement role-based authentication.  
> Thank you for your time. I am now open to any questions."
