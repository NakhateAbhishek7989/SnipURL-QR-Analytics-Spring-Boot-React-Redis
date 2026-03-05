package com.snipUrl.model;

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
@Table(name = "click_events")
@Getter 
@Setter
@NoArgsConstructor 
@AllArgsConstructor
@Builder
public class ClickEvent {

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
	
	 @Column(nullable = false)
	 private String shortCode;
	
    private String ipAddress;

    private String userAgent;
    
    private String referer;

    private String country;
    
    private String device;
    
    private String browser;
    
    
    @CreationTimestamp
    private LocalDateTime clickedAt;
    

}




















