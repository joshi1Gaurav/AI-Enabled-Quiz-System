package com.example.Quiz_01.service;

import com.example.Quiz_01.entity.UserEntity;
import com.example.Quiz_01.repository.UserEntityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {
    @Autowired
    UserEntityRepo userEntityRepo;

    public List<UserEntity> getAllUser() {
        return userEntityRepo.findAll()
                .stream()
                .filter(x -> x.getRole().equalsIgnoreCase("USER"))
                .collect(Collectors.toList());
    }

}
