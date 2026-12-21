package com.tt.studentfeedback.repository;

import com.tt.studentfeedback.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findAllByOrderBySubmittedAtDesc();

    List<Feedback> findByRatingOrderBySubmittedAtDesc(Integer rating);

    long countByRating(Integer rating);

    @Query("select avg(f.rating) from Feedback f")
    Double averageRating();
}
