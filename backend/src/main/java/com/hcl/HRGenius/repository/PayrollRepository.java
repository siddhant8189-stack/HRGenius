package com.hcl.HRGenius.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hcl.HRGenius.entity.Payroll;

@Repository
public interface PayrollRepository extends JpaRepository<Payroll, String> {
}