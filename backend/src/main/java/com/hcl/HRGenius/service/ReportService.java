package com.hcl.HRGenius.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hcl.HRGenius.entity.Report;
import com.hcl.HRGenius.repository.ReportRepository;

@Service
public class ReportService {

    private final ReportRepository reportRepository;

    public ReportService(
            ReportRepository reportRepository) {

        this.reportRepository =
                reportRepository;
    }

    public Report addReport(
            Report report) {

        if (report.getId() == null
                || report.getId().trim().isEmpty()) {

            report.setId(
                    generateReportId()
            );
        }

        return reportRepository.save(report);
    }

    public List<Report> getAllReports() {

        return reportRepository.findAll();
    }

    public Report getReportById(
            String id) {

        return reportRepository
                .findById(id)
                .orElse(null);
    }

    public Report updateReport(
            String id,
            Report report) {

        Report existingReport =
                reportRepository
                        .findById(id)
                        .orElse(null);

        if (existingReport == null) {
            return null;
        }

        existingReport.setReportName(
                report.getReportName()
        );

        existingReport.setReportType(
                report.getReportType()
        );

        existingReport.setGeneratedBy(
                report.getGeneratedBy()
        );

        existingReport.setGeneratedDate(
                report.getGeneratedDate()
        );

        existingReport.setStatus(
                report.getStatus()
        );

        existingReport.setDescription(
                report.getDescription()
        );

        return reportRepository.save(
                existingReport
        );
    }

    public boolean deleteReport(
            String id) {

        if (!reportRepository.existsById(id)) {
            return false;
        }

        reportRepository.deleteById(id);

        return true;
    }

    private String generateReportId() {

        List<Report> reportList =
                reportRepository.findAll();

        int highestNumber = 0;

        for (Report report : reportList) {

            String id = report.getId();

            if (id == null) {
                continue;
            }

            if (!id.startsWith("REP")) {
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
                // Ignore invalid report IDs
            }
        }

        int nextNumber =
                highestNumber + 1;

        return String.format(
                "REP%03d",
                nextNumber
        );
    }
}