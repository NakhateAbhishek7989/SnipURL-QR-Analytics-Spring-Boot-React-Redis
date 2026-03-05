package com.snipUrl.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.snipUrl.model.Url;

@Repository
public interface UrlRepository extends JpaRepository<Url, Long>{

		Optional<Url> findByShortCode(String shortCode);
	
		boolean existsByShortCode(String shortCode);
		
		List<Url> findAllByOrderByCreatedAtDesc();
		
		List<Url> findByExpiresAtBeforeAndActiveTrue(LocalDateTime now);
		
}






