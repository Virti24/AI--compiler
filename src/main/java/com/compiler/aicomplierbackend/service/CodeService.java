package com.compiler.aicomplierbackend.service;

import com.compiler.aicomplierbackend.dto.CodeSubmitRequest;
import com.compiler.aicomplierbackend.entity.CodeSubmission;
import com.compiler.aicomplierbackend.repository.CodeSubmissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CodeService {

    private final CodeSubmissionRepository codeSubmissionRepository;
    private final RestTemplate restTemplate;

    @Value("${judge0.api.url}")
    private String judge0ApiUrl;

    public CodeSubmission submitCode(CodeSubmitRequest request) {
        // Validate userId, language, sourceCode
        if (request.getUserId() == null) {
            throw new RuntimeException("User ID cannot be null");
        }
        if (request.getLanguage() == null || request.getLanguage().trim().isEmpty()) {
            throw new RuntimeException("Language cannot be empty");
        }
        if (request.getSourceCode() == null || request.getSourceCode().trim().isEmpty()) {
            throw new RuntimeException("Source code cannot be empty");
        }
        if (request.getSourceCode().length() > 10000) {
            throw new RuntimeException("Source code too large");
        }
        if (request.getSourceCode().contains("Runtime.getRuntime") ||
            request.getSourceCode().contains("System.exit") ||
            request.getSourceCode().contains("ProcessBuilder")) {
            throw new RuntimeException("Unsafe code detected");
        }

        // Map language to Judge0 language IDs
        Integer languageId = getLanguageId(request.getLanguage());
        if (languageId == null) {
            throw new RuntimeException("Unsupported language: " + request.getLanguage());
        }

        // Call Judge0 API
        Map<String, Object> payload = new HashMap<>();
        payload.put("source_code", request.getSourceCode());
        payload.put("language_id", languageId);
        if (request.getInputData() != null && !request.getInputData().isEmpty()) {
            payload.put("stdin", request.getInputData());
        }

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(judge0ApiUrl, entity, Map.class);
        Map<String, Object> result = response.getBody();

        // Parse response
        String stdout = (String) result.get("stdout");
        String stderr = (String) result.get("stderr");
        String compileOutput = (String) result.get("compile_output");
        Map<String, Object> status = (Map<String, Object>) result.get("status");
        String statusDesc = (String) status.get("description");
        String time = result.get("time") != null ? result.get("time").toString() : null;
        Integer memory = (Integer) result.get("memory");

        // Save real execution result in CodeSubmission table
        CodeSubmission submission = new CodeSubmission();
        submission.setUserId(request.getUserId());
        submission.setLanguage(request.getLanguage());
        submission.setJudge0LanguageId(languageId);
        submission.setSourceCode(request.getSourceCode());
        submission.setInputData(request.getInputData());
        submission.setOutputData(stdout);
        submission.setErrorMessage(stderr != null ? stderr : compileOutput);
        submission.setStatus(statusDesc);
        submission.setExecutionTime(time);
        submission.setMemoryUsed(memory);

        return codeSubmissionRepository.save(submission);
    }

    private Integer getLanguageId(String language) {
        switch (language.toLowerCase()) {
            case "java": return 62;
            case "python": return 71;
            case "c": return 50;
            case "cpp":
            case "c++": return 54;
            default: return null;
        }
    }

    public List<CodeSubmission> getHistory(Long userId) {
        return codeSubmissionRepository.findByUserId(userId);
    }

    public CodeSubmission getSubmission(Long submissionId) {
        return codeSubmissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
    }
}
