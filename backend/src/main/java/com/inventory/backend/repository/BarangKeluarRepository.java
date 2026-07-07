// repository/BarangKeluarRepository.java
package com.inventory.backend.repository;

import com.inventory.backend.entity.BarangKeluar;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface BarangKeluarRepository extends JpaRepository<BarangKeluar, Long> {

    Page<BarangKeluar> findByUserId(Long userId, Pageable pageable);

    List<BarangKeluar> findByTanggalBetween(LocalDate start, LocalDate end);

    List<BarangKeluar> findTop10ByOrderByCreatedAtDesc();

    @Query(value = """
        SELECT MONTH(tanggal) AS bulan, SUM(jumlah) AS total
        FROM barang_keluar
        WHERE YEAR(tanggal) = :tahun
        GROUP BY MONTH(tanggal)
        ORDER BY bulan
        """, nativeQuery = true)
    List<Object[]> sumJumlahPerBulan(@Param("tahun") int tahun);
}
