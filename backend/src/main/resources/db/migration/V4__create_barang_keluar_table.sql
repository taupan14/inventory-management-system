-- src/main/resources/db/migration/V4__create_barang_keluar_table.sql

CREATE TABLE barang_keluar (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    barang_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    jumlah INT NOT NULL,
    tanggal DATE NOT NULL,
    keterangan VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_barang_keluar_barang FOREIGN KEY (barang_id) REFERENCES barang(id) ON DELETE RESTRICT,
    CONSTRAINT fk_barang_keluar_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,

    INDEX idx_barang_keluar_tanggal (tanggal),
    INDEX idx_barang_keluar_user (user_id)
) ENGINE=InnoDB;