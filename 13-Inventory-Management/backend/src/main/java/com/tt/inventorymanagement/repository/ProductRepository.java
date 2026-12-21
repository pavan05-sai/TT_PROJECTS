package com.tt.inventorymanagement.repository;

import com.tt.inventorymanagement.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    boolean existsByProductId(String productId);

    Optional<Product> findByProductId(String productId);

    List<Product> findAllByOrderByNameAsc();

    long countByQuantityLessThan(int quantity);

    @Query("select p from Product p where lower(p.name) like lower(concat('%', :q, '%')) "
            + "or lower(p.productId) like lower(concat('%', :q, '%')) order by p.name")
    List<Product> search(@Param("q") String q);

    @Query("select coalesce(sum(p.price * p.quantity), 0) from Product p")
    BigDecimal totalStockValue();
}
