package com.tt.miniprojects.repository;

import com.tt.miniprojects.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface StudentProjectRepository extends JpaRepository<StudentProject, Long> {

    List<StudentProject> findAllByOrderByDeadlineAscIdAsc();

    List<StudentProject> findByStatusOrderByDeadlineAscIdAsc(ProjectStatus status);

    long countByStatus(ProjectStatus status);
}
