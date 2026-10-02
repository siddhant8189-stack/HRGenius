package com.hcl.HRGenius.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hcl.HRGenius.entity.Attendance;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, String> {
}