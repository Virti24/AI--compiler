package com.compiler.aicomplierbackend.controller;

import com.compiler.aicomplierbackend.entity.AIRecommendation;
import com.compiler.aicomplierbackend.service.AIService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AIController {

    private final AIService aiService;

    @PostMapping("/recommend/{submissionId}")
    public ResponseEntity<AIRecommendation> generateRecommendation(@PathVariable Long submissionId) {
        AIRecommendation recommendation = aiService.generateRecommendation(submissionId);
        return ResponseEntity.ok(recommendation);
    }

    @GetMapping("/{submissionId}")
    public ResponseEntity<List<AIRecommendation>> getRecommendations(@PathVariable Long submissionId) {
        List<AIRecommendation> recommendations = aiService.getRecommendations(submissionId);
        return ResponseEntity.ok(recommendations);
    }
}
