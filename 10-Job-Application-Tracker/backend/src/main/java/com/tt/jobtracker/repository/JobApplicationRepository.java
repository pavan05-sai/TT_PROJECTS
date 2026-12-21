package com.tt.jobtracker.repository;

import com.tt.jobtracker.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    List<JobApplication> findAllByOrderByApplicationDateDescIdDesc();

    List<JobApplication> findByStatusOrderByApplicationDateDescIdDesc(ApplicationStatus status);

    long countByStatus(ApplicationStatus status);
}
