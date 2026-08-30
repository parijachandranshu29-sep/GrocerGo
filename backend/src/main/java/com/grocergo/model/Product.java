package com.grocergo.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "product")
@Data
@NoArgsConstructor
public class Product {

    @Id
    private Long id;

    private String name;

    private String category;

    private Double price;

    @Column(length = 500)
    private String imageUrl;

    private String unitLabel;

    private Boolean inStock = true;
}
