// dto/transaksi/BarangMasukRequest.java
package com.inventory.backend.dto.transaksi;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class BarangKeluarRequest {

    @NotNull(message = "Barang wajib dipilih")
    private Long barangId;

    @NotNull(message = "Jumlah wajib diisi")
    @Min(value = 1, message = "Jumlah minimal 1")
    private Integer jumlah;

    @NotNull(message = "Tanggal wajib diisi")
    private LocalDate tanggal;

    private String keterangan;
}

