package com.vinay.portfolio.personal;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PersonalService {

    private final PersonalRepository personalRepository;

    public PersonalService(PersonalRepository personalRepository) {
        this.personalRepository = personalRepository;
    }

    // Get published profile for the public portfolio
    public Personal getPublishedProfile() {
        return personalRepository.findFirstByPublishedTrue()
                .orElseThrow(() ->
                        new IllegalStateException(
                                "Published profile not found"
                        )
                );
    }

    // Get all profiles for administration
    public List<Personal> getAllProfiles() {
        return personalRepository.findAll();
    }

    // Get a profile by ID
    public Personal getProfileById(Long id) {
        return personalRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Personal profile not found: " + id
                        )
                );
    }

    // Create a profile
    @Transactional
    public Personal createProfile(Personal personal) {

        if (personal.getId() != null) {
            throw new IllegalArgumentException(
                    "New profile must not contain an ID"
            );
        }

        return personalRepository.save(personal);
    }

    // Update an existing profile
    @Transactional
    public Personal updateProfile(Long id, Personal updatedProfile) {

        Personal existing = getProfileById(id);

        existing.setFullName(updatedProfile.getFullName());
        existing.setProfessionalTitle(
                updatedProfile.getProfessionalTitle()
        );
        existing.setIntroduction(updatedProfile.getIntroduction());
        existing.setBiography(updatedProfile.getBiography());
        existing.setEmail(updatedProfile.getEmail());
        existing.setPhone(updatedProfile.getPhone());
        existing.setLocation(updatedProfile.getLocation());
        existing.setGithubUrl(updatedProfile.getGithubUrl());
        existing.setLinkedinUrl(updatedProfile.getLinkedinUrl());
        existing.setWebsiteUrl(updatedProfile.getWebsiteUrl());
        existing.setProfileImageUrl(
                updatedProfile.getProfileImageUrl()
        );
        existing.setCoverImageUrl(
                updatedProfile.getCoverImageUrl()
        );
        existing.setResumeUrl(updatedProfile.getResumeUrl());
        existing.setAvailableForWork(
                updatedProfile.isAvailableForWork()
        );
        existing.setPublished(updatedProfile.isPublished());

        return personalRepository.save(existing);
    }

    // Delete a profile
    @Transactional
    public void deleteProfile(Long id) {

        Personal existing = getProfileById(id);

        personalRepository.delete(existing);
    }
}