package com.sit.example;

import static org.junit.jupiter.api.Assertions.*;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.sit.example.layer2.Admin;
import com.sit.example.layer2.Juice;
import com.sit.example.layer2.Tea;
import com.sit.example.layer3.AdminRepository;
import com.sit.example.layer3.JuiceRepository;
import com.sit.example.layer3.TeaRepo;

@SpringBootTest
public class RepositoryLayerTest {

    @Autowired
    TeaRepo teaRepo;

    @Autowired
    JuiceRepository juiceRepository;

    @Autowired
    AdminRepository adminRepository;

    @Test
    public void testSaveTea() {

        Tea tea = new Tea();
        tea.setTeaId(100);
        tea.setTeaType("Black Tea");
        tea.setTeaCost(40);

        teaRepo.save(tea);

        Optional<Tea> found = teaRepo.findById(100);

        assertTrue(found.isPresent());
        assertEquals("Black Tea", found.get().getTeaType());
    }

    @Test
    public void testSaveJuice() {

        Juice juice = new Juice();
        juice.setJuiceId(100);
        juice.setJuiceType("Orange Juice");
        juice.setJuiceCost(90);

        juiceRepository.save(juice);

        Optional<Juice> found = juiceRepository.findById(100);

        assertTrue(found.isPresent());
        assertEquals("Orange Juice", found.get().getJuiceType());
    }

    @Test
    public void testSaveAdmin() {

        Admin admin = new Admin();

        admin.setUsername("admin1");
        admin.setPassword("admin123");

        adminRepository.save(admin);

        Optional<Admin> found = adminRepository.findByUsername("admin1");

        assertTrue(found.isPresent());
        assertEquals("admin123", found.get().getPassword());
    }

}