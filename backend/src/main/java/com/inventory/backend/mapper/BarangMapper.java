// mapper/BarangMapper.java
package com.inventory.backend.mapper;

import com.inventory.backend.dto.barang.BarangRequest;
import com.inventory.backend.dto.barang.BarangResponse;
import com.inventory.backend.entity.Barang;
import org.springframework.stereotype.Component;

@Component
public class BarangMapper {

    public Barang toEntity(BarangRequest request) {
        return Barang.builder()
                .kodeBarang(request.getKodeBarang())
                .namaBarang(request.getNamaBarang())
                .kategori(request.getKategori())
                .satuan(request.getSatuan())
                .harga(request.getHarga())
                .stok(request.getStok() != null ? request.getStok() : 0)
                .isActive(true)
                .build();
    }

    public BarangResponse toResponse(Barang barang) {
        return BarangResponse.builder()
                .id(barang.getId())
                .kodeBarang(barang.getKodeBarang())
                .namaBarang(barang.getNamaBarang())
                .kategori(barang.getKategori())
                .satuan(barang.getSatuan())
                .harga(barang.getHarga())
                .stok(barang.getStok())
                .stokMenipis(barang.isStokMenipis())
                .createdAt(barang.getCreatedAt())
                .updatedAt(barang.getUpdatedAt())
                .build();
    }
}
