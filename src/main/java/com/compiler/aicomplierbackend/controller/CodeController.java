package com.compiler.aicomplierbackend.controller;

import com.compiler.aicomplierbackend.dto.CodeSubmitRequest;
import com.compiler.aicomplierbackend.entity.CodeSubmission;
import com.compiler.aicomplierbackend.service.CodeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/code")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CodeController {

    private final CodeService codeService;

    @PostMapping("/submit")
    public ResponseEntity<CodeSubmission> submitCode(@RequestBody CodeSubmitRequest request) {
        CodeSubmission submission = codeService.submitCode(request);
        return ResponseEntity.ok(submission);
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<CodeSubmission>> getHistory(@PathVariable Long userId) {
        List<CodeSubmission> history = codeService.getHistory(userId);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/{submissionId}")
    public ResponseEntity<CodeSubmission> getSubmission(@PathVariable Long submissionId) {
        CodeSubmission submission = codeService.getSubmission(submissionId);
        return ResponseEntity.ok(submission);
    }
}
