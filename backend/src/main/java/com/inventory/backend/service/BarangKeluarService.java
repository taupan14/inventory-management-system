// service/BarangKeluarService.java
package com.inventory.backend.service;

import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.dto.transaksi.BarangKeluarRequest;
import com.inventory.backend.dto.transaksi.BarangKeluarResponse;
import com.inventory.backend.entity.Role;
import org.springframework.data.domain.Pageable;

public interface BarangKeluarService {
    PageResponse<BarangKeluarResponse> getAll(Pageable pageable, Long currentUserId, Role currentRole);
    BarangKeluarResponse create(BarangKeluarRequest request, Long currentUserId);
    void delete(Long id, Long currentUserId, Role currentRole);
}
