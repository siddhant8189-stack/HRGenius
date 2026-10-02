package com.hcl.HRGenius.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hcl.HRGenius.entity.JobOpening;
import com.hcl.HRGenius.repository.JobOpeningRepository;

@Service
public class JobOpeningService {

    private final JobOpeningRepository jobOpeningRepository;

    public JobOpeningService(JobOpeningRepository jobOpeningRepository) {
        this.jobOpeningRepository = jobOpeningRepository;
    }

    public JobOpening addJobOpening(JobOpening jobOpening) {

        // Generate Job ID automatically if no ID was provided
        if (jobOpening.getId() == null
                || jobOpening.getId().trim().isEmpty()) {

            jobOpening.setId(generateJobId());
        }

        return jobOpeningRepository.save(jobOpening);
    }

    public List<JobOpening> getAllJobOpenings() {

        return jobOpeningRepository.findAll();
    }

    public JobOpening getJobOpeningById(String id) {

        return jobOpeningRepository
                .findById(id)
                .orElse(null);
    }

    public JobOpening updateJobOpening(
            String id,
            JobOpening jobOpening) {

        JobOpening existingJobOpening =
                jobOpeningRepository
                        .findById(id)
                        .orElse(null);

        if (existingJobOpening == null) {
            return null;
        }

        existingJobOpening.setJobTitle(
                jobOpening.getJobTitle());

        existingJobOpening.setDepartment(
                jobOpening.getDepartment());

        existingJobOpening.setLocation(
                jobOpening.getLocation());

        existingJobOpening.setEmploymentType(
                jobOpening.getEmploymentType());

        existingJobOpening.setExperience(
                jobOpening.getExperience());

        existingJobOpening.setSalary(
                jobOpening.getSalary());

        existingJobOpening.setDescription(
                jobOpening.getDescription());

        existingJobOpening.setStatus(
                jobOpening.getStatus());

        existingJobOpening.setVacancies(
                jobOpening.getVacancies());

        existingJobOpening.setApplicationDeadline(
                jobOpening.getApplicationDeadline());

        existingJobOpening.setRequiredSkills(
                jobOpening.getRequiredSkills());

        return jobOpeningRepository.save(
                existingJobOpening);
    }

    public boolean deleteJobOpening(String id) {

        if (!jobOpeningRepository.existsById(id)) {
            return false;
        }

        jobOpeningRepository.deleteById(id);

        return true;
    }

    private String generateJobId() {

        List<JobOpening> jobs =
                jobOpeningRepository.findAll();

        int highestNumber = 0;

        for (JobOpening job : jobs) {

            String id = job.getId();

            if (id == null) {
                continue;
            }

            if (!id.startsWith("JOB")) {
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
                // Ignore IDs that are not in JOB001 format
            }
        }

        int nextNumber = highestNumber + 1;

        return String.format(
                "JOB%03d",
                nextNumber
        );
    }
}