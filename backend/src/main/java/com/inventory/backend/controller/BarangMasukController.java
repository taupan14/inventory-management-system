// controller/BarangMasukController.java
package com.inventory.backend.controller;

import com.inventory.backend.dto.common.ApiResponse;
import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.dto.transaksi.BarangMasukRequest;
import com.inventory.backend.dto.transaksi.BarangMasukResponse;
import com.inventory.backend.security.CustomUserDetails;
import com.inventory.backend.service.BarangMasukService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/barang-masuk")
@RequiredArgsConstructor
public class BarangMasukController {

    private final BarangMasukService barangMasukService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<BarangMasukResponse>>> getAll(
            Pageable pageable,
            @AuthenticationPrincipal CustomUserDetails currentUser) {
        var result = barangMasukService.getAll(pageable, currentUser.getId(), currentUser.getRole());
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BarangMasukResponse>> create(
            @Valid @RequestBody BarangMasukRequest request,
            @AuthenticationPrincipal CustomUserDetails currentUser) {
        var created = barangMasukService.create(request, currentUser.getId());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Barang masuk berhasil dicatat", created));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            @AuthenticationPrincipal CustomUserDetails currentUser) {
        barangMasukService.delete(id, currentUser.getId(), currentUser.getRole());
        return ResponseEntity.ok(ApiResponse.success("Transaksi berhasil dihapus", null));
    }
}
