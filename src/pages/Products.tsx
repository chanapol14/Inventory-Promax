import React, { useState } from 'react';
import type { Product } from '../types';

interface ProductsProps {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

const Products: React.FC<ProductsProps> = ({ products, addProduct, updateQuantity, deleteProduct }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !quantity) return;
    addProduct(name, Number(price), Number(quantity));
    setName(''); setPrice(''); setQuantity('');
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
        {/* ส่วนหัวหน้าจอ */}
        <div className="mb-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
                <h1 className="text-7xl font-extrabold text-white tracking-tighter">จัดการสต๊อกสินค้า</h1>
                <p className="mt-3 text-xl text-slate-400 max-w-2xl">เพิ่ม ลบ หรือปรับจำนวนสินค้าในคลัง</p>
            </div>
            {/* ช่องค้นหาแบบทันสมัย */}
            <div className="relative w-full md:w-96">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                <input
                    type="text"
                    placeholder="ค้นหาชื่อสินค้า..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-full py-4 pl-14 pr-6 text-white text-base shadow-sm outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
                />
            </div>
        </div>

        {/* ฟอร์มเพิ่มสินค้าแบบ Modern Card */}
        <form onSubmit={handleAddProduct} className="bg-slate-900/60 p-10 rounded-3xl shadow-xl shadow-slate-950/20 mb-12 border border-slate-800 flex flex-col md:flex-row gap-8 items-end transition-all hover:border-emerald-700 hover:shadow-emerald-950/20">
          <div className="flex-[3] w-full">
            <label className="block text-sm font-semibold text-slate-300 mb-3 tracking-wider">ชื่อสินค้า</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white shadow-inner outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all" placeholder="เช่น MacBook Pro 14" />
          </div>
          <div className="flex-1 w-full md:w-auto">
            <label className="block text-sm font-semibold text-slate-300 mb-3 tracking-wider">ราคา (฿)</label>
            <input type="number" min="0" value={price} onChange={e => setPrice(e.target.value)} required className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white shadow-inner outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all" placeholder="0" />
          </div>
          <div className="flex-1 w-full md:w-auto">
            <label className="block text-sm font-semibold text-slate-300 mb-3 tracking-wider">จำนวน</label>
            <input type="number" min="0" value={quantity} onChange={e => setQuantity(e.target.value)} required className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-white shadow-inner outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all" placeholder="0" />
          </div>
          <button type="submit" className="w-full md:w-auto bg-emerald-600 text-white px-10 py-4 rounded-full hover:bg-emerald-700 transition-colors font-bold text-lg shadow-lg shadow-emerald-950/30 active:scale-[0.98]">
            + เพิ่มสินค้า
          </button>
        </form>

        {/* รายการสินค้าแบบสวยงาม */}
        <div className="space-y-6">
          {filteredProducts.map(product => {
            const isOutOfStock = product.quantity === 0;
            return (
              <div 
                key={product.id} 
                className={`p-6 rounded-3xl border transition-all duration-300 ${
                  isOutOfStock 
                    ? 'bg-red-950/40 border-red-900 shadow-lg shadow-red-950/30' 
                    : 'bg-slate-900/60 border-slate-800 shadow-xl shadow-slate-950/20 hover:border-emerald-700 hover:shadow-emerald-950/20'
                } flex flex-col md:flex-row justify-between items-start md:items-center gap-6`}
              >
                <div className="flex items-center gap-5">
                    {/* ไอคอนสินค้าเบื้องต้น */}
                    <div className={`w-16 h-16 rounded-2xl ${isOutOfStock ? 'bg-red-900' : 'bg-slate-800'} flex items-center justify-center text-3xl border border-slate-700`}>
                        {product.name.toLowerCase().includes('mac') ? '💻' : product.name.toLowerCase().includes('iphone') ? '📱' : '📦'}
                    </div>
                    <div>
                        <h3 className={`font-bold text-xl ${isOutOfStock ? 'text-red-100' : 'text-white'}`}>
                            {product.name} 
                        </h3>
                        <p className={`mt-1 text-base ${isOutOfStock ? 'text-red-300' : 'text-slate-400'}`}>
                            ราคา <span className="font-bold text-white">฿{product.price.toLocaleString()}</span> | 
                            คงเหลือ: <span className={`font-bold ${isOutOfStock ? 'text-red-400' : 'text-emerald-400'}`}>{product.quantity}</span> ชิ้น
                        </p>
                    </div>
                </div>
                
                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    {isOutOfStock && (
                        <span className="text-sm font-bold bg-red-900/50 text-red-300 px-4 py-2 rounded-full mr-3 border border-red-800">สินค้าหมด</span>
                    )}
                    <div className="flex gap-2 bg-slate-800 p-1.5 rounded-full border border-slate-700">
                        <button onClick={() => updateQuantity(product.id, -1)} className="w-10 h-10 flex items-center justify-center bg-slate-700/50 rounded-full hover:bg-slate-700 text-slate-300 font-bold text-xl active:scale-95">-</button>
                        <button onClick={() => updateQuantity(product.id, 1)} className="w-10 h-10 flex items-center justify-center bg-emerald-600 rounded-full hover:bg-emerald-700 text-white font-bold text-xl active:scale-95">+</button>
                    </div>
                  <button onClick={() => deleteProduct(product.id)} className="w-10 h-10 flex items-center justify-center bg-red-900 text-red-300 rounded-full hover:bg-red-800 transition-colors shadow-inner border border-red-800 active:scale-95">
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-slate-900/60 rounded-3xl border border-dashed border-slate-700 shadow-inner">
              <p className="text-5xl mb-5">🔍</p>
              <p className="text-xl text-slate-400 font-medium">ไม่พบข้อมูลสินค้าที่ค้นหา</p>
              <p className="text-slate-500 mt-2">ลองใช้คำค้นหาอื่น หรือเพิ่มสินค้าใหม่</p>
            </div>
          )}
        </div>
      </div>
  );
};

export default Products;