package com.example.Quiz_01.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

@Entity
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("subjectId") // This will be the key in the JSON output
    private int id;

    @JsonProperty("subjectName")   // This will be the key in the JSON output
    private String subject;

    private int marks;

    public Subject(){

    }

    public Subject(String subject, int marks) {
        this.subject = subject;
        this.marks = marks;
    }

    public int getId() {
        return id;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public int getMarks() {
        return marks;
    }

    public void setMarks(int marks) {
        this.marks = marks;
    }
}
