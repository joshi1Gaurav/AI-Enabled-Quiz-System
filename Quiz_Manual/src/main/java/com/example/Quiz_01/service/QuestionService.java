package com.example.Quiz_01.service;

import com.example.Quiz_01.entity.*;
import com.example.Quiz_01.repository.QuestionRepo;
import com.example.Quiz_01.repository.UserEntityRepo;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class QuestionService {

    @Autowired
    QuestionRepo questionRepo;

    @Autowired
    UserEntityRepo userEntityRepo;

    public void addQuestion(String subject , List<Question> questions){
        for(Question question: questions){
            question.setSubject(subject);
        }
        questionRepo.saveAll(questions);
    }
    public List<Question> getQuestionBySubject(String subject){
        return questionRepo.findBySubject(subject);
    }



    public List<String> getAllSubjectData(){

      List<Question> questions = questionRepo.findAll();
       return questions.stream()
               .map(question -> question.getSubject())
               .distinct()
               .collect(Collectors.toList());

    }

//    public Result calculateScore(String subject,UserResponse userResponse){
//       List<Question> questions = questionRepo.findBySubject(subject);
//
//        int correctAnswers = questions.stream()
//                .filter(q->userResponse.getAnswers().stream().anyMatch(a->))
//    }

    public Result calculateScore(String subject, UserResponse userResponse) {
        List<Question> questions = questionRepo.findBySubject(subject);
        int correctAnswers = 0;

        for (Question question : questions) {
            for (Answer answer : userResponse.getAnswers()) {
                if (question.getId() == answer.getQuestionId()) {
                    if (question.getCorrectAnswer().equals(answer.getSubmittedAnswer())) {
                        correctAnswers++;
                    }
                }
            }
        }

        int totalQuestions = questions.size();
        double score = ((double) correctAnswers / totalQuestions) * 100;

// --- Start of New Logic to Save the Result ---

// 1. Get the username of the currently authenticated user

        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username;
        if (principal instanceof UserDetails) {
            username = ((UserDetails)principal).getUsername();
        } else {
            username = principal.toString();
        }

//     String username =   ((UserDetails)SecurityContextHolder.getContext()
//                        .getAuthentication()
//                        .getPrincipal()).getUsername();




// UserEntity userEntity = (UserEntity)SecurityContextHolder.getContext().getAuthentication().getPrincipal();
// String userName = userEntity.getUserName();

        userEntityRepo.findByUsername(username).ifPresent(user->{
            Subject newResult = new Subject(subject,(int)score);
            user.getSubjects().add(newResult);

            userEntityRepo.save(user);


        });



        Result result = new Result();
        result.setCorrectAnswers(correctAnswers);
        result.setTotalQuestions(totalQuestions);
        result.setScore(score);

        return result;
    }
    @Transactional
    public void deleteBySubject(String subject) {
        List<Question> questions = questionRepo.findBySubject(subject);
        questionRepo.deleteAll(questions); // Deletes all questions associated with that subject
    }

    public Question updateQuestion(int id, Question updatedData) {
        return questionRepo.findById(id).map(q -> {
            q.setQuestionText(updatedData.getQuestionText());
            q.setCorrectAnswer(updatedData.getCorrectAnswer());
            q.setOptions(updatedData.getOptions());
            return questionRepo.save(q);
        }).orElseThrow(() -> new RuntimeException("Question not found"));
    }


    }

