package com.hcl.HRGenius.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hcl.HRGenius.entity.Payroll;
import com.hcl.HRGenius.service.PayrollService;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "http://localhost:4200")
public class PayrollController {

    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @GetMapping
    public ResponseEntity<List<Payroll>> getAllPayrolls() {

        return ResponseEntity.ok(
                payrollService.getAllPayrolls()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Payroll> getPayrollById(
            @PathVariable String id) {

        Payroll payroll =
                payrollService.getPayrollById(id);

        if (payroll == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(payroll);
    }

    @PostMapping
    public ResponseEntity<Payroll> addPayroll(
            @RequestBody Payroll payroll) {

        Payroll savedPayroll =
                payrollService.addPayroll(payroll);

        return ResponseEntity.ok(savedPayroll);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Payroll> updatePayroll(
            @PathVariable String id,
            @RequestBody Payroll payroll) {

        Payroll updatedPayroll =
                payrollService.updatePayroll(
                        id,
                        payroll
                );

        if (updatedPayroll == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedPayroll);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePayroll(
            @PathVariable String id) {

        boolean deleted =
                payrollService.deletePayroll(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}