package com.snipUrl.service;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import com.google.common.hash.Hashing;
import com.snipUrl.dto.UrlRequest;
import com.snipUrl.dto.UrlResponse;
import com.snipUrl.model.ClickEvent;
import com.snipUrl.model.Url;
import com.snipUrl.repository.ClickEventRepository;
import com.snipUrl.repository.UrlRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class UrlServiceImpl implements UrlService{

	
	private final UrlRepository urlRepository;
	
	private final ClickEventRepository clickEventRepository;
	
	private final RedisTemplate<String, Object> redisTemplate;

	@Value("${app.base-url}")
	private String baseUrl;
	
	@Value("${app.default-expiry-days}")
	private int defaultExpiryDays;
	
	private static String CACHE_PREFIX = "url:";
	
	@Override
	public UrlResponse shortenUrl(UrlRequest request) {
		
		
		String normalizedurl = normalizeUrl(request.getOriginalUrl());
		
		String shortCode;
		
		if(request.getCustomAlies() != null && !request.getCustomAlies().isBlank())
		{
			shortCode = request.getCustomAlies();
			
			if(urlRepository.existsByShortCode(shortCode))
			{
				throw new RuntimeException("Custom alias already taken : " + shortCode);
			}
			
		}
		else {
			shortCode = generateShortCode(request.getOriginalUrl());
		}
		
		int expiryDays = (request.getExpiryDays() != null) ? request.getExpiryDays() : defaultExpiryDays;
		
		Url url = Url.builder()
					.originalUrl(normalizedurl)
					.shortCode(shortCode)
					.expiresAt(LocalDateTime.now().plusDays(expiryDays))
					.clickCount(0L)
					.active(true)
					.build();
		
		Url savedUrl = urlRepository.save(url);
		
		
		redisTemplate.opsForValue().set(CACHE_PREFIX + shortCode, savedUrl.getOriginalUrl(),Duration.ofDays(expiryDays));
		
		return mapToResponse(savedUrl);
		
		
	}

	@Override
	public String resolveAndTrack(String shortCode, String ip, String userAgent, String referer) throws Exception {
		
		
		// 1. Check Redis cache first
		String cachedUrl = (String) redisTemplate.opsForValue().get(CACHE_PREFIX + shortCode);
		
		if(cachedUrl != null)
		{
			log.info("Cache HIT for : {}", shortCode);
			trackClickAsync(shortCode, ip, userAgent, referer);
			
			urlRepository.findByShortCode(shortCode)
					.ifPresent(url -> {
							url.setClickCount(url.getClickCount() + 1);
							urlRepository.save(url);
					});
			
			return cachedUrl;
		}
		
		// 2. Fallback to DB
		log.info("Cache MISS for : {} ", shortCode);
		Url url = urlRepository.findByShortCode(shortCode)
				.orElseThrow(() -> new Exception("Short URL not found " + shortCode));
		
		// 3.Check expiry
		if(!url.isActive() || (url.getExpiresAt() != null && url.getExpiresAt().isBefore(LocalDateTime.now())))
		{
			url.setActive(false);
			urlRepository.save(url);
			throw new Exception("This short URL has expired");
		}
		
		// 4. Update click count
		url.setClickCount(url.getClickCount() + 1);
		urlRepository.save(url);
		
		// 5. Re-cache in Redis
		redisTemplate.opsForValue().set(CACHE_PREFIX + shortCode, url.getOriginalUrl(), Duration.ofHours(24));
		
		// 6. Track click
		trackClickAsync(shortCode, ip, userAgent, referer);
		
			
		return url.getOriginalUrl();
		
	}

	@Override
	public List<UrlResponse> getAllUrls() {
		return urlRepository.findAllByOrderByCreatedAtDesc()
				.stream()
				.map(this::mapToResponse)
				.collect(Collectors.toList());
	}
	
	
//	HELPER: Generate Short Code
	private String generateShortCode(String originalUrl)
	{
		String hash = Hashing.murmur3_32_fixed()
				.hashString(originalUrl + System.nanoTime(), StandardCharsets.UTF_8)
				.toString();
		
		return hash.substring(0, Math.min(hash.length(), 7));
	}
	
//	HELPER: Map to Response
	public UrlResponse mapToResponse(Url url)
	{
		return UrlResponse.builder()
				.id(url.getId())
				.originalUrl(url.getOriginalUrl())
				.shortUrl(baseUrl + "/" + url.getShortCode())
				.shortCode(url.getShortCode())
				.createdAt(url.getCreatedAt())
				.expiresAt(url.getExpiresAt())
				.clickCount(url.getClickCount())
				.active(url.isActive())
				.build();
	}
	

	
//	HELPER: Detect Device
	private String detectDevice(String userAgent)
	{
		if(userAgent == null) return "UNKNOWN";
		userAgent = userAgent.toLowerCase();
		if(userAgent.contains("mobile")) return "MOBILE";
		if(userAgent.contains("tablet")) return "TABLET";
		return "DESKTOP";
	}
	
//	HELPER: Detect Browser
	private String detectBrowser(String userAgent)
	{
		if(userAgent == null) return "UNKNOW";
		if(userAgent.contains("Chrome")) return "Chrome";
		if(userAgent.contains("Firefox")) return "Firefox";
		if(userAgent.contains("Safari")) return "Safari";
		if(userAgent.contains("Edge")) return "Edge";
		if(userAgent.contains("Brave")) return "Brave";
		return "Other";
	}
	
	
//	HELPER: Normalize URL
	private String normalizeUrl(String url)
	{
		url = url.trim();
		
		if(!url.startsWith("http://") && !url.startsWith("https://"))
		{
			url = "https://" + url;
			
		}
		
		return url;
	}

	
//	DELETE URL
	@Override
	public void deleteUrl(Long id) throws Exception {
		
		Url url = urlRepository.findById(id).orElseThrow(() -> new Exception("URL not found"));
		redisTemplate.delete(CACHE_PREFIX + url.getShortCode());
		urlRepository.delete(url);
		
	}
	
	
	 // ==================== HELPER: Track Click ====================
    private void trackClickAsync(String shortCode, String ip, String userAgent, String referer) {
        ClickEvent event = ClickEvent.builder()
                .shortCode(shortCode)
                .ipAddress(ip)
                .userAgent(userAgent)
                .referer(referer)
                .device(detectDevice(userAgent))
                .browser(detectBrowser(userAgent))
                .country("Unknown") // Can integrate IP geolocation API
                .build();
        clickEventRepository.save(event);
    }
    
}














