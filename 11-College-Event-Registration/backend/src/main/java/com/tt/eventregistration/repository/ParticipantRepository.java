package com.tt.eventregistration.repository;

import com.tt.eventregistration.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface ParticipantRepository extends JpaRepository<Participant, Long> {

    List<Participant> findByEventIdOrderByRegisteredAtAsc(Long eventId);

    long countByEventId(Long eventId);

    boolean existsByEventIdAndEmailIgnoreCase(Long eventId, String email);

    void deleteByEventId(Long eventId);
}
