package com.ems.service;

import com.ems.dto.EmployeeDTO;
import com.ems.exception.ResourceNotFoundException;
import com.ems.model.Employee;
import com.ems.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    // Convert Entity -> DTO
    private EmployeeDTO toDTO(Employee e) {
        return new EmployeeDTO(e.getId(), e.getFirstName(), e.getLastName(),
                e.getEmail(), e.getDepartment(), e.getRole(), e.getSalary());
    }

    // Convert DTO -> Entity
    private Employee toEntity(EmployeeDTO dto) {
        return new Employee(dto.getId(), dto.getFirstName(), dto.getLastName(),
                dto.getEmail(), dto.getDepartment(), dto.getRole(), dto.getSalary());
    }

    public List<EmployeeDTO> getAll() {
        return repo.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public EmployeeDTO getById(Long id) {
        Employee emp = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        return toDTO(emp);
    }

    public EmployeeDTO create(Employee employee) {
        return toDTO(repo.save(employee));
    }

    public EmployeeDTO update(Long id, Employee updated) {
        Employee existing = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setEmail(updated.getEmail());
        existing.setDepartment(updated.getDepartment());
        existing.setRole(updated.getRole());
        existing.setSalary(updated.getSalary());
        return toDTO(repo.save(existing));
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) {
            throw new ResourceNotFoundException("Employee not found with id: " + id);
        }
        repo.deleteById(id);
    }
}
