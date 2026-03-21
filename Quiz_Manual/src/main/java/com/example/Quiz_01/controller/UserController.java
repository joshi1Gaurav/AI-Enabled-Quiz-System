package com.example.Quiz_01.controller;

import com.example.Quiz_01.entity.Question;
import com.example.Quiz_01.entity.Result;
import com.example.Quiz_01.entity.Subject;
import com.example.Quiz_01.entity.UserResponse;
import com.example.Quiz_01.service.QuestionService;
import com.example.Quiz_01.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    QuestionService questionService;

    @GetMapping("/user/dashboard")
    public String userDashboard() {
        return "User - Dashboard access granted!";
    }

    @GetMapping("/{subject}")
    public List<Question> getJavaQuestionData(@PathVariable String subject){
        return questionService.getQuestionBySubject(subject);
    }

    @PostMapping("/{subject}/submit")
    public ResponseEntity<Result> submitQuiz(@PathVariable String subject, @RequestBody UserResponse userResponse) {
        Result result = questionService.calculateScore(subject, userResponse);
        return ResponseEntity.ok(result);
    }





    // Renamed this to be more specific, e.g., /quiz/{subject}
    @GetMapping("/quiz/{subject}")
    public List<Question> getQuizQuestions(@PathVariable String subject){
        return questionService.getQuestionBySubject(subject);
    }

    @GetMapping("/allquiz")
    public List<String> getAllSubject(){
        return questionService.getAllSubjectData();
    }




}
