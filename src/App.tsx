import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import { useInventory } from './hooks/useInventory';

function App() {
  const inventoryProps = useInventory();

  return (
    <BrowserRouter>
      {/* ธีมสีน้ำเงินเข้ม Deep Navy */}
      <div className="min-h-screen bg-slate-950 font-sans text-white">
        
        {/* Navigation Bar แบบโปร่งแสงและดูดี */}
        <nav className="bg-slate-900/60 backdrop-blur-lg border-b border-slate-800 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
            
            {/* Logo หรือชื่อระบบ */}
            <div className="flex items-center gap-3">
              <span className="text-3xl">📦</span>
              <span className="text-2xl font-black text-emerald-400 tracking-tighter">Inventory Promax</span>
            </div>
            
            {/* เมนู Link แบบ Modern Rounded Pills */}
            <div className="flex gap-2 bg-slate-800 p-1 rounded-full border border-slate-700">
              {[
                { to: '/', label: 'Dashboard' },
                { to: '/products', label: 'จัดการสต๊อก' },
              ].map(link => (
                <NavLink 
                  key={link.to}
                  to={link.to} 
                  className={({ isActive }) => `
                    px-6 py-2.5 rounded-full transition-all duration-300 font-bold text-sm
                    ${isActive 
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/30" 
                      : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                    }
                  `}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            
            {/* ส่วนแสดง Admin หรือ Profile (จำลองไว้ก่อน) */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-emerald-300 border border-slate-600">
                    AD
                </div>
                <span className="font-medium text-sm text-slate-300">Admin</span>
            </div>
          </div>
        </nav>

        {/* Content Area ส่วนแสดงเนื้อหาหลัก */}
        <main className="max-w-7xl mx-auto px-8 py-12">
          <Routes>
            <Route path="/" element={<Dashboard products={inventoryProps.products} />} />
            <Route path="/products" element={<Products {...inventoryProps} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;