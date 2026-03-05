package com.snipUrl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.snipUrl.model.ClickEvent;

@Repository
public interface ClickEventRepository extends JpaRepository<ClickEvent, Long>{
	

    List<ClickEvent> findByShortCode(String shortCode);
	
		@Query("SELECT DATE(c.clickedAt) as date, COUNT(c) as count " +
	           "FROM ClickEvent c WHERE c.shortCode = :shortCode " +
	           "GROUP BY DATE(c.clickedAt) ORDER BY DATE(c.clickedAt)")
	    List<Object[]> countClicksByDate(String shortCode);

	    @Query("SELECT c.device, COUNT(c) FROM ClickEvent c " +
	           "WHERE c.shortCode = :shortCode GROUP BY c.device")
	    List<Object[]> countClicksByDevice(String shortCode);

	    @Query("SELECT c.browser, COUNT(c) FROM ClickEvent c " +
	           "WHERE c.shortCode = :shortCode GROUP BY c.browser")
	    List<Object[]> countClicksByBrowser(String shortCode);

	    @Query("SELECT c.country, COUNT(c) FROM ClickEvent c " +
	           "WHERE c.shortCode = :shortCode GROUP BY c.country")
	    List<Object[]> countClicksByCountry(String shortCode);
}
