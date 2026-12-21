package com.tt.attendancetracker.repository;

import com.tt.attendancetracker.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface AttendanceRecordRepository extends JpaRepository<AttendanceRecord, Long> {

    List<AttendanceRecord> findByAttendanceDate(LocalDate date);

    Optional<AttendanceRecord> findByStudentIdAndAttendanceDate(Long studentId, LocalDate date);

    boolean existsByStudentIdAndAttendanceDate(Long studentId, LocalDate date);

    long countByAttendanceDateAndStatus(LocalDate date, AttendanceStatus status);

    void deleteByStudentId(Long studentId);
}
