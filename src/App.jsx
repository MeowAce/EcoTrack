import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { Leaf, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

const EMISSION_FACTORS = {
  Mobil: 0.19,
  Motor: 0.10,
  Bus: 0.04,
  Sepeda: 0
};

const DAILY_LIMIT = 2.0; // Batas emisi harian dalam kg CO2

const App = () => {
  const [distance, setDistance] = useState('');
  const [vehicle, setVehicle] = useState('Mobil');
  
  // Load data dari localStorage saat pertama kali render, default array kosong
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('ecoTrackHistory');
    // Hapus entri limit lama jika ada di localStorage untuk mencegah masalah rendering
    let parsedSaved = saved ? JSON.parse(saved) : [];
    if (parsedSaved.some(item => item.isLimit)) {
        parsedSaved = parsedSaved.filter(item => !item.isLimit);
        localStorage.setItem('ecoTrackHistory', JSON.stringify(parsedSaved));
    }
    return parsedSaved;
  });

  // Simpan ke localStorage setiap kali state history berubah
  useEffect(() => {
    localStorage.setItem('ecoTrackHistory', JSON.stringify(history));
  }, [history]);

  const totalEmissions = history
    // Tidak perlu memfilter, karena limit tidak lagi di history
    .reduce((acc, curr) => acc + curr.co2, 0);

  const handleCalculate = (e) => {
    e.preventDefault();
    const distNum = parseFloat(distance);
    if (isNaN(distNum) || distNum <= 0) return;

    const co2Produced = (distNum * EMISSION_FACTORS[vehicle]).toFixed(2);
    const newData = {
      id: Date.now(),
      name: vehicle,
      distance: distNum,
      co2: parseFloat(co2Produced),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setHistory([...history, newData]);
    setDistance('');
  };

  const clearHistory = () => {
    if (window.confirm("Hapus semua data hari ini?")) {
      setHistory([]); // Set history ke array kosong
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 text-slate-800 font-sans">
      {/* Analytics */}
      <Analytics />
      
      {/* Header */}
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-emerald-900 tracking-tight flex items-center gap-3">
            <Leaf className="text-emerald-500 w-10 h-10" fill="currentColor" /> EcoTrack<span className="text-emerald-500">.</span>
          </h1>
          <p className="text-slate-500 font-medium">Sustainable Tech Dashboard v2026</p>
        </div>
        <button 
          onClick={clearHistory}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          title="Reset Data"
        >
          <Trash2 size={24} />
        </button>
      </header>

      <main className="max-w-5xl mx-auto space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Emisi</p>
            <h3 className="text-3xl font-black mt-1 text-slate-800">{totalEmissions.toFixed(2)} <span className="text-lg font-normal text-slate-400">kg CO2</span></h3>
          </div>
          
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Sisa Kuota</p>
            <h3 className={`text-3xl font-black mt-1 ${totalEmissions > DAILY_LIMIT ? 'text-red-500' : 'text-emerald-600'}`}>
              {Math.max(0, DAILY_LIMIT - totalEmissions).toFixed(2)} <span className="text-lg font-normal text-slate-400">kg</span>
            </h3>
          </div>

          <div className={`p-6 rounded-3xl shadow-sm border flex items-center gap-4 ${totalEmissions > DAILY_LIMIT ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'}`}>
            {totalEmissions > DAILY_LIMIT ? (
              <AlertCircle className="text-red-500 w-10 h-10" />
            ) : (
              <CheckCircle className="text-emerald-500 w-10 h-10" />
            )}
            <div>
              <p className="font-bold text-slate-800">{totalEmissions > DAILY_LIMIT ? 'Over Limit!' : 'Bumi Tersenyum'}</p>
              <p className="text-sm opacity-70">{totalEmissions > DAILY_LIMIT ? 'Kurangi penggunaan mobil.' : 'Gaya hidupmu sangat hijau.'}</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Input Form */}
          <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6">Log Perjalanan</h2>
            <form onSubmit={handleCalculate} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Kendaraan</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.keys(EMISSION_FACTORS).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVehicle(v)}
                      className={`py-3 px-4 rounded-xl text-sm font-bold transition-all ${vehicle === v ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Jarak (Kilometer)</label>
                <input 
                  type="number" 
                  step="0.1"
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none text-lg font-semibold"
                  placeholder="0.0"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-2xl shadow-xl transition-transform active:scale-95"
              >
                Simpan Aktivitas
              </button>
            </form>
          </div>

          {/* Chart */}
          <div className="md:col-span-3 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6">Analisis Visual</h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={history}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="timestamp" fontSize={10} tick={{fill: '#94a3b8'}} />
                  {/* Tampilkan Sumbu Y dengan tick yang jelas */}
                  <YAxis fontSize={10} tick={{fill: '#94a3b8'}} />
                  <Tooltip 
                    cursor={{fill: '#F8FAFC'}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}}
                  />
                  {/* Tambahkan ReferenceLine untuk Limit sebagai garis putus-putus abu-abu */}
                  <ReferenceLine y={DAILY_LIMIT} stroke="#E2E8F0" strokeDasharray="5 5" label={{ value: 'Limit Harian (2.0)', position: 'insideRight', fill: '#94a3b8', fontSize: 10 }} />
                  <Bar dataKey="co2" radius={[6, 6, 0, 0]}>
                    {history.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        // Hapus entry.isLimit check dari kode lama
                        fill={entry.co2 > 1 ? '#F43F5E' : '#10B981'} 
                      />
                    ))}
                    {/* Tooltip Kustom (Optional: Menampilkan jarak dan kendaraan) */}
                    <Tooltip content={<CustomTooltip />} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex gap-4 text-xs font-bold text-slate-400 uppercase">
              <div className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded-full"></span> Rendah (&lt;= 1kg)</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded-full"></span> Tinggi (&gt; 1kg)</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 bg-slate-200 rounded-full"></span> Garis Limit</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Komponen Tooltip Kustom (Optional untuk fungsionalitas tambahan)
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-4 rounded-xl shadow-xl border border-slate-100">
        <p className="text-xs font-bold text-slate-400 uppercase">{label}</p>
        <p className="text-sm font-semibold">{data.name} ({data.distance} km)</p>
        <p className="text-xl font-black text-emerald-900">{data.co2.toFixed(2)} kg CO2</p>
      </div>
    );
  }
  return null;
};

return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 text-slate-800 font-sans">
      {/* ... Header dan Main konten EcoTrack ... */}
      
      {/* Letakkan komponen Analytics di bagian paling bawah render */}
      <Analytics />
    </div>
  );
};

export default App;