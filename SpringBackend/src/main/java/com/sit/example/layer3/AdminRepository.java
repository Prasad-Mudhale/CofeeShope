package com.sit.example.layer3;


import org.springframework.data.jpa.repository.JpaRepository;
import com.sit.example.layer2.Admin;
import java.util.Optional;



public interface AdminRepository extends JpaRepository<Admin, Long> {
    Optional<Admin> findByUsername(String username);
}