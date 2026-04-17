package com.ems.dto;

public class EmployeeDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String department;
    private String role;
    private Double salary;
    private String fullName;

    public EmployeeDTO() {}

    public EmployeeDTO(Long id, String firstName, String lastName, String email,
                       String department, String role, Double salary) {
        this.id = id; this.firstName = firstName; this.lastName = lastName;
        this.email = email; this.department = department;
        this.role = role; this.salary = salary;
        this.fullName = firstName + " " + lastName;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String v) { this.firstName = v; }
    public String getLastName() { return lastName; }
    public void setLastName(String v) { this.lastName = v; }
    public String getEmail() { return email; }
    public void setEmail(String v) { this.email = v; }
    public String getDepartment() { return department; }
    public void setDepartment(String v) { this.department = v; }
    public String getRole() { return role; }
    public void setRole(String v) { this.role = v; }
    public Double getSalary() { return salary; }
    public void setSalary(Double v) { this.salary = v; }
    public String getFullName() { return fullName; }
    public void setFullName(String v) { this.fullName = v; }
}
