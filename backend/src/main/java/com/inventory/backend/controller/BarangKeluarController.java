// controller/BarangKeluarController.java
package com.inventory.backend.controller;

import com.inventory.backend.dto.common.ApiResponse;
import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.dto.transaksi.BarangKeluarRequest;
import com.inventory.backend.dto.transaksi.BarangKeluarResponse;
import com.inventory.backend.security.CustomUserDetails;
import com.inventory.backend.service.BarangKeluarService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/barang-keluar")
@RequiredArgsConstructor
public class BarangKeluarController {

    private final BarangKeluarService barangKeluarService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<BarangKeluarResponse>>> getAll(
            Pageable pageable,
            @AuthenticationPrincipal CustomUserDetails currentUser) {
        var result = barangKeluarService.getAll(pageable, currentUser.getId(), currentUser.getRole());
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BarangKeluarResponse>> create(
            @Valid @RequestBody BarangKeluarRequest request,
            @AuthenticationPrincipal CustomUserDetails currentUser) {
        var created = barangKeluarService.create(request, currentUser.getId());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Barang keluar berhasil dicatat", created));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            @AuthenticationPrincipal CustomUserDetails currentUser) {
        barangKeluarService.delete(id, currentUser.getId(), currentUser.getRole());
        return ResponseEntity.ok(ApiResponse.success("Transaksi berhasil dihapus", null));
    }
}
