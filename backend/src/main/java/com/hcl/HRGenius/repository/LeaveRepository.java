package com.hcl.HRGenius.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hcl.HRGenius.entity.Leave;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, String> {
}