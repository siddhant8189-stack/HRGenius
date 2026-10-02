package com.hcl.HRGenius.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "job_openings")
public class JobOpening {

    @Id
    private String id;

    private String jobTitle;
    private String department;
    private String location;
    private String employmentType;
    private String experience;
    private String salary;
    private String description;
    private String status;

    // New fields
    private Integer vacancies;
    private String applicationDeadline;
    private String requiredSkills;

    public JobOpening() {
    }

    public JobOpening(
            String id,
            String jobTitle,
            String department,
            String location,
            String employmentType,
            String experience,
            String salary,
            String description,
            String status,
            Integer vacancies,
            String applicationDeadline,
            String requiredSkills) {

        this.id = id;
        this.jobTitle = jobTitle;
        this.department = department;
        this.location = location;
        this.employmentType = employmentType;
        this.experience = experience;
        this.salary = salary;
        this.description = description;
        this.status = status;
        this.vacancies = vacancies;
        this.applicationDeadline = applicationDeadline;
        this.requiredSkills = requiredSkills;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getEmploymentType() {
        return employmentType;
    }

    public void setEmploymentType(String employmentType) {
        this.employmentType = employmentType;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }

    public String getSalary() {
        return salary;
    }

    public void setSalary(String salary) {
        this.salary = salary;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getVacancies() {
        return vacancies;
    }

    public void setVacancies(Integer vacancies) {
        this.vacancies = vacancies;
    }

    public String getApplicationDeadline() {
        return applicationDeadline;
    }

    public void setApplicationDeadline(String applicationDeadline) {
        this.applicationDeadline = applicationDeadline;
    }

    public String getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(String requiredSkills) {
        this.requiredSkills = requiredSkills;
    }
}