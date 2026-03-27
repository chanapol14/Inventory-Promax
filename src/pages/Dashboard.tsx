import React from 'react';
import type { Product } from '../types';

interface DashboardProps {
  products: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ products }) => {
  const totalItems = products.length;
  const totalValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
  const outOfStockCount = products.filter(product => product.quantity === 0).length;

  // ข้อมูลสำหรับการ์ดสรุปผล พร้อมไอคอนที่ดูดี
  const stats = [
    {
      title: 'จำนวนรายการสินค้าทั้งหมด',
      value: totalItems.toLocaleString(),
      unit: 'ชนิด',
      icon: '📦',
      bgColor: 'bg-slate-800/50',
      accentColor: 'border-emerald-700',
      numColor: 'text-white'
    },
    {
      title: 'มูลค่ารวมของสต๊อกสินค้า',
      value: `฿${totalValue.toLocaleString()}`,
      unit: '',
      icon: '💰',
      bgColor: 'bg-slate-800/50',
      accentColor: 'border-emerald-700',
      numColor: 'text-emerald-400'
    },
    {
      title: 'สินค้าที่ของหมด (Out of Stock)',
      value: outOfStockCount.toLocaleString(),
      unit: 'รายการ',
      icon: '🚨',
      bgColor: 'bg-red-950/50',
      accentColor: 'border-red-900',
      numColor: 'text-red-400'
    },
  ];

  return (
    <div>
      {/* ส่วนหัวหน้าจอ (พาดหัวขนาดใหญ่พิเศษ) */}
      <div className="mb-16">
        <h1 className="text-7xl font-extrabold text-white tracking-tighter">สรุปภาพรวมระบบ</h1>
        <p className="mt-3 text-xl text-slate-400 max-w-2xl">สถานะสต๊อกสินค้าปัจจุบันทั้งหมด</p>
      </div>
      
      {/* Grid ของ Metric Cards แบบ Modern Luxury */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className={`bg-slate-900 ${stat.bgColor} p-8 rounded-3xl border ${stat.accentColor} shadow-xl shadow-slate-950/20 flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-emerald-950/20`}>
            {/* ไอคอน */}
            <div className={`w-20 h-20 rounded-full ${stat.bgColor} flex items-center justify-center text-4xl mb-6 shadow-inner border border-slate-700`}>
                {stat.icon}
            </div>
            
            {/* ชื่อของการ์ด */}
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">{stat.title}</p>
            
            {/* ตัวเลขขนาดใหญ่พิเศษ ( text-6xl ) */}
            <p className={`text-6xl font-extrabold ${stat.numColor} tracking-tight`}>{stat.value}</p>
            
            {/* หน่วย (ถ้ามี) */}
            {stat.unit && <p className="text-slate-400 mt-2">{stat.unit}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;