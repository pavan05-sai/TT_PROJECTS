package com.tt.trainingbatch.repository;

import com.tt.trainingbatch.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface BatchRepository extends JpaRepository<Batch, Long> {

    boolean existsByBatchNameIgnoreCase(String batchName);

    List<Batch> findAllByOrderByStartDateDescIdDesc();
}
