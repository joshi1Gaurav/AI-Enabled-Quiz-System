package com.example.Quiz_01.controller;

import com.example.Quiz_01.entity.Question;
import com.example.Quiz_01.entity.UserEntity;
import com.example.Quiz_01.service.AdminService;
import com.example.Quiz_01.service.AiQuizService;
import com.example.Quiz_01.service.QuestionService;
import com.example.Quiz_01.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.kafka.KafkaProperties;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    AdminService adminService;

    @Autowired
    QuestionService questionService;

    @Autowired
    AiQuizService aiQuizService;

    @GetMapping("/dashboard")
    public String adminEndpoint() {
        return "Admin - Fund transfer access granted!";
    }

    @GetMapping("/{subject}")
    public List<Question> getJavaQuestionData(@PathVariable String subject){
        return questionService.getQuestionBySubject(subject);
    }

    @PostMapping("/{subject}/add")
    public String addQuestions(@PathVariable String subject, @RequestBody List<Question> questions) {
        questionService.addQuestion(subject, questions);
        return "added";
    }

    @GetMapping("/allquiz")
    public List<String> getAllSubject(){
        return questionService.getAllSubjectData();
    }

    @GetMapping("/all")
    public List<UserEntity> getAllData(){
        return adminService.getAllUser();
    }

//    @PostMapping("/generate-ai")
//    public String generateAiQuiz(@RequestParam String subject, @RequestParam int count) {
//        return aiQuizService.generateAndSaveAiQuiz(subject, count);
//    }


    @DeleteMapping("/quiz/{subject}")
    public ResponseEntity<String> deleteQuiz(@PathVariable String subject) {
        questionService.deleteBySubject(subject);
        return ResponseEntity.ok("Quiz for " + subject + " deleted successfully.");
    }


    @PutMapping("/question/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable int id, @RequestBody Question updatedQuestion) {
        Question question = questionService.updateQuestion(id, updatedQuestion);
        return ResponseEntity.ok(question);
    }
    @GetMapping("/ai/preview")
    public List<Question> getAiPreview(@RequestParam String subject, @RequestParam int count) {
        // but return the List<Question> instead of saving it to the database immediately.
        return aiQuizService.generatePreviewOnly(subject, count);
    }
}
