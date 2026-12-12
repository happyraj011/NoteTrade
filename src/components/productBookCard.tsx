"use client";
import React from "react";
import ItemCard from "./itemCard";

interface ProductCardProps {
  product: {
    image: string;
    boardName: string;
    className: string;
    subjectName: string;
    price: string;
    edition: string;
    slug: string;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <ItemCard kind="book" href={`/bookPage/${product.slug}`} product={product} detail={{ label: "Edition", value: product.edition }} />
);

export default ProductCard;
