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

import com.hcl.HRGenius.entity.PerformanceReview;
import com.hcl.HRGenius.service.PerformanceReviewService;

@RestController
@RequestMapping("/api/performance")
@CrossOrigin(origins = "http://localhost:4200")
public class PerformanceReviewController {

    private final PerformanceReviewService performanceReviewService;

    public PerformanceReviewController(
            PerformanceReviewService performanceReviewService) {

        this.performanceReviewService =
                performanceReviewService;
    }


    @GetMapping
    public ResponseEntity<List<PerformanceReview>>
    getAllPerformanceReviews() {

        return ResponseEntity.ok(
                performanceReviewService
                        .getAllPerformanceReviews()
        );

    }


    @GetMapping("/{id}")
    public ResponseEntity<PerformanceReview>
    getPerformanceReviewById(
            @PathVariable String id) {

        PerformanceReview review =
                performanceReviewService
                        .getPerformanceReviewById(id);


        if (review == null) {

            return ResponseEntity
                    .notFound()
                    .build();

        }


        return ResponseEntity.ok(review);

    }


    @PostMapping
    public ResponseEntity<PerformanceReview>
    addPerformanceReview(
            @RequestBody PerformanceReview performanceReview) {

        PerformanceReview savedReview =
                performanceReviewService
                        .addPerformanceReview(
                                performanceReview
                        );


        return ResponseEntity.ok(savedReview);

    }


    @PutMapping("/{id}")
    public ResponseEntity<PerformanceReview>
    updatePerformanceReview(
            @PathVariable String id,
            @RequestBody PerformanceReview performanceReview) {

        PerformanceReview updatedReview =
                performanceReviewService
                        .updatePerformanceReview(
                                id,
                                performanceReview
                        );


        if (updatedReview == null) {

            return ResponseEntity
                    .notFound()
                    .build();

        }


        return ResponseEntity.ok(updatedReview);

    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void>
    deletePerformanceReview(
            @PathVariable String id) {

        boolean deleted =
                performanceReviewService
                        .deletePerformanceReview(id);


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