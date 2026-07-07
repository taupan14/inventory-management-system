// service/impl/DashboardServiceImpl.java
package com.inventory.backend.service.impl;

import com.inventory.backend.dto.dashboard.DashboardResponse;
import com.inventory.backend.entity.Barang;
import com.inventory.backend.entity.BarangKeluar;
import com.inventory.backend.entity.BarangMasuk;
import com.inventory.backend.repository.BarangKeluarRepository;
import com.inventory.backend.repository.BarangMasukRepository;
import com.inventory.backend.repository.BarangRepository;
import com.inventory.backend.service.DashboardService;
import com.inventory.backend.util.StokConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final BarangRepository barangRepository;
    private final BarangMasukRepository barangMasukRepository;
    private final BarangKeluarRepository barangKeluarRepository;

    @SuppressWarnings("null")
    @Override
    public DashboardResponse getDashboard() {
        int tahunIni = LocalDate.now().getYear();
        YearMonth bulanIni = YearMonth.now();

        List<Barang> semuaBarangAktif = barangRepository.findByIsActiveTrue(Pageable.unpaged()).getContent();

        // --- Stream API: total stok dari seluruh barang aktif ---
        long totalStok = semuaBarangAktif.stream()
                .mapToLong(Barang::getStok)
                .sum();

        // --- Collection: Set -- jumlah jenis barang unik berdasarkan kategori ---
        long jumlahJenisBarang = semuaBarangAktif.stream()
                .map(Barang::getKategori)
                .collect(Collectors.toSet())
                .size();

        // --- Barang hampir habis ---
        List<DashboardResponse.BarangHampirHabisDTO> barangHampirHabis = semuaBarangAktif.stream()
                .filter(b -> b.getStok() < StokConstants.MINIMUM_STOK) // Lambda predicate
                .map(b -> DashboardResponse.BarangHampirHabisDTO.builder()
                        .namaBarang(b.getNamaBarang())
                        .stok(b.getStok())
                        .build())
                .collect(Collectors.toList());

        // --- Grafik bulanan: hasil native query diubah jadi Map<bulan, total> ---
        Map<Integer, Long> grafikMasuk = toMonthlyMap(barangMasukRepository.sumJumlahPerBulan(tahunIni));
        Map<Integer, Long> grafikKeluar = toMonthlyMap(barangKeluarRepository.sumJumlahPerBulan(tahunIni));

        long totalMasukBulanIni = grafikMasuk.getOrDefault(bulanIni.getMonthValue(), 0L);
        long totalKeluarBulanIni = grafikKeluar.getOrDefault(bulanIni.getMonthValue(), 0L);

        // --- Aktivitas terbaru: gabungan Barang Masuk + Barang Keluar, di-sort, diambil 10 teratas ---
        List<BarangMasuk> masukTerbaru = barangMasukRepository.findTop10ByOrderByCreatedAtDesc();
        List<BarangKeluar> keluarTerbaru = barangKeluarRepository.findTop10ByOrderByCreatedAtDesc();

        List<DashboardResponse.AktivitasDTO> aktivitasTerbaru = Stream.concat(
                        masukTerbaru.stream().map(this::toAktivitas),
                        keluarTerbaru.stream().map(this::toAktivitas)
                )
                .sorted((a, b) -> b.getWaktu().compareTo(a.getWaktu())) // terbaru dulu
                .limit(10)
                .collect(Collectors.toList());

        return DashboardResponse.builder()
                .totalBarang(semuaBarangAktif.size())
                .totalStok(totalStok)
                .jumlahJenisBarang(jumlahJenisBarang)
                .totalBarangMasukBulanIni(totalMasukBulanIni)
                .totalBarangKeluarBulanIni(totalKeluarBulanIni)
                .barangHampirHabis(barangHampirHabis)
                .grafikBarangMasukBulanan(grafikMasuk)
                .grafikBarangKeluarBulanan(grafikKeluar)
                .aktivitasTerbaru(aktivitasTerbaru)
                .build();
    }

    private Map<Integer, Long> toMonthlyMap(List<Object[]> rows) {
        // Collection: Map -- transformasi hasil native query jadi Map<bulan, total>
        Map<Integer, Long> result = new HashMap<>();
        for (Object[] row : rows) {
            Integer bulan = ((Number) row[0]).intValue();
            Long total = ((Number) row[1]).longValue();
            result.put(bulan, total);
        }
        return result;
    }

    private DashboardResponse.AktivitasDTO toAktivitas(BarangMasuk bm) {
        return DashboardResponse.AktivitasDTO.builder()
                .tipe("MASUK")
                .namaBarang(bm.getBarang().getNamaBarang())
                .jumlah(bm.getJumlah())
                .namaUser(bm.getUser().getNama())
                .waktu(bm.getCreatedAt())
                .build();
    }

    private DashboardResponse.AktivitasDTO toAktivitas(BarangKeluar bk) {
        return DashboardResponse.AktivitasDTO.builder()
                .tipe("KELUAR")
                .namaBarang(bk.getBarang().getNamaBarang())
                .jumlah(bk.getJumlah())
                .namaUser(bk.getUser().getNama())
                .waktu(bk.getCreatedAt())
                .build();
    }
}
