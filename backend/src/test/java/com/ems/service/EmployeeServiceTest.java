package com.ems.service;

import com.ems.dto.EmployeeDTO;
import com.ems.exception.ResourceNotFoundException;
import com.ems.model.Employee;
import com.ems.repository.EmployeeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    private EmployeeRepository repo;

    @InjectMocks
    private EmployeeService service;

    private Employee emp;

    @BeforeEach
    void setUp() {
        emp = new Employee(1L, "John", "Doe", "john@test.com", "IT", "Developer", 60000.0);
    }

    @Test
    void getAll_returnsListOfDTOs() {
        when(repo.findAll()).thenReturn(List.of(emp));
        List<EmployeeDTO> result = service.getAll();
        assertEquals(1, result.size());
        assertEquals("John", result.get(0).getFirstName());
        assertEquals("John Doe", result.get(0).getFullName());
    }

    @Test
    void getById_found_returnsDTO() {
        when(repo.findById(1L)).thenReturn(Optional.of(emp));
        EmployeeDTO dto = service.getById(1L);
        assertEquals("john@test.com", dto.getEmail());
    }

    @Test
    void getById_notFound_throwsException() {
        when(repo.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getById(99L));
    }

    @Test
    void create_savesAndReturnsDTO() {
        when(repo.save(emp)).thenReturn(emp);
        EmployeeDTO dto = service.create(emp);
        assertEquals("IT", dto.getDepartment());
        verify(repo, times(1)).save(emp);
    }

    @Test
    void delete_notFound_throwsException() {
        when(repo.existsById(99L)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class, () -> service.delete(99L));
    }

    @Test
    void delete_found_deletesSuccessfully() {
        when(repo.existsById(1L)).thenReturn(true);
        service.delete(1L);
        verify(repo, times(1)).deleteById(1L);
    }
}
