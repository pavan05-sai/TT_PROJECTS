package com.tt.courseregistration.repository;

import com.tt.courseregistration.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    List<Registration> findAllByOrderByRegisteredAtDesc();

    boolean existsByEmailIgnoreCaseAndCourseId(String email, Long courseId);

    long countByCourseId(Long courseId);
}
