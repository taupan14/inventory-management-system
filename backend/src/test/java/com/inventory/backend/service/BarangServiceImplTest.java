package com.inventory.backend.service;


import com.inventory.backend.dto.barang.BarangRequest;
import com.inventory.backend.entity.Barang;
import com.inventory.backend.exception.DuplicateResourceException;
import com.inventory.backend.exception.ResourceNotFoundException;
import com.inventory.backend.mapper.BarangMapper;
import com.inventory.backend.repository.BarangRepository;
import com.inventory.backend.service.impl.BarangServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BarangServiceImplTest {

    @Mock
    private BarangRepository barangRepository;

    @Mock
    private BarangMapper barangMapper;

    @InjectMocks
    private BarangServiceImpl barangService;

    private BarangRequest request;

    @BeforeEach
    void setUp() {
        request = new BarangRequest();
        request.setKodeBarang("BRG-001");
        request.setNamaBarang("Kabel HDMI 2m");
        request.setKategori("Elektronik");
        request.setSatuan("pcs");
        request.setHarga(new BigDecimal("45000"));
        request.setStok(10);
    }

    @SuppressWarnings("null")
    @Test
    void create_shouldSucceed_whenKodeBarangBelumDipakai() {
        when(barangRepository.existsByKodeBarang("BRG-001")).thenReturn(false);
        when(barangMapper.toEntity(request)).thenReturn(new Barang());
        when(barangRepository.save(any(Barang.class))).thenReturn(new Barang());
        when(barangMapper.toResponse(any(Barang.class))).thenReturn(null);

        assertDoesNotThrow(() -> barangService.create(request));
        verify(barangRepository, times(1)).save(any(Barang.class));
    }

    @SuppressWarnings("null")
    @Test
    void create_shouldThrowDuplicateResourceException_whenKodeBarangSudahDipakai() {
        when(barangRepository.existsByKodeBarang("BRG-001")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> barangService.create(request));
        verify(barangRepository, never()).save(any(Barang.class));
    }

    @Test
    void getById_shouldThrowResourceNotFoundException_whenIdTidakDitemukan() {
        when(barangRepository.findById(999L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> barangService.getById(999L));
    }
}
