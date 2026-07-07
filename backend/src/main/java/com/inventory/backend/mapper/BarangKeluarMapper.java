// mapper/BarangKeluarMapper.java
package com.inventory.backend.mapper;

import com.inventory.backend.dto.transaksi.BarangKeluarResponse;
import com.inventory.backend.entity.BarangKeluar;
import org.springframework.stereotype.Component;

@Component
public class BarangKeluarMapper {

    public BarangKeluarResponse toResponse(BarangKeluar entity) {
        return BarangKeluarResponse.builder()
                .id(entity.getId())
                .kodeBarang(entity.getBarang().getKodeBarang())
                .namaBarang(entity.getBarang().getNamaBarang())
                .jumlah(entity.getJumlah())
                .tanggal(entity.getTanggal())
                .keterangan(entity.getKeterangan())
                .namaUser(entity.getUser().getNama())
                .userId(entity.getUser().getId())
                .build();
    }
}
