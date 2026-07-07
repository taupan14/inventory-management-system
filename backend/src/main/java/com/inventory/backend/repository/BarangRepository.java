// repository/BarangRepository.java
package com.inventory.backend.repository;

import com.inventory.backend.entity.Barang;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;
import java.util.Optional;

public interface BarangRepository extends JpaRepository<Barang, Long>,
        JpaSpecificationExecutor<Barang> {

    Optional<Barang> findByKodeBarang(String kodeBarang);

    boolean existsByKodeBarang(String kodeBarang);

    Page<Barang> findByIsActiveTrue(Pageable pageable);

    List<Barang> findByIsActiveTrueAndStokLessThan(int threshold);

    long countByIsActiveTrue();
}
