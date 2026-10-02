package com.hcl.HRGenius.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hcl.HRGenius.entity.Payroll;
import com.hcl.HRGenius.repository.PayrollRepository;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;

    public PayrollService(PayrollRepository payrollRepository) {
        this.payrollRepository = payrollRepository;
    }

    public Payroll addPayroll(Payroll payroll) {

        if (payroll.getId() == null
                || payroll.getId().trim().isEmpty()) {

            payroll.setId(generatePayrollId());
        }

        calculateNetSalary(payroll);

        return payrollRepository.save(payroll);
    }

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    public Payroll getPayrollById(String id) {

        return payrollRepository
                .findById(id)
                .orElse(null);
    }

    public Payroll updatePayroll(
            String id,
            Payroll payroll) {

        Payroll existingPayroll =
                payrollRepository
                        .findById(id)
                        .orElse(null);

        if (existingPayroll == null) {
            return null;
        }

        existingPayroll.setEmployeeId(
                payroll.getEmployeeId()
        );

        existingPayroll.setEmployeeName(
                payroll.getEmployeeName()
        );

        existingPayroll.setPayPeriod(
                payroll.getPayPeriod()
        );

        existingPayroll.setBasicSalary(
                payroll.getBasicSalary()
        );

        existingPayroll.setAllowances(
                payroll.getAllowances()
        );

        existingPayroll.setDeductions(
                payroll.getDeductions()
        );

        existingPayroll.setPaymentDate(
                payroll.getPaymentDate()
        );

        existingPayroll.setStatus(
                payroll.getStatus()
        );

        calculateNetSalary(existingPayroll);

        return payrollRepository.save(existingPayroll);
    }

    public boolean deletePayroll(String id) {

        if (!payrollRepository.existsById(id)) {
            return false;
        }

        payrollRepository.deleteById(id);

        return true;
    }

    private void calculateNetSalary(Payroll payroll) {

        double netSalary =
                payroll.getBasicSalary()
                + payroll.getAllowances()
                - payroll.getDeductions();

        payroll.setNetSalary(netSalary);
    }

    private String generatePayrollId() {

        List<Payroll> payrollList =
                payrollRepository.findAll();

        int highestNumber = 0;

        for (Payroll payroll : payrollList) {

            String id = payroll.getId();

            if (id == null) {
                continue;
            }

            if (!id.startsWith("PAY")) {
                continue;
            }

            try {

                String numberPart =
                        id.substring(3);

                int number =
                        Integer.parseInt(numberPart);

                if (number > highestNumber) {
                    highestNumber = number;
                }

            } catch (NumberFormatException ignored) {

                // Ignore invalid IDs
            }
        }

        int nextNumber =
                highestNumber + 1;

        return String.format(
                "PAY%03d",
                nextNumber
        );
    }
}