package com.tt.billingapp.repository;

import com.tt.billingapp.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {

    List<Bill> findTop20ByOrderByCreatedAtDesc();
}
