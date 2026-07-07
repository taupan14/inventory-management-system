// mapper/BarangMasukMapper.java
package com.inventory.backend.mapper;

import com.inventory.backend.dto.transaksi.BarangMasukResponse;
import com.inventory.backend.entity.BarangMasuk;
import org.springframework.stereotype.Component;

@Component
public class BarangMasukMapper {

    public BarangMasukResponse toResponse(BarangMasuk entity) {
        return BarangMasukResponse.builder()
                .id(entity.getId())
                .kodeBarang(entity.getBarang().getKodeBarang())
                .namaBarang(entity.getBarang().getNamaBarang())
                .jumlah(entity.getJumlah())
                .tanggal(entity.getTanggal())
                .keterangan(entity.getKeterangan())
                .namaUser(entity.getUser().getNama())
                .build();
    }
}
