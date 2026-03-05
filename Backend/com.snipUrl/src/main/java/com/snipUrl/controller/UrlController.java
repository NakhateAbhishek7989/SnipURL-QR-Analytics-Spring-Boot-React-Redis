package com.snipUrl.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.snipUrl.dto.UrlRequest;
import com.snipUrl.dto.UrlResponse;
import com.snipUrl.service.QrCodeService;
import com.snipUrl.service.UrlService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController

@CrossOrigin("*")
@RequiredArgsConstructor
public class UrlController {

	
	private final UrlService urlService;
	private final QrCodeService qrCodeService;
	
	
	@GetMapping("/url")
	public String getUrl()
	{
		return "Hello this is url";
	}

	@Value("${app.base-url}")
	private String baseUrl;
	
	
	@PostMapping("/api/urls/shorten")
	public ResponseEntity<UrlResponse> shortenUrl(@Valid @RequestBody UrlRequest request)
	{
		UrlResponse response = urlService.shortenUrl(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(response);
		
	}
	
	@GetMapping("/{shortCode:^(?!api).*$}")
	public void redirect(@PathVariable String shortCode, HttpServletRequest request, HttpServletResponse response) throws Exception
	{
		String orginalUrl = urlService.resolveAndTrack(shortCode, request.getRemoteAddr(), request.getHeader("User-Agent"), request.getHeader("Referer"));
		
		if(!orginalUrl.startsWith("http://") && !orginalUrl.startsWith("https://"))
		{
			orginalUrl = "https://" + orginalUrl;
		}
		
		response.setStatus(HttpServletResponse.SC_FOUND);
		response.setHeader("Location", orginalUrl);
		
	}
	
	
	@GetMapping("/api/urls")
	public ResponseEntity<List<UrlResponse>> getAllUrls()
	{
		return ResponseEntity.ok(urlService.getAllUrls());
	}
	
	
	@DeleteMapping("/api/urls/{id}")
	public ResponseEntity<Void> deleteUrl(@PathVariable Long id) throws Exception
	{
		urlService.deleteUrl(id);
		return ResponseEntity.noContent().build();
		
	}
	
	
//	QR CODE
	@GetMapping("/api/urls/{shortCode}/qr")
	public ResponseEntity<byte[]> getQrCode(@PathVariable String shortCode, @RequestParam(defaultValue = "250") int size) throws Exception{
		
		String shortUrl = baseUrl + "/" + shortCode;
		byte[] qrImage = qrCodeService.generateQrCode(shortUrl, size, size);
		
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.IMAGE_PNG);
		headers.setContentDisposition(ContentDisposition.inline().filename(shortCode + "-qr.png").build());
		
		return new ResponseEntity<>(qrImage, headers,HttpStatus.OK);
		
	}

	
	
}























