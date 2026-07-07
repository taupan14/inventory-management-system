// dto/dashboard/DashboardResponse.java
package com.inventory.backend.dto.dashboard;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.Map;

@Getter
@Builder
@AllArgsConstructor
public class DashboardResponse {
    private long totalBarang;
    private long totalStok;
    private long jumlahJenisBarang;
    private long totalBarangMasukBulanIni;
    private long totalBarangKeluarBulanIni;
    private List<BarangHampirHabisDTO> barangHampirHabis;
    private Map<Integer, Long> grafikBarangMasukBulanan;
    private Map<Integer, Long> grafikBarangKeluarBulanan;
    private List<AktivitasDTO> aktivitasTerbaru;

    @Getter
    @Builder
    @AllArgsConstructor
    public static class BarangHampirHabisDTO {
        private String namaBarang;
        private Integer stok;
    }

    @Getter
    @Builder
    @AllArgsConstructor
    public static class AktivitasDTO {
        private String tipe; // "MASUK" atau "KELUAR"
        private String namaBarang;
        private Integer jumlah;
        private String namaUser;
        private java.time.LocalDateTime waktu;
    }
}
