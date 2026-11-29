package com.englishlearning.backend.dto.response.AIUsage;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIUsageFeatureCostResponse {
    private String feature;          // PRACTICE, CONVERSATION
    private Long requestCount;       // Số lượt gọi
    private Long totalTokens;        // Tổng token
    private BigDecimal estimatedCost;// Tổng chi phí
    private Double percentage;       // % chi phí so với tổng
}