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

import com.hcl.HRGenius.entity.Report;
import com.hcl.HRGenius.service.ReportService;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:4200")
public class ReportController {

    private final ReportService reportService;

    public ReportController(
            ReportService reportService) {

        this.reportService =
                reportService;
    }

    @GetMapping
    public ResponseEntity<List<Report>>
    getAllReports() {

        return ResponseEntity.ok(
                reportService.getAllReports()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Report>
    getReportById(
            @PathVariable String id) {

        Report report =
                reportService.getReportById(id);

        if (report == null) {
            return ResponseEntity
                    .notFound()
                    .build();
        }

        return ResponseEntity.ok(report);
    }

    @PostMapping
    public ResponseEntity<Report>
    addReport(
            @RequestBody Report report) {

        Report savedReport =
                reportService.addReport(report);

        return ResponseEntity.ok(
                savedReport
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Report>
    updateReport(
            @PathVariable String id,
            @RequestBody Report report) {

        Report updatedReport =
                reportService.updateReport(
                        id,
                        report
                );

        if (updatedReport == null) {
            return ResponseEntity
                    .notFound()
                    .build();
        }

        return ResponseEntity.ok(
                updatedReport
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>
    deleteReport(
            @PathVariable String id) {

        boolean deleted =
                reportService.deleteReport(id);

        if (!deleted) {
            return ResponseEntity
                    .notFound()
                    .build();
        }

        return ResponseEntity
                .noContent()
                .build();
    }
}