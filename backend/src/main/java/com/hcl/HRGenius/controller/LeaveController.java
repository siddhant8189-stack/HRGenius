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

import com.hcl.HRGenius.entity.Leave;
import com.hcl.HRGenius.service.LeaveService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:4200")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }


    @GetMapping
    public ResponseEntity<List<Leave>> getAllLeaves() {

        return ResponseEntity.ok(
                leaveService.getAllLeaves()
        );
    }


    @GetMapping("/{id}")
    public ResponseEntity<Leave> getLeaveById(
            @PathVariable String id) {

        Leave leave =
                leaveService.getLeaveById(id);

        if (leave == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(leave);
    }


    @PostMapping
    public ResponseEntity<Leave> addLeave(
            @RequestBody Leave leave) {

        Leave savedLeave =
                leaveService.addLeave(leave);

        return ResponseEntity.ok(savedLeave);
    }


    @PutMapping("/{id}")
    public ResponseEntity<Leave> updateLeave(
            @PathVariable String id,
            @RequestBody Leave leave) {

        Leave updatedLeave =
                leaveService.updateLeave(
                        id,
                        leave
                );

        if (updatedLeave == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedLeave);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLeave(
            @PathVariable String id) {

        boolean deleted =
                leaveService.deleteLeave(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}