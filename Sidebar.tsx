import React from 'react';

const Sidebar: React.FC<{ activeMenu: string; setActiveMenu: (s: string)=>void; onLogout: ()=>void }> = ({ activeMenu, setActiveMenu, onLogout }) => {
  const menus = ['Data Guru','Data Siswa','Absensi','Absensi Manual','Rekap Data'];
  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <h3 className="text-lg font-bold mb-4">Menu</h3>
      <nav>
        {menus.map(m => (
          <div key={m} onClick={()=>setActiveMenu(m)} className={`p-2 rounded cursor-pointer ${activeMenu===m ? 'bg-gray-700' : ''}`}>{m}</div>
        ))}
      </nav>
      <div className="mt-6">
        <button onClick={onLogout} className="px-3 py-2 bg-red-500 rounded">Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;
