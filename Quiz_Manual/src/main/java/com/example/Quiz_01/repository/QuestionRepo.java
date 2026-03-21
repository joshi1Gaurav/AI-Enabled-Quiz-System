package com.example.Quiz_01.repository;

import com.example.Quiz_01.entity.Question;
import com.example.Quiz_01.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepo extends JpaRepository<Question, Integer> {
    List<Question> findBySubject(String subject) ;
}
