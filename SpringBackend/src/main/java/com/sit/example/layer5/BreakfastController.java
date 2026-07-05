package com.sit.example.layer5;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping; // Added import
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sit.example.layer2.Admin;
import com.sit.example.layer2.Tea;
import com.sit.example.layer4.BreakfastService;
import com.sit.example.layer4.myexceptions.TeaAlreadyExistsException;
import com.sit.example.layer4.myexceptions.TeaNotFoundException;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/breakfast")
public class BreakfastController {

	public BreakfastController() {
		System.out.println("BreakfastController()....");
	}
	
	@Autowired
	BreakfastService breakfastService;
	
	@GetMapping("/getAllTeas")
	public List<Tea> getAllTeasFromService() {
		return breakfastService.selectAllTeas();
	}
	
	// MATCHES REACT: http://localhost:8080/breakfast/admin/addTea
	@PostMapping("/admin/addTea") 
	public ResponseEntity<?> createNewTea(@RequestBody Tea tea) {
		Tea newTea = null;
		try {
			newTea = breakfastService.insertTea(tea);
		}
		catch(TeaAlreadyExistsException e) {
			return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
		}
		return ResponseEntity.status(HttpStatus.CREATED).body(newTea);
	}
	
	// MATCHES REACT: http://localhost:8080/breakfast/admin/updateTea/{id}
	// Locate your PUT mapping and replace it with this exact signature structure:
	@PutMapping("/admin/updateTea/{id}") 
	public ResponseEntity<?> modifyExistingTea(@PathVariable int id, @RequestBody Tea teaToModify) { 
		Tea modifiedTea = null;
		try {			
			// Explicitly bind the path ID parameter directly to the entity target
			teaToModify.setTeaId(id); 
			
			modifiedTea = breakfastService.updateTea(teaToModify);	
		}
		catch(TeaNotFoundException e) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
		}
		return ResponseEntity.status(HttpStatus.OK).body(modifiedTea);
	}
	
	// MATCHES REACT: http://localhost:8080/breakfast/admin/deleteTea/{id}
	@DeleteMapping("/admin/deleteTea/{id}")
	public ResponseEntity<?> eraseTea(@PathVariable int id) {
		try {
			breakfastService.deleteTea(id);
			return ResponseEntity.ok(Map.of("message", "Product entry successfully erased"));
		} catch (TeaNotFoundException e) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
		}
	}
	
	@GetMapping("/getTea/{id}") 
	public ResponseEntity<?> findAnExistingTea(@PathVariable int id) { 
		Tea teaFound = null;
		try {
			teaFound = breakfastService.findATea(id);
		}
		catch(TeaNotFoundException e) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
		}
		return ResponseEntity.status(HttpStatus.OK).body(teaFound);
	}
	
	@PostMapping("/admin/login")
	public ResponseEntity<?> loginAdmin(@RequestBody Admin loginData) {
		boolean isAuthenticated = breakfastService.authenticateAdmin(
			loginData.getUsername(), 
			loginData.getPassword()
		);
		
		if (isAuthenticated) {
			return ResponseEntity.ok(Map.of(
				"status", "success",
				"message", "Welcome authorized user"
			));
		} else {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
				"status", "failed",
				"message", "Invalid system login credentials"
			));
		}
	}
}