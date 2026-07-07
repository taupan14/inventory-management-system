// dto/barang/BarangRequest.java
package com.inventory.backend.dto.barang;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class BarangRequest {

    @NotBlank(message = "Kode barang wajib diisi")
    private String kodeBarang;

    @NotBlank(message = "Nama barang wajib diisi")
    private String namaBarang;

    @NotBlank(message = "Kategori wajib diisi")
    private String kategori;

    @NotBlank(message = "Satuan wajib diisi")
    private String satuan;

    @NotNull(message = "Harga wajib diisi")
    @DecimalMin(value = "0.0", inclusive = true, message = "Harga tidak boleh negatif")
    private BigDecimal harga;

    @Min(value = 0, message = "Stok awal tidak boleh negatif")
    private Integer stok;
}
