// service/BarangService.java
package com.inventory.backend.service;

import com.inventory.backend.dto.barang.BarangRequest;
import com.inventory.backend.dto.barang.BarangResponse;
import com.inventory.backend.dto.common.PageResponse;
import org.springframework.data.domain.Pageable;

import java.util.Set;

public interface BarangService {
    PageResponse<BarangResponse> getAll(String keyword, String kategori, Pageable pageable);
    BarangResponse getById(Long id);
    BarangResponse create(BarangRequest request);
    BarangResponse update(Long id, BarangRequest request);
    void delete(Long id);
    Set<String> getAllKategori();
}
