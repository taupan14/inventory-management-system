// service/impl/BarangMasukServiceImpl.java
package com.inventory.backend.service.impl;

import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.dto.transaksi.BarangMasukRequest;
import com.inventory.backend.dto.transaksi.BarangMasukResponse;
import com.inventory.backend.entity.Barang;
import com.inventory.backend.entity.BarangMasuk;
import com.inventory.backend.entity.Role;
import com.inventory.backend.entity.StokTransaksi;
import com.inventory.backend.entity.User;
import com.inventory.backend.exception.ResourceNotFoundException;
import com.inventory.backend.exception.UnauthorizedAccessException;
import com.inventory.backend.mapper.BarangMasukMapper;
import com.inventory.backend.repository.BarangMasukRepository;
import com.inventory.backend.repository.BarangRepository;
import com.inventory.backend.repository.UserRepository;
import com.inventory.backend.service.BarangMasukService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BarangMasukServiceImpl implements BarangMasukService {

    private final BarangMasukRepository barangMasukRepository;
    private final BarangRepository barangRepository;
    private final UserRepository userRepository;
    private final BarangMasukMapper barangMasukMapper;

    @Override
    public PageResponse<BarangMasukResponse> getAll(Pageable pageable, Long currentUserId, Role currentRole) {
        // Percabangan akses berdasarkan role -- keputusan Tahap 1
        @SuppressWarnings("null")
        Page<BarangMasuk> page = currentRole == Role.ADMIN
                ? barangMasukRepository.findAll(pageable)
                : barangMasukRepository.findByUserId(currentUserId, pageable);

        List<BarangMasukResponse> content = page.getContent()
                .stream()
                .map(barangMasukMapper::toResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(content, page.getNumber(), page.getTotalPages(), page.getTotalElements());
    }

    @Override
    @Transactional
    public BarangMasukResponse create(BarangMasukRequest request, Long currentUserId) {
        @SuppressWarnings("null")
        Barang barang = barangRepository.findById(request.getBarangId())
                .orElseThrow(() -> new ResourceNotFoundException("Barang tidak ditemukan"));

        @SuppressWarnings("null")
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));

        BarangMasuk transaksi = BarangMasuk.builder()
                .barang(barang)
                .user(user)
                .jumlah(request.getJumlah())
                .tanggal(request.getTanggal())
                .keterangan(request.getKeterangan())
                .build();

        // Polymorphism: applyToStock() memanggil barang.tambahStok() lewat interface StokTransaksi
        StokTransaksi stokTransaksi = transaksi;
        stokTransaksi.applyToStock(barang);

        @SuppressWarnings("null")
        BarangMasuk saved = barangMasukRepository.save(transaksi);
        return barangMasukMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public void delete(Long id, Long currentUserId, Role currentRole) {
        @SuppressWarnings("null")
        BarangMasuk transaksi = barangMasukRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Transaksi tidak ditemukan"));

        // Staff hanya boleh hapus transaksi miliknya sendiri -- keputusan Tahap 1
        boolean isOwner = transaksi.getUser().getId().equals(currentUserId);
        if (currentRole != Role.ADMIN && !isOwner) {
            throw new UnauthorizedAccessException("Anda tidak berhak menghapus transaksi milik user lain");
        }

        // Rollback efek stok saat transaksi dihapus
        transaksi.getBarang().kurangiStok(transaksi.getJumlah());
        barangMasukRepository.delete(transaksi);
    }
}
