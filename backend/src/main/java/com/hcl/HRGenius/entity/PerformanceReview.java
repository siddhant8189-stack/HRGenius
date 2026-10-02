package com.hcl.HRGenius.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "performance_reviews")
public class PerformanceReview {

    @Id
    private String id;

    private String employeeId;
    private String employeeName;
    private String department;
    private String reviewPeriod;
    private double rating;
    private String reviewer;
    private String status;
    private String comments;


    public PerformanceReview() {
    }


    public PerformanceReview(
            String id,
            String employeeId,
            String employeeName,
            String department,
            String reviewPeriod,
            double rating,
            String reviewer,
            String status,
            String comments) {

        this.id = id;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.department = department;
        this.reviewPeriod = reviewPeriod;
        this.rating = rating;
        this.reviewer = reviewer;
        this.status = status;
        this.comments = comments;
    }


    public String getId() {
        return id;
    }


    public void setId(String id) {
        this.id = id;
    }


    public String getEmployeeId() {
        return employeeId;
    }


    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }


    public String getEmployeeName() {
        return employeeName;
    }


    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }


    public String getDepartment() {
        return department;
    }


    public void setDepartment(String department) {
        this.department = department;
    }


    public String getReviewPeriod() {
        return reviewPeriod;
    }


    public void setReviewPeriod(String reviewPeriod) {
        this.reviewPeriod = reviewPeriod;
    }


    public double getRating() {
        return rating;
    }


    public void setRating(double rating) {
        this.rating = rating;
    }


    public String getReviewer() {
        return reviewer;
    }


    public void setReviewer(String reviewer) {
        this.reviewer = reviewer;
    }


    public String getStatus() {
        return status;
    }


    public void setStatus(String status) {
        this.status = status;
    }


    public String getComments() {
        return comments;
    }


    public void setComments(String comments) {
        this.comments = comments;
    }

}