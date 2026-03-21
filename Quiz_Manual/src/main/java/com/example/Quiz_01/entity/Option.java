package com.example.Quiz_01.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "option_table")
public class Option {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(columnDefinition = "TEXT")
    private String optionText;

    public String getOptionText() {
        return optionText;
    }

    public Option(String optionText) {
        this.optionText = optionText;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }



    public void setOptionText(String optionText) {
        this.optionText = optionText;
    }

    public Option(){

    }
}
