package com.tt.studentrecords.dto;

import com.tt.studentrecords.entity.*;
import com.tt.studentrecords.repository.*;
import com.tt.studentrecords.dto.*;
import com.tt.studentrecords.exception.*;
import com.tt.studentrecords.service.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

public record StudentStats(long totalStudents, double averageMarks) {
}
