package com.hcl.HRGenius.repository;

import com.hcl.HRGenius.entity.PerformanceReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PerformanceReviewRepository
        extends JpaRepository<PerformanceReview, String> {
}