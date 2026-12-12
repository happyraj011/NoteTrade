"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useCart } from "@/context/CartContext";

export interface ItemCardProps {
  kind: "book" | "Notes";
  href: string;
  product: {
    image: string;
    boardName: string;
    className: string;
    subjectName: string;
    price: string | number;
    slug: string;
  };
  detail: { label: string; value: string | number };
}

export default function ItemCard({ kind, href, product, detail }: ItemCardProps) {
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(
      product.slug, 1, parseFloat(String(product.price)), product.boardName,
      product.className, product.subjectName, product.image, kind
    );
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={`${product.subjectName} cover`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-600 shadow">
          {product.boardName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-lg font-bold text-slate-900">{product.subjectName}</h3>
        <p className="mt-1 text-sm text-slate-500">
          Class {product.className} · {detail.label}: {detail.value}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <span className="text-2xl font-extrabold text-slate-900">₹{product.price}</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={handleAddToCart}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition focus:outline-none focus:ring-4 ${
              isAdded ? "bg-emerald-500 focus:ring-emerald-200" : "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-200"
            }`}
          >
            {isAdded ? "Added ✓" : "Add to cart"}
          </button>
          <Link
            href={href}
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
