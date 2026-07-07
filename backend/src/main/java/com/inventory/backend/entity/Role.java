package com.inventory.backend.entity;

public enum Role {
    ADMIN {
        @Override
        public boolean canManageUsers() {
            return true;
        }
    },
    STAFF {
        @Override
        public boolean canManageUsers() {
            return false;
        }
    };

    public abstract boolean canManageUsers();
}
