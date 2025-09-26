"use client";

import { useState } from "react";
import { PRODUCTS } from "@/lib/products_data";
import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
    const [products, setProducts] = useState(PRODUCTS);

    const [deletedProducts, setDeletedProducts] = useState([]);

    const handleDelete = (product) => {
        setProducts(products.filter((p) => p.id !== product.id));
        setDeletedProducts([...deletedProducts, product]);
    };

    return (
        <div className={styles.container}>
            <section className={styles.mainSection}>
                <h2>Main Products</h2>
                <div className={styles.productsGrid}>
                    {products.map((product) => (
                        <div key={product.id} className={styles.itemContainer}>
                            <Image
                                src={product.image}
                                alt={product.title}
                                width={150}
                                height={150}
                            />
                            <h3>{product.title}</h3>
                            <h5>{product.price}</h5>
                            <button
                                onClick={() => handleDelete(product)}
                                className={styles.deleteButton}
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {deletedProducts.length > 0 && (
                <section className={styles.deletedSectionWrapper}>
                    <h2>Deleted Products</h2>
                    {deletedProducts.map((product) => (
                        <div key={product.id} className={styles.deletedItem}>
                            <Image
                                src={product.image}
                                alt={product.title}
                                width={50}
                                height={50}
                            />
                            <span>{product.title} - {product.price}</span>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
}
