// dto/barang/BarangResponse.java
package com.inventory.backend.dto.barang;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Builder
@AllArgsConstructor
public class BarangResponse {
    private Long id;
    private String kodeBarang;
    private String namaBarang;
    private String kategori;
    private String satuan;
    private BigDecimal harga;
    private Integer stok;
    private Boolean stokMenipis;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
