package com.example.Quiz_01.service;

import com.example.Quiz_01.entity.Option;
import com.example.Quiz_01.entity.Question;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class AiQuizService {

    @Autowired
    private QuestionService questionService;

    private final String GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
    @Value("${ai.api.key}")
    private String apiKey;
    //here final variable must be initialized either at the time of declaration or within the class constructor.


    public List<Question> generatePreviewOnly(String subject, int numQuestions) {
        RestTemplate restTemplate = new RestTemplate();
        ObjectMapper mapper = new ObjectMapper();

        // Preparing prompt
        String prompt = String.format(
                "Generate %d unique and diverse multiple choice questions on %s. " +
                        "Ensure the questions cover different sub-topics and vary in difficulty. " +
                        "Do not repeat common or basic questions.", numQuestions, subject
        );
        Map<String, Object> requestBody = Map.of(
                "model", "llama-3.3-70b-versatile",
                "messages", List.of(
                        Map.of("role", "system", "content", "You are a JSON generator. Output strictly valid JSON only..."),
                        Map.of("role", "user", "content", prompt) // Change "user": "user" to "role": "user"
                ),
                "temperature", 1
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(GROQ_API_URL, entity, String.class);
            JsonNode root = mapper.readTree(response.getBody());
            String content = root.path("choices").get(0).path("message").path("content").asText();

            // Remove markdow_n code blocks (```json ... ```) if they exist
            if (content.contains("```")) {
                content = content.replaceAll("```json", "").replaceAll("```", "").trim();
            }

            JsonNode quizData = mapper.readTree(content);
            List<Question> previewQuestions = new ArrayList<>();

            for (JsonNode qNode : quizData.path("questions")) {
                Question question = new Question();
                question.setQuestionText(qNode.path("question").asText());
                question.setCorrectAnswer(qNode.path("answer").asText());
                question.setSubject(subject);

                List<Option> options = new ArrayList<>();
                // Verify the AI returns "options" as an array of strings
                for (JsonNode oNode : qNode.path("options")) {
                    // This relies on public Option(String optionText) constructor
                    options.add(new Option(oNode.asText()));
                }
                question.setOptions(options);
                previewQuestions.add(question);
            }
            return previewQuestions;
        } catch (Exception e) {
            throw new RuntimeException("AI Generation failed: " + e.getMessage());
        }
    }
}
