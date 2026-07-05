package com.sit.example;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.sit.example.layer2.Tea;
import com.sit.example.layer4.BreakfastService;

@SpringBootTest
public class BreakfastServiceTest {

    @Autowired
    BreakfastService breakfastService;

    @Test
    public void testAddTea() {

        Tea tea = new Tea();

        tea.setTeaId(200);
        tea.setTeaType("Ice Tea");
        tea.setTeaCost(60);

        Tea savedTea = breakfastService.insertTea(tea);

        assertNotNull(savedTea);
        assertEquals("Ice Tea", savedTea.getTeaType());

    }

    @Test
    public void testSelectAllTeas() {

        List<Tea> list = breakfastService.selectAllTeas();

        assertNotNull(list);
        assertTrue(list.size() > 0);

    }

}