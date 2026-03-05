package com.snipUrl.model;

import java.io.Serializable;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "urls")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Url implements Serializable{

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;
	
	@Column(nullable = false, length = 2048)
	private String originalUrl;
	
	 @Column(nullable = false, unique = true, length = 10)
	private String shortCode;
	
	@CreationTimestamp
	private LocalDateTime createdAt;
	
	private LocalDateTime expiresAt;
	
	@Column(nullable = false)
    private Long clickCount = 0L;
	
	private boolean active = true;
	
}











