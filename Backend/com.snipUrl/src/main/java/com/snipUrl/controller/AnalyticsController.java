package com.snipUrl.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.snipUrl.dto.AnalyticsResponse;
import com.snipUrl.service.AnalyticsService;

import lombok.RequiredArgsConstructor;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

	 private final AnalyticsService analyticsService;

	    @GetMapping("/{shortCode}")
	    public ResponseEntity<AnalyticsResponse> getAnalytics(@PathVariable String shortCode) throws Exception {
	        return ResponseEntity.ok(analyticsService.getAnalytics(shortCode));
	    }
}
