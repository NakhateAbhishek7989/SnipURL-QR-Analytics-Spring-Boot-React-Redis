package com.snipUrl.dto;

import org.hibernate.validator.constraints.URL;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UrlRequest {

	@NotBlank(message = "URL cannot be empty")
	@URL(message = "Please provide a valid URL")
	private String originalUrl;
	
	private String customAlies;
	
	private Integer expiryDays;
	
}









