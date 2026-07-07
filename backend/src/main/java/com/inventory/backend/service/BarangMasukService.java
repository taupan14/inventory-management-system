// service/BarangMasukService.java
package com.inventory.backend.service;

import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.dto.transaksi.BarangMasukRequest;
import com.inventory.backend.dto.transaksi.BarangMasukResponse;
import com.inventory.backend.entity.Role;
import org.springframework.data.domain.Pageable;

public interface BarangMasukService {
    PageResponse<BarangMasukResponse> getAll(Pageable pageable, Long currentUserId, Role currentRole);
    BarangMasukResponse create(BarangMasukRequest request, Long currentUserId);
    void delete(Long id, Long currentUserId, Role currentRole);
}
