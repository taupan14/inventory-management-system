// dto/transaksi/BarangMasukRequest.java
package com.inventory.backend.dto.transaksi;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class BarangMasukRequest {

    @NotNull(message = "Barang wajib dipilih")
    private Long barangId;

    @NotNull(message = "Jumlah wajib diisi")
    @Min(value = 1, message = "Jumlah minimal 1")
    private Integer jumlah;

    @NotNull(message = "Tanggal wajib diisi")
    @PastOrPresent(message = "Tanggal tidak boleh di masa depan")
    private LocalDate tanggal;

    @Size(max = 255, message = "Keterangan maksimal 255 karakter")
    private String keterangan;
}
