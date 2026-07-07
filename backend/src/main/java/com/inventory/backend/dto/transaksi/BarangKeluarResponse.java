// dto/transaksi/BarangKeluarResponse.java
package com.inventory.backend.dto.transaksi;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@Builder
@AllArgsConstructor
public class BarangKeluarResponse {
    private Long id;
    private String kodeBarang;
    private String namaBarang;
    private Integer jumlah;
    private LocalDate tanggal;
    private String keterangan;
    private String namaUser;
    private Long userId;
}
