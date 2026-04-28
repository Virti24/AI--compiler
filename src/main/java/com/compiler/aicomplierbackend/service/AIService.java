package com.compiler.aicomplierbackend.service;

import com.compiler.aicomplierbackend.entity.AIRecommendation;
import com.compiler.aicomplierbackend.entity.CodeSubmission;
import com.compiler.aicomplierbackend.repository.AIRecommendationRepository;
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
public class AIService {

    private final AIRecommendationRepository aiRecommendationRepository;
    private final CodeSubmissionRepository codeSubmissionRepository;
    private final RestTemplate restTemplate;

    @Value("${sarvam.api.key}")
    private String sarvamApiKey;

    @Value("${sarvam.api.url}")
    private String sarvamApiUrl;

    public AIRecommendation generateRecommendation(Long submissionId) {
        // Fetch code submission from database
        CodeSubmission submission = codeSubmissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        // Create prompt
        String prompt = "Analyze the following " + submission.getLanguage() + " code:\n\n" +
                submission.getSourceCode() + "\n\n" +
                "Provide:\n" +
                "- Code quality score out of 100\n" +
                "- Time complexity\n" +
                "- Space complexity\n" +
                "- Bugs/errors\n" +
                "- Improvement hints\n" +
                "- Optimized code\n" +
                "- Short explanation";

        // Call Sarvam AI chat completion API
        Map<String, Object> payload = new HashMap<>();
        Map<String, Object> model = new HashMap<>();
        model.put("model", "sarvam-105b");
        List<Map<String, String>> messages = List.of(
                Map.of("role", "user", "content", prompt)
        );
        payload.put("model", "sarvam-105b");
        payload.put("messages", messages);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(sarvamApiKey);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(sarvamApiUrl, entity, Map.class);
        Map<String, Object> result = response.getBody();

        // Parse response
        List<Map<String, Object>> choices = (List<Map<String, Object>>) result.get("choices");
        Map<String, Object> choice = choices.get(0);
        Map<String, Object> message = (Map<String, Object>) choice.get("message");
        String aiResponse = (String) message.get("content");

        // Save response in AIRecommendation table
        AIRecommendation recommendation = new AIRecommendation();
        recommendation.setSubmissionId(submissionId);
        recommendation.setAiResponse(aiResponse);

        return aiRecommendationRepository.save(recommendation);
    }

    public List<AIRecommendation> getRecommendations(Long submissionId) {
        return aiRecommendationRepository.findBySubmissionId(submissionId);
    }
}
