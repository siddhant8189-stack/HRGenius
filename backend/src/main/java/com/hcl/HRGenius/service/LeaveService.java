package com.hcl.HRGenius.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hcl.HRGenius.entity.Leave;
import com.hcl.HRGenius.repository.LeaveRepository;

@Service
public class LeaveService {

    private final LeaveRepository leaveRepository;

    public LeaveService(LeaveRepository leaveRepository) {
        this.leaveRepository = leaveRepository;
    }

    public Leave addLeave(Leave leave) {

        if (leave.getId() == null
                || leave.getId().trim().isEmpty()) {

            leave.setId(generateLeaveId());
        }

        return leaveRepository.save(leave);
    }


    public List<Leave> getAllLeaves() {

        return leaveRepository.findAll();
    }


    public Leave getLeaveById(String id) {

        return leaveRepository.findById(id).orElse(null);
    }


    public Leave updateLeave(
            String id,
            Leave leave) {

        Leave existingLeave =
                leaveRepository.findById(id).orElse(null);

        if (existingLeave == null) {
            return null;
        }

        existingLeave.setEmployeeId(
                leave.getEmployeeId()
        );

        existingLeave.setEmployeeName(
                leave.getEmployeeName()
        );

        existingLeave.setLeaveType(
                leave.getLeaveType()
        );

        existingLeave.setStartDate(
                leave.getStartDate()
        );

        existingLeave.setEndDate(
                leave.getEndDate()
        );

        existingLeave.setNumberOfDays(
                leave.getNumberOfDays()
        );

        existingLeave.setReason(
                leave.getReason()
        );

        existingLeave.setStatus(
                leave.getStatus()
        );

        existingLeave.setAppliedDate(
                leave.getAppliedDate()
        );

        existingLeave.setRemarks(
                leave.getRemarks()
        );

        return leaveRepository.save(existingLeave);
    }


    public boolean deleteLeave(String id) {

        if (!leaveRepository.existsById(id)) {
            return false;
        }

        leaveRepository.deleteById(id);

        return true;
    }


    private String generateLeaveId() {

        List<Leave> leaveList =
                leaveRepository.findAll();

        int highestNumber = 0;

        for (Leave leave : leaveList) {

            String id = leave.getId();

            if (id == null) {
                continue;
            }

            if (!id.startsWith("LEAVE")) {
                continue;
            }

            try {

                String numberPart =
                        id.substring(5);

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
                "LEAVE%03d",
                nextNumber
        );
    }
}