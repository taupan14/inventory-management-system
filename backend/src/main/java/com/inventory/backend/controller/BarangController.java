// controller/BarangController.java
package com.inventory.backend.controller;

import com.inventory.backend.dto.barang.BarangRequest;
import com.inventory.backend.dto.barang.BarangResponse;
import com.inventory.backend.dto.common.ApiResponse;
import com.inventory.backend.dto.common.PageResponse;
import com.inventory.backend.service.BarangService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequestMapping("/api/barang")
@RequiredArgsConstructor
public class BarangController {

    private final BarangService barangService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<BarangResponse>>> getAll(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String kategori,
            Pageable pageable) {
        PageResponse<BarangResponse> result = barangService.getAll(keyword, kategori, pageable);
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/kategori")
    public ResponseEntity<ApiResponse<Set<String>>> getAllKategori() {
        return ResponseEntity.ok(ApiResponse.success(barangService.getAllKategori()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BarangResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(barangService.getById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BarangResponse>> create(@Valid @RequestBody BarangRequest request) {
        // System.out.println(request);
        BarangResponse created = barangService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Barang berhasil ditambahkan", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<BarangResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody BarangRequest request) {
        BarangResponse updated = barangService.update(id, request);
        return ResponseEntity.ok(ApiResponse.success("Barang berhasil diperbarui", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        barangService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Barang berhasil dihapus", null));
    }
}
