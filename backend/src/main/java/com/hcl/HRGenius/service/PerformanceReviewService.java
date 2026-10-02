package com.hcl.HRGenius.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hcl.HRGenius.entity.PerformanceReview;
import com.hcl.HRGenius.repository.PerformanceReviewRepository;

@Service
public class PerformanceReviewService {

    private final PerformanceReviewRepository performanceReviewRepository;

    public PerformanceReviewService(
            PerformanceReviewRepository performanceReviewRepository) {

        this.performanceReviewRepository =
                performanceReviewRepository;
    }


    public PerformanceReview addPerformanceReview(
            PerformanceReview performanceReview) {

        if (performanceReview.getId() == null
                || performanceReview.getId().trim().isEmpty()) {

            performanceReview.setId(
                    generatePerformanceReviewId()
            );
        }

        return performanceReviewRepository.save(
                performanceReview
        );
    }


    public List<PerformanceReview> getAllPerformanceReviews() {

        return performanceReviewRepository.findAll();

    }


    public PerformanceReview getPerformanceReviewById(
            String id) {

        return performanceReviewRepository
                .findById(id)
                .orElse(null);

    }


    public PerformanceReview updatePerformanceReview(
            String id,
            PerformanceReview performanceReview) {

        PerformanceReview existingReview =
                performanceReviewRepository
                        .findById(id)
                        .orElse(null);

        if (existingReview == null) {
            return null;
        }


        existingReview.setEmployeeId(
                performanceReview.getEmployeeId()
        );


        existingReview.setEmployeeName(
                performanceReview.getEmployeeName()
        );


        existingReview.setDepartment(
                performanceReview.getDepartment()
        );


        existingReview.setReviewPeriod(
                performanceReview.getReviewPeriod()
        );


        existingReview.setRating(
                performanceReview.getRating()
        );


        existingReview.setReviewer(
                performanceReview.getReviewer()
        );


        existingReview.setStatus(
                performanceReview.getStatus()
        );


        existingReview.setComments(
                performanceReview.getComments()
        );


        return performanceReviewRepository.save(
                existingReview
        );
    }


    public boolean deletePerformanceReview(
            String id) {

        if (!performanceReviewRepository.existsById(id)) {
            return false;
        }

        performanceReviewRepository.deleteById(id);

        return true;
    }


    private String generatePerformanceReviewId() {

        List<PerformanceReview> reviewList =
                performanceReviewRepository.findAll();


        int highestNumber = 0;


        for (PerformanceReview review : reviewList) {

            String id = review.getId();


            if (id == null) {
                continue;
            }


            if (!id.startsWith("REV")) {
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

                // Ignore invalid IDs
            }

        }


        int nextNumber =
                highestNumber + 1;


        return String.format(
                "REV%03d",
                nextNumber
        );

    }

}