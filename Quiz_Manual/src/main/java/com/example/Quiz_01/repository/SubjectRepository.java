package com.example.Quiz_01.repository;

import com.example.Quiz_01.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


public interface SubjectRepository extends JpaRepository<Subject, Integer> {
}
