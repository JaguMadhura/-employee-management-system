package com.example.ems.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.ems.model.Employee;
import com.example.ems.service.EmployeeService;

@RestController
@RequestMapping("/api/v1/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {
    @Autowired private EmployeeService employeeService;

    @GetMapping
    public List<Employee> getAllEmployees() { return employeeService.getAllEmployees(); }

    @PostMapping
    public void saveEmployee(@RequestBody Employee employee) { employeeService.saveEmployee(employee); }

    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) { return employeeService.getEmployeeById(id); }

    @PutMapping("/{id}")
    public void updateEmployee(@PathVariable Long id, @RequestBody Employee employee) {
        Employee existing = employeeService.getEmployeeById(id);
        existing.setFirstName(employee.getFirstName());
        existing.setLastName(employee.getLastName());
        existing.setEmail(employee.getEmail());
        existing.setSalary(employee.getSalary());
        employeeService.saveEmployee(existing);
    }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) { employeeService.deleteEmployeeById(id); }
}