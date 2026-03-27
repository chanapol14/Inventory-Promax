import { useState } from 'react';
import type{ Product } from '../types';


export const useInventory = () => {
  // ใส่ข้อมูลเริ่มต้นเล็กน้อยเพื่อให้เห็นภาพ
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'คีย์บอร์ด', price: 1500, quantity: 10 },
    { id: 2, name: 'เมาส์', price: 500, quantity: 0 },
  ]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(), // ใช้ Timestamp เป็น ID ชั่วคราว
      name,
      price,
      quantity
    };
    setProducts([...products, newProduct]);
  };

  const updateQuantity = (id: number, delta: number) => {
    setProducts(products.map(product => {
      if (product.id === id) {
        // อัปเดตจำนวน โดยใช้ Math.max เพื่อไม่ให้ค่าน้อยกว่า 0
        return { ...product, quantity: Math.max(0, product.quantity + delta) };
      }
      return product;
    }));
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter(product => product.id !== id));
  };

  return { products, addProduct, updateQuantity, deleteProduct };
};

