// service/impl/BarangServiceImpl.java
package com.inventory.backend.service.impl;

import com.inventory.backend.dto.barang.BarangRequest;
import com.inventory.backend.dto.barang.BarangResponse;
import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.entity.Barang;
import com.inventory.backend.exception.DuplicateResourceException;
import com.inventory.backend.exception.ResourceNotFoundException;
import com.inventory.backend.mapper.BarangMapper;
import com.inventory.backend.repository.BarangRepository;
import com.inventory.backend.service.BarangService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor // Constructor Injection, bukan @Autowired field injection
public class BarangServiceImpl implements BarangService {

    private final BarangRepository barangRepository;
    private final BarangMapper barangMapper;

    @Override
    public PageResponse<BarangResponse> getAll(String keyword, String kategori, Pageable pageable) {
        Specification<Barang> spec = (root, query, cb) -> cb.isTrue(root.get("isActive"));

        if (keyword != null && !keyword.isBlank()) {
            spec = spec.and((root, query, cb) -> {
                String pattern = "%" + keyword.toLowerCase() + "%";
                Predicate namaMatch = cb.like(cb.lower(root.get("namaBarang")), pattern);
                Predicate kodeMatch = cb.like(cb.lower(root.get("kodeBarang")), pattern);
                return cb.or(namaMatch, kodeMatch);
            });
        }

        if (kategori != null && !kategori.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("kategori"), kategori));
        }

        @SuppressWarnings("null")
        Page<Barang> page = barangRepository.findAll(spec, pageable);

        // Stream API: transformasi Page<Entity> -> List<DTO>
        List<BarangResponse> content = page.getContent()
                .stream()
                .map(barangMapper::toResponse) // method reference, bentuk ringkas dari lambda
                .collect(Collectors.toList());

        return new PageResponse<>(content, page.getNumber(), page.getTotalPages(), page.getTotalElements());
    }

    @Override
    public BarangResponse getById(Long id) {
        @SuppressWarnings("null")
        Barang barang = barangRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Barang dengan id " + id + " tidak ditemukan"));
        return barangMapper.toResponse(barang);
    }

    @Override
    @Transactional
    public BarangResponse create(BarangRequest request) {
        if (barangRepository.existsByKodeBarang(request.getKodeBarang())) {
            throw new DuplicateResourceException("Kode barang '" + request.getKodeBarang() + "' sudah digunakan");
        }
        Barang barang = barangMapper.toEntity(request);
        @SuppressWarnings("null")
        Barang saved = barangRepository.save(barang);
        return barangMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public BarangResponse update(Long id, BarangRequest request) {
        @SuppressWarnings("null")
        Barang barang = barangRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Barang dengan id " + id + " tidak ditemukan"));

        // Cek duplikasi kode_barang hanya jika kode diubah ke nilai yang dipakai barang lain
        if (!barang.getKodeBarang().equals(request.getKodeBarang())
                && barangRepository.existsByKodeBarang(request.getKodeBarang())) {
            throw new DuplicateResourceException("Kode barang '" + request.getKodeBarang() + "' sudah digunakan");
        }

        barang.setKodeBarang(request.getKodeBarang());
        barang.setNamaBarang(request.getNamaBarang());
        barang.setKategori(request.getKategori());
        barang.setSatuan(request.getSatuan());
        barang.setHarga(request.getHarga());
        // stok TIDAK diupdate lewat form edit barang -- hanya lewat Barang Masuk/Keluar

        return barangMapper.toResponse(barang);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        @SuppressWarnings("null")
        Barang barang = barangRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Barang dengan id " + id + " tidak ditemukan"));
        barang.setIsActive(false); // soft delete, sesuai keputusan Tahap 2
    }

    @SuppressWarnings("null")
    @Override
    public Set<String> getAllKategori() {
        // Collection: Set -- dedup otomatis kategori unik dari seluruh barang aktif
        return barangRepository.findByIsActiveTrue(org.springframework.data.domain.Pageable.unpaged())
                .stream()
                .map(Barang::getKategori)
                .collect(Collectors.toSet());
    }
}
