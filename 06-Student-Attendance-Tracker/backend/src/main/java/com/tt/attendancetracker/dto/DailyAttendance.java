package com.tt.attendancetracker.dto;

import com.tt.attendancetracker.entity.*;
import com.tt.attendancetracker.repository.*;
import com.tt.attendancetracker.dto.*;
import com.tt.attendancetracker.exception.*;
import com.tt.attendancetracker.service.*;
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

public record DailyAttendance(LocalDate date, long totalStudents, long present, long absent, long notMarked, List<AttendanceRow> rows) {
}
