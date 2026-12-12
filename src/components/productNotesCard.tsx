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
    score: string;
    slug: string;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <ItemCard kind="Notes" href={`/NotesPage/${product.slug}`} product={product} detail={{ label: "Score", value: `${product.score}%` }} />
);

export default ProductCard;
