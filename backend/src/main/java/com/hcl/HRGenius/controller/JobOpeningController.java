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

import com.hcl.HRGenius.entity.JobOpening;
import com.hcl.HRGenius.service.JobOpeningService;

@RestController
@RequestMapping("/api/job-openings")
@CrossOrigin(origins = "http://localhost:4200")
public class JobOpeningController {

    private final JobOpeningService jobOpeningService;

    public JobOpeningController(JobOpeningService jobOpeningService) {
        this.jobOpeningService = jobOpeningService;
    }

    @GetMapping
    public ResponseEntity<List<JobOpening>> getAllJobOpenings() {

        return ResponseEntity.ok(
                jobOpeningService.getAllJobOpenings()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobOpening> getJobOpeningById(
            @PathVariable String id) {

        JobOpening jobOpening =
                jobOpeningService.getJobOpeningById(id);

        if (jobOpening == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(jobOpening);
    }

    @PostMapping
    public ResponseEntity<JobOpening> addJobOpening(
            @RequestBody JobOpening jobOpening) {

        JobOpening savedJobOpening =
                jobOpeningService.addJobOpening(jobOpening);

        return ResponseEntity.ok(savedJobOpening);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobOpening> updateJobOpening(
            @PathVariable String id,
            @RequestBody JobOpening jobOpening) {

        JobOpening updatedJobOpening =
                jobOpeningService.updateJobOpening(
                        id,
                        jobOpening
                );

        if (updatedJobOpening == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedJobOpening);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJobOpening(
            @PathVariable String id) {

        boolean deleted =
                jobOpeningService.deleteJobOpening(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}