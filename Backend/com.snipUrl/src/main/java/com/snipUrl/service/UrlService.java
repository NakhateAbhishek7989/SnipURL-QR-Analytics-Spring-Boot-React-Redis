package com.snipUrl.service;

import java.util.List;

import com.snipUrl.dto.UrlRequest;
import com.snipUrl.dto.UrlResponse;

public interface UrlService {

	UrlResponse shortenUrl(UrlRequest request);
	
	String resolveAndTrack(String shortCode, String ip, String userAgent, String referer) throws Exception;
	
	List<UrlResponse> getAllUrls();
	
	void deleteUrl(Long id) throws Exception;
	
}
