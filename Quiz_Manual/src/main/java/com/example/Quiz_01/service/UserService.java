package com.example.Quiz_01.service;

import com.example.Quiz_01.entity.UserEntity;
import com.example.Quiz_01.repository.UserEntityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService implements UserDetailsService {
    @Autowired
    UserEntityRepo userEntityRepo;

    @Autowired
    PasswordEncoder passwordEncoder;

    public List<UserEntity> getAll(){
        return userEntityRepo.findAll();
    }

    public String addUser(List<UserEntity> userEntities){
        for (UserEntity userEntity : userEntities){
            userEntity.setPassword(passwordEncoder.encode(userEntity.getPassword()));
        }
        userEntityRepo.saveAll(userEntities);
        return "Added Sucessfully";
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        Optional<UserEntity> optional= userEntityRepo.findByUsername(username);
        if(optional.isEmpty()){
            throw new RuntimeException("Not Found");
        }
        else{
            UserEntity userEntity =  optional.get();
            return User.withUsername(userEntity.getUserName())
                    .password(userEntity.getPassword())
                    .roles(userEntity.getRole())
                    .build();
        }

    }

    public String deleteUser(UserEntity userEntity){
        userEntityRepo.delete(userEntity);
        return "Deleted Sucessfully";
    }

    public String deleteAll(){
        userEntityRepo.deleteAll();
        return "Deleted";
    }

    public String registerUser(UserEntity user) {
        if (userEntityRepo.findByUsername(user.getUserName()).isPresent()) {
            return "Error: Username already exists!";
        }
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("USER");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userEntityRepo.save(user);
        return "User registered successfully!";
    }

}
