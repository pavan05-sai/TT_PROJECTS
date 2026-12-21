package com.tt.studentfeedback.dto;

import com.tt.studentfeedback.entity.*;
import com.tt.studentfeedback.repository.*;
import com.tt.studentfeedback.dto.*;
import com.tt.studentfeedback.exception.*;
import com.tt.studentfeedback.service.*;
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

public record FeedbackSummary(long totalFeedback, double averageRating, Map<Integer, Long> distribution) {
}
