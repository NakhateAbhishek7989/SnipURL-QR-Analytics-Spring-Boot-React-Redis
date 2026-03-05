package com.snipUrl.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.snipUrl.dto.AnalyticsResponse;
import com.snipUrl.model.Url;
import com.snipUrl.repository.ClickEventRepository;
import com.snipUrl.repository.UrlRepository;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final UrlRepository urlRepository;
    private final ClickEventRepository clickEventRepository;

    public AnalyticsResponse getAnalytics(String shortCode) throws Exception {
        Url url = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new Exception("URL not found: " + shortCode));

        return AnalyticsResponse.builder()
                .shortCode(shortCode)
                .originalUrl(url.getOriginalUrl())
                .totalClicks(url.getClickCount())
                .clicksByDate(mapResults(clickEventRepository.countClicksByDate(shortCode)))
                .clicksByDevice(mapResults(clickEventRepository.countClicksByDevice(shortCode)))
                .clicksByBrowser(mapResults(clickEventRepository.countClicksByBrowser(shortCode)))
                .clicksByCountry(mapResults(clickEventRepository.countClicksByCountry(shortCode)))
                .build();
    }

    private Map<String, Long> mapResults(List<Object[]> results) {
        Map<String, Long> map = new LinkedHashMap<>();
        for (Object[] row : results) {
            map.put(row[0].toString(), (Long) row[1]);
        }
        return map;
    }
}