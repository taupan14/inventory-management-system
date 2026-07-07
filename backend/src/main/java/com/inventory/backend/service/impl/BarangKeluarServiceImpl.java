// service/impl/BarangKeluarServiceImpl.java
package com.inventory.backend.service.impl;

import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.dto.transaksi.BarangKeluarRequest;
import com.inventory.backend.dto.transaksi.BarangKeluarResponse;
import com.inventory.backend.entity.Barang;
import com.inventory.backend.entity.BarangKeluar;
import com.inventory.backend.entity.Role;
import com.inventory.backend.entity.StokTransaksi;
import com.inventory.backend.entity.User;
import com.inventory.backend.exception.ResourceNotFoundException;
import com.inventory.backend.exception.UnauthorizedAccessException;
import com.inventory.backend.mapper.BarangKeluarMapper;
import com.inventory.backend.repository.BarangKeluarRepository;
import com.inventory.backend.repository.BarangRepository;
import com.inventory.backend.repository.UserRepository;
import com.inventory.backend.service.BarangKeluarService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BarangKeluarServiceImpl implements BarangKeluarService {

    private final BarangKeluarRepository barangKeluarRepository;
    private final BarangRepository barangRepository;
    private final UserRepository userRepository;
    private final BarangKeluarMapper barangKeluarMapper;

    @Override
    public PageResponse<BarangKeluarResponse> getAll(Pageable pageable, Long currentUserId, Role currentRole) {
        @SuppressWarnings("null")
        Page<BarangKeluar> page = currentRole == Role.ADMIN
                ? barangKeluarRepository.findAll(pageable)
                : barangKeluarRepository.findByUserId(currentUserId, pageable);

        List<BarangKeluarResponse> content = page.getContent()
                .stream()
                .map(barangKeluarMapper::toResponse)
                .collect(Collectors.toList());

        return new PageResponse<>(content, page.getNumber(), page.getTotalPages(), page.getTotalElements());
    }

    @Override
    @Transactional
    public BarangKeluarResponse create(BarangKeluarRequest request, Long currentUserId) {
        @SuppressWarnings("null")
        Barang barang = barangRepository.findById(request.getBarangId())
                .orElseThrow(() -> new ResourceNotFoundException("Barang tidak ditemukan"));

        @SuppressWarnings("null")
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));

        BarangKeluar transaksi = BarangKeluar.builder()
                .barang(barang)
                .user(user)
                .jumlah(request.getJumlah())
                .tanggal(request.getTanggal())
                .keterangan(request.getKeterangan())
                .build();

        // Polymorphism: applyToStock() di sini memanggil barang.kurangiStok(),
        // yang otomatis melempar InsufficientStockException kalau stok tidak cukup
        StokTransaksi stokTransaksi = transaksi;
        stokTransaksi.applyToStock(barang);

        @SuppressWarnings("null")
        BarangKeluar saved = barangKeluarRepository.save(transaksi);
        return barangKeluarMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public void delete(Long id, Long currentUserId, Role currentRole) {
        @SuppressWarnings("null")
        BarangKeluar transaksi = barangKeluarRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Transaksi tidak ditemukan"));

        boolean isOwner = transaksi.getUser().getId().equals(currentUserId);
        if (currentRole != Role.ADMIN && !isOwner) {
            throw new UnauthorizedAccessException("Anda tidak berhak menghapus transaksi milik user lain");
        }

        // Rollback: kembalikan stok yang sempat dikurangi
        transaksi.getBarang().tambahStok(transaksi.getJumlah());
        barangKeluarRepository.delete(transaksi);
    }
}
