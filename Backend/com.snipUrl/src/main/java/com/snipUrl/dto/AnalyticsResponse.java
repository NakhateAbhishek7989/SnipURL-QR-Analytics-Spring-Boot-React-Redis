package com.snipUrl.dto;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyticsResponse {

	private String shortCode;
	
	private String originalUrl;
	
	private Long totalClicks;
	
	private Map<String, Long> clicksByDate;
	
	private Map<String, Long> clicksByDevice;
	
	private Map<String, Long> clicksByBrowser;
	
	private Map<String, Long> clicksByCountry;
	
}
