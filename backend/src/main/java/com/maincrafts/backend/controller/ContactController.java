package com.maincrafts.backend.controller;

import com.maincrafts.backend.model.ContactRequest;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class ContactController {

    @PostMapping("/api/contact")
    public String submitContact(@RequestBody ContactRequest contact) {

        System.out.println("===== NEW CONTACT SUBMISSION =====");

        System.out.println("Name: " + contact.getName());

        System.out.println("Email: " + contact.getEmail());

        System.out.println("Message: " + contact.getMessage());

        System.out.println("==================================");

        return "Contact form submitted successfully!";

    }
}
