package com.example.Quiz_01.controller;

import com.example.Quiz_01.entity.JWTResponse;
import com.example.Quiz_01.entity.LoginDto;
import com.example.Quiz_01.entity.UserEntity;
import com.example.Quiz_01.service.UserService;
import com.example.Quiz_01.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

    @RestController
    @RequestMapping("/auth")
    public class WebController {

        @Autowired
        AuthenticationManager authenticationManager;

        @Autowired
        UserDetailsService userDetailsService;



        @Autowired
        JwtUtil jwtUtil;

        @Autowired
        UserService userService;

        @PostMapping("/login")
        public ResponseEntity<?> login(@RequestBody LoginDto loginDto){
            String username = loginDto.getUsername();
            String password = loginDto.getPassword();

            try {
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(username, password)
                );
                String token =   jwtUtil.generateToken(username);
                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                String role = userDetails.getAuthorities()
                        .stream()
                        .map(GrantedAuthority::getAuthority)
                        .map(auth -> auth.replace("ROLE_", ""))
                        .collect(Collectors.joining(","));
                //.orElse(null);

                return ResponseEntity.ok(new JWTResponse(token, role,username));
            } catch (AuthenticationException e) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body("Invalid credentials!");
            }
        }





        @GetMapping("/all")
        public List<UserEntity> getAllData(){
            return userService.getAll();
        }

        @PostMapping("/add")
        public String addUserData(@RequestBody List<UserEntity> userEntity){
            return userService.addUser(userEntity);
        }

        @PostMapping("/delete")
        public String deleteUserData(@RequestBody UserEntity userEntity){
            return userService.deleteUser(userEntity);
        }

        @GetMapping("/deleteAll")
        public String deleteAllData(){
            return userService.deleteAll();
        }

        @PostMapping("/register")
        public ResponseEntity<String> register(@RequestBody UserEntity userEntity) {
            String result = userService.registerUser(userEntity);
            if (result.startsWith("Error")) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
            }
            return ResponseEntity.ok(result);
        }
    }



