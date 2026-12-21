package com.tt.studentrecords.repository;

import com.tt.studentrecords.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByRollNumber(String rollNumber);

    Optional<Student> findByRollNumber(String rollNumber);

    List<Student> findAllByOrderByRollNumberAsc();

    List<Student> findByRollNumberContainingIgnoreCaseOrderByRollNumberAsc(String roll);

    @Query("select coalesce(avg(s.marks), 0) from Student s")
    Double averageMarks();
}
