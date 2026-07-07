package com.inventory.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "barang")
public class Barang extends BaseEntity {

    @Column(name = "kode_barang", nullable = false, unique = true, length = 50)
    private String kodeBarang;

    @Column(name = "nama_barang", nullable = false, length = 150)
    private String namaBarang;

    @Column(nullable = false, length = 100)
    private String kategori;

    @Column(nullable = false, length = 30)
    private String satuan;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal harga;

    @Column(nullable = false)
    @Builder.Default
    private Integer stok = 0;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    // ---- Encapsulation: perubahan stok hanya lewat method ini, bukan setStok() langsung ----

    public void tambahStok(int jumlah) {
        this.stok += jumlah;
    }

    public void kurangiStok(int jumlah) {
        if (this.stok < jumlah) {
            throw new com.inventory.backend.exception.InsufficientStockException(
                "Stok tidak mencukupi untuk barang: " + this.namaBarang
                    + " (tersedia: " + this.stok + ", diminta: " + jumlah + ")"
            );
        }
        this.stok -= jumlah;
    }

    public boolean isStokMenipis() {
        return this.stok < com.inventory.backend.util.StokConstants.MINIMUM_STOK;
    }
}
