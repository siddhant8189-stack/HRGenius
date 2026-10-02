package com.hcl.HRGenius.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hcl.HRGenius.entity.Attendance;
import com.hcl.HRGenius.repository.AttendanceRepository;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    public Attendance addAttendance(Attendance attendance) {

        if (attendance.getId() == null
                || attendance.getId().trim().isEmpty()) {

            attendance.setId(generateAttendanceId());
        }

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendance() {

        return attendanceRepository.findAll();
    }

    public Attendance getAttendanceById(String id) {

        return attendanceRepository
                .findById(id)
                .orElse(null);
    }

    public Attendance updateAttendance(
            String id,
            Attendance attendance) {

        Attendance existingAttendance =
                attendanceRepository
                        .findById(id)
                        .orElse(null);

        if (existingAttendance == null) {
            return null;
        }

        existingAttendance.setEmployeeId(
                attendance.getEmployeeId());

        existingAttendance.setEmployeeName(
                attendance.getEmployeeName());

        existingAttendance.setDate(
                attendance.getDate());

        existingAttendance.setCheckIn(
                attendance.getCheckIn());

        existingAttendance.setCheckOut(
                attendance.getCheckOut());

        existingAttendance.setStatus(
                attendance.getStatus());

        existingAttendance.setRemarks(
                attendance.getRemarks());

        return attendanceRepository.save(
                existingAttendance);
    }

    public boolean deleteAttendance(String id) {

        if (!attendanceRepository.existsById(id)) {
            return false;
        }

        attendanceRepository.deleteById(id);

        return true;
    }

    private String generateAttendanceId() {

        List<Attendance> attendanceList =
                attendanceRepository.findAll();

        int highestNumber = 0;

        for (Attendance attendance : attendanceList) {

            String id = attendance.getId();

            if (id == null) {
                continue;
            }

            if (!id.startsWith("ATT")) {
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
                // Ignore IDs that are not in ATT001 format
            }
        }

        int nextNumber = highestNumber + 1;

        return String.format(
                "ATT%03d",
                nextNumber
        );
    }
}