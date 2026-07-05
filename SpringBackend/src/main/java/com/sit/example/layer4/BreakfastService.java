package com.sit.example.layer4;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sit.example.layer2.Admin;
import com.sit.example.layer2.Tea;
import com.sit.example.layer3.AdminRepository;
import com.sit.example.layer3.TeaRepo;
import com.sit.example.layer4.myexceptions.TeaAlreadyExistsException;
import com.sit.example.layer4.myexceptions.TeaNotFoundException;

@Service
public class BreakfastService {

	@Autowired
	TeaRepo teaRepo;
	
	@Autowired 
	private AdminRepository adminRepository;
	
	public BreakfastService() {
		System.out.println("BreakfastService()...");
	}
	
	public List<Tea> selectAllTeas() {
		List<Tea> teaList = new ArrayList<Tea>();
		Iterable<Tea> iterable = teaRepo.findAll();
		Iterator<Tea> iterator = iterable.iterator();
		while(iterator.hasNext()) {
			Tea theTea = iterator.next();
			teaList.add(theTea);
		}
		return teaList;
	}
	
	public Tea insertTea(Tea newTea) {
		if (newTea.getTeaId() == 0) {
			List<Tea> allTeas = selectAllTeas();
			int highestId = 0;
			for (Tea existingTea : allTeas) {
				if (existingTea.getTeaId() > highestId) {
					highestId = existingTea.getTeaId();
				}
			}
			newTea.setTeaId(highestId + 1);
		}

		Optional<Tea> teaFoundBox = teaRepo.findById(newTea.getTeaId());
		if(teaFoundBox.isPresent()) {
			throw new TeaAlreadyExistsException("Tea already present");
		}
		else {
			teaRepo.save(newTea);
		}
		return newTea;
	}
	
	public Tea updateTea(Tea existingTea) {
		Optional<Tea> teaFoundBox = teaRepo.findById(existingTea.getTeaId());
		if(teaFoundBox.isPresent()) {
			teaRepo.save(existingTea);
		}
		else {
			throw new TeaNotFoundException("This tea does not exist");
		}
		return existingTea;
	}
	
	public Tea findATea(int teaId) {
		Optional<Tea> teaFoundBox = teaRepo.findById(teaId);
		if(!teaFoundBox.isPresent()) {
			throw new TeaNotFoundException("Tea does not exist " + teaId);
		}
		return teaFoundBox.get();
	}
	
	// ADDED: DELETE SERVICE LOGIC FOR THE DASHBOARD
	public void deleteTea(int teaId) {
		Optional<Tea> teaFoundBox = teaRepo.findById(teaId);
		if(teaFoundBox.isPresent()) {
			teaRepo.deleteById(teaId);
		} else {
			throw new TeaNotFoundException("Cannot delete: This tea does not exist " + teaId);
		}
	}
	
	public boolean authenticateAdmin(String username, String password) {
		Optional<Admin> adminOpt = adminRepository.findByUsername(username);
		if (adminOpt.isPresent()) {
			return adminOpt.get().getPassword().equals(password);
		}
		return false;
	}
}