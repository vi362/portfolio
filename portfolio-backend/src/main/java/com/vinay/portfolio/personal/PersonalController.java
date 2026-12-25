package com.vinay.portfolio.personal;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class PersonalController {

    private final PersonalService personalService;

    public PersonalController(PersonalService personalService) {
        this.personalService = personalService;
    }

    // Public API: get published portfolio details
    @GetMapping("/public/personal")
    public ResponseEntity<Personal> getPublicProfile() {

        return ResponseEntity.ok(
                personalService.getPublishedProfile()
        );
    }

    // Admin API: get all profiles
    @GetMapping("/admin/personal")
    public ResponseEntity<List<Personal>> getAllProfiles() {

        return ResponseEntity.ok(
                personalService.getAllProfiles()
        );
    }

    // Admin API: get profile by ID
    @GetMapping("/admin/personal/{id}")
    public ResponseEntity<Personal> getProfileById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                personalService.getProfileById(id)
        );
    }

    // Admin API: create profile
    @PostMapping("/admin/personal")
    public ResponseEntity<Personal> createProfile(
            @Valid @RequestBody Personal personal
    ) {

        Personal created =
                personalService.createProfile(personal);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(created);
    }

    // Admin API: update profile
    @PutMapping("/admin/personal/{id}")
    public ResponseEntity<Personal> updateProfile(
            @PathVariable Long id,
            @Valid @RequestBody Personal personal
    ) {

        return ResponseEntity.ok(
                personalService.updateProfile(id, personal)
        );
    }

    // Admin API: delete profile
    @DeleteMapping("/admin/personal/{id}")
    public ResponseEntity<Void> deleteProfile(
            @PathVariable Long id
    ) {

        personalService.deleteProfile(id);

        return ResponseEntity.noContent().build();
    }
}