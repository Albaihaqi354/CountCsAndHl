import { useState, useRef, useEffect } from 'react'
import './index.css'
import { SKU_LIST, SKU_MAP } from './data/skuData'

// ─── SKU Searchable Dropdown ─────────────────────────────────────────────────
function SKUDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(value || '')
  const ref = useRef(null)

  const filtered = search.length === 0
    ? SKU_LIST
    : SKU_LIST.filter(s =>
        s.sku.toLowerCase().includes(search.toLowerCase()) ||
        s.brand.toLowerCase().includes(search.toLowerCase()) ||
        s.desc.toLowerCase().includes(search.toLowerCase())
      )

  useEffect(() => {
    setSearch(value || '')
  }, [value])

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const select = (item) => {
    setSearch(item.sku)
    onChange(item)
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <input
        type="text"
        value={search}
        onChange={e => { setSearch(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        placeholder="Cari SKU..."
        className="w-full result-cell rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/50 placeholder-white/30 cursor-pointer"
      />
      {/* Caret */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-[#1e1b3a] border border-white/20 rounded-xl shadow-2xl overflow-hidden max-h-52 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-white/30 text-xs text-center">Tidak ada hasil</div>
          ) : (
            filtered.map(item => (
              <button
                key={item.sku}
                onMouseDown={() => select(item)}
                className="w-full text-left px-3 py-2 hover:bg-yellow-500/10 transition-colors duration-100 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-yellow-400 font-bold text-sm">{item.sku}</span>
                    <span className="text-white/40 text-xs ml-2">{item.brand}</span>
                  </div>
                  <span className="text-white/50 text-xs truncate">{item.desc} · {item.volume}</span>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}

// ─── Converter 1: CS → HL ────────────────────────────────────────────────────
function ConverterTable1({ rows, onRowChange, onAddRow, onDeleteRow }) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="header-badge text-black font-bold text-sm px-3 py-1 rounded-full w-fit">Converter 1</div>
          <span className="text-white/60 text-sm">CS → HL &nbsp;
            <span className="text-yellow-400 font-semibold">CS</span>
            <span className="text-white/40"> × Faktor = </span>
            <span className="text-emerald-400 font-semibold">HL</span>
          </span>
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <div className="hidden sm:grid grid-cols-12 gap-3 mb-3">
          <div className="col-span-4 text-white/50 text-xs font-semibold uppercase tracking-wider">SKU / Barang</div>
          <div className="col-span-2 text-white/50 text-xs font-semibold uppercase tracking-wider text-center">Kemasan</div>
          <div className="col-span-1 text-yellow-400 text-xs font-semibold uppercase tracking-wider text-center">CS</div>
          <div className="col-span-2 text-white/50 text-xs font-semibold uppercase tracking-wider text-center">Faktor</div>
          <div className="col-span-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider text-center">HL (Hasil)</div>
          <div className="col-span-1 text-white/30 text-xs font-semibold uppercase tracking-wider text-center">Hapus</div>
        </div>
        <div className="space-y-4 sm:space-y-2">
          {rows.map((row, idx) => (
            <Row1
              key={row.id}
              row={row}
              onChange={(field, val) => onRowChange(idx, field, val)}
              onDelete={() => onDeleteRow(idx)}
              showDelete={rows.length > 1}
            />
          ))}
        </div>
        <button
          onClick={onAddRow}
          className="add-btn mt-4 w-full py-2.5 rounded-xl border border-dashed border-yellow-500/40 text-yellow-400 text-sm font-medium hover:bg-yellow-500/10 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Baris
        </button>
        {rows.length > 1 && <Total1 rows={rows} />}
      </div>
    </div>
  )
}

function Row1({ row, onChange, onDelete, showDelete }) {
  const skuData = SKU_MAP[row.sku]
  const factor = row.customFactor !== undefined ? parseFloat(row.customFactor) : (skuData?.factor ?? 0)
  const cs = parseFloat(row.cs)
  const hlResult = (!isNaN(cs) && !isNaN(factor) && factor > 0) ? (cs * factor).toFixed(1) : ''

  return (
    <div className="converter-row grid grid-cols-2 sm:grid-cols-12 gap-3 items-center bg-white/3 rounded-2xl sm:rounded-xl px-4 py-4 sm:px-3 sm:py-2 fade-in relative border border-white/5">
      {/* SKU - Full column on mobile */}
      <div className="col-span-2 sm:col-span-4">
        <label className="sm:hidden text-white/30 text-[10px] uppercase font-bold mb-1 block">SKU / Barang</label>
        <SKUDropdown
          value={row.sku}
          onChange={(item) => {
            onChange('sku', item.sku)
            onChange('customFactor', undefined)
          }}
        />
      </div>

      {/* Kemasan - Hidden on mobile if no SKU, or small layout */}
      <div className="col-span-2 sm:col-span-2 text-center sm:text-center order-last sm:order-none">
        {skuData ? (
          <div className="text-white/50 text-xs leading-tight flex sm:block items-center justify-center gap-2">
            <div className="text-white/70 font-medium truncate sm:max-w-full max-w-[150px]">{skuData.desc}</div>
            <div className="text-white/30 font-mono">{skuData.volume}</div>
          </div>
        ) : (
          <span className="hidden sm:inline text-white/20 text-xs">—</span>
        )}
      </div>

      {/* CS Input */}
      <div className="col-span-1 sm:col-span-1">
        <label className="sm:hidden text-yellow-400/50 text-[10px] uppercase font-bold mb-1 block">CS</label>
        <input
          type="number"
          value={row.cs}
          onChange={e => onChange('cs', e.target.value)}
          placeholder="0"
          min="0"
          className="input-yellow w-full rounded-lg px-2 py-2 text-sm text-center"
        />
      </div>

      {/* Factor Input */}
      <div className="col-span-1 sm:col-span-2">
        <label className="sm:hidden text-white/30 text-[10px] uppercase font-bold mb-1 block text-right">Faktor</label>
        <input
          type="number"
          value={row.customFactor !== undefined ? row.customFactor : (factor || '')}
          onChange={e => onChange('customFactor', e.target.value)}
          placeholder="0.0000"
          step="0.0001"
          className="w-full result-cell rounded-lg px-2 py-2 text-xs text-center focus:outline-none focus:ring-2 focus:ring-yellow-500/50 placeholder-white/20"
        />
      </div>

      {/* HL Result */}
      <div className="col-span-2 sm:col-span-2">
        <label className="sm:hidden text-emerald-400/50 text-[10px] uppercase font-bold mb-1 block">Hasil HL</label>
        <div className="result-cell rounded-lg px-3 py-2 text-sm text-center font-mono bg-emerald-500/5 border-emerald-500/20">
          {hlResult !== '' ? <span className="text-emerald-400 font-bold">{hlResult}</span> : <span className="text-white/20">—</span>}
        </div>
      </div>

      {/* Delete button - Absolute on mobile top-right */}
      <div className="absolute top-2 right-2 sm:relative sm:top-0 sm:right-0 col-span-1 flex justify-center">
        {showDelete && (
          <button onClick={onDelete} className="delete-btn p-1.5 sm:p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

function Total1({ rows }) {
  let totalCS = 0, totalHL = 0
  rows.forEach(row => {
    const skuData = SKU_MAP[row.sku]
    const factor = row.customFactor !== undefined ? parseFloat(row.customFactor) : (skuData?.factor ?? 0)
    const cs = parseFloat(row.cs)
    if (!isNaN(cs) && !isNaN(factor) && factor > 0) { totalCS += cs; totalHL += cs * factor }
  })
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-12 gap-3 items-center border-t border-white/10 pt-4">
      <div className="col-span-2 sm:col-span-4 text-white/40 text-[10px] sm:text-xs font-semibold uppercase pl-1 text-center sm:text-left">Total Keseluruhan</div>
      <div className="hidden sm:block col-span-2"></div>
      
      <div className="col-span-1 sm:col-span-1 p-2 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
        <label className="sm:hidden text-yellow-400/50 text-[9px] uppercase font-bold block text-center mb-1">Total CS</label>
        <div className="text-center text-yellow-400 font-bold text-sm">{totalCS || '—'}</div>
      </div>

      <div className="hidden sm:block col-span-2"></div>
      
      <div className="col-span-1 sm:col-span-2 p-2 bg-emerald-400/10 rounded-lg border border-emerald-400/20">
        <label className="sm:hidden text-emerald-400/50 text-[9px] uppercase font-bold block text-center mb-1">Total HL</label>
        <div className="text-center text-emerald-400 font-bold font-mono text-sm">{totalHL > 0 ? totalHL.toFixed(1) : '—'}</div>
      </div>
      
      <div className="hidden sm:block col-span-1"></div>
    </div>
  )
}

// ─── Converter 2: HL → CS ────────────────────────────────────────────────────
function ConverterTable2({ rows, onRowChange, onAddRow, onDeleteRow }) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="header-badge text-black font-bold text-sm px-3 py-1 rounded-full w-fit">Converter 2</div>
          <span className="text-white/60 text-sm">HL → CS &nbsp;
            <span className="text-yellow-400 font-semibold">HL</span>
            <span className="text-white/40"> ÷ Faktor = </span>
            <span className="text-emerald-400 font-semibold">CS</span>
            <span className="text-white/40"> (dibulatkan)</span>
          </span>
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <div className="hidden sm:grid grid-cols-12 gap-3 mb-3">
          <div className="col-span-4 text-white/50 text-xs font-semibold uppercase tracking-wider">SKU / Barang</div>
          <div className="col-span-2 text-white/50 text-xs font-semibold uppercase tracking-wider text-center">Kemasan</div>
          <div className="col-span-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider text-center">CS (Hasil)</div>
          <div className="col-span-2 text-white/50 text-xs font-semibold uppercase tracking-wider text-center">Faktor</div>
          <div className="col-span-1 text-yellow-400 text-xs font-semibold uppercase tracking-wider text-center">HL</div>
          <div className="col-span-1 text-white/30 text-xs font-semibold uppercase tracking-wider text-center">Hapus</div>
        </div>
        <div className="space-y-4 sm:space-y-2">
          {rows.map((row, idx) => (
            <Row2
              key={row.id}
              row={row}
              onChange={(field, val) => onRowChange(idx, field, val)}
              onDelete={() => onDeleteRow(idx)}
              showDelete={rows.length > 1}
            />
          ))}
        </div>
        <button
          onClick={onAddRow}
          className="add-btn mt-4 w-full py-2.5 rounded-xl border border-dashed border-yellow-500/40 text-yellow-400 text-sm font-medium hover:bg-yellow-500/10 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Baris
        </button>
        {rows.length > 1 && <Total2 rows={rows} />}
      </div>
    </div>
  )
}

function Row2({ row, onChange, onDelete, showDelete }) {
  const skuData = SKU_MAP[row.sku]
  const factor = row.customFactor !== undefined ? parseFloat(row.customFactor) : (skuData?.factor ?? 0)
  const hl = parseFloat(row.hl)
  // CS = HL ÷ factor  (rounded to whole number)
  const csResult = (!isNaN(hl) && !isNaN(factor) && factor > 0) ? Math.round(hl / factor) : ''

  return (
    <div className="converter-row grid grid-cols-2 sm:grid-cols-12 gap-3 items-center bg-white/3 rounded-2xl sm:rounded-xl px-4 py-4 sm:px-3 sm:py-2 fade-in relative border border-white/5">
      {/* SKU - Full column on mobile */}
      <div className="col-span-2 sm:col-span-4">
        <label className="sm:hidden text-white/30 text-[10px] uppercase font-bold mb-1 block">SKU / Barang</label>
        <SKUDropdown
          value={row.sku}
          onChange={(item) => {
            onChange('sku', item.sku)
            onChange('customFactor', undefined)
          }}
        />
      </div>

      {/* Kemasan - Hidden on mobile if no SKU, or small layout */}
      <div className="col-span-2 sm:col-span-2 text-center sm:text-center order-last sm:order-none">
        {skuData ? (
          <div className="text-white/50 text-xs leading-tight flex sm:block items-center justify-center gap-2">
            <div className="text-white/70 font-medium truncate sm:max-w-full max-w-[150px]">{skuData.desc}</div>
            <div className="text-white/30 font-mono">{skuData.volume}</div>
          </div>
        ) : (
          <span className="hidden sm:inline text-white/20 text-xs">—</span>
        )}
      </div>

      {/* CS Result */}
      <div className="col-span-2 sm:col-span-2">
        <label className="sm:hidden text-emerald-400/50 text-[10px] uppercase font-bold mb-1 block">Hasil CS</label>
        <div className="result-cell rounded-lg px-3 py-2 text-sm text-center font-mono bg-emerald-500/5 border-emerald-500/20">
          {csResult !== '' ? <span className="text-emerald-400 font-bold">{csResult}</span> : <span className="text-white/20">—</span>}
        </div>
      </div>

      {/* Factor Input */}
      <div className="col-span-1 sm:col-span-2">
        <label className="sm:hidden text-white/30 text-[10px] uppercase font-bold mb-1 block">Faktor</label>
        <input
          type="number"
          value={row.customFactor !== undefined ? row.customFactor : (factor || '')}
          onChange={e => onChange('customFactor', e.target.value)}
          placeholder="0.0000"
          step="0.0001"
          className="w-full result-cell rounded-lg px-2 py-2 text-xs text-center focus:outline-none focus:ring-2 focus:ring-yellow-500/50 placeholder-white/20"
        />
      </div>

      {/* HL Input */}
      <div className="col-span-1 sm:col-span-1">
        <label className="sm:hidden text-yellow-400/50 text-[10px] uppercase font-bold mb-1 block text-right">HL</label>
        <input
          type="number"
          value={row.hl}
          onChange={e => onChange('hl', e.target.value)}
          placeholder="0"
          min="0"
          step="0.1"
          className="input-yellow w-full rounded-lg px-2 py-2 text-sm text-center"
        />
      </div>

      {/* Delete button - Absolute on mobile top-right */}
      <div className="absolute top-2 right-2 sm:relative sm:top-0 sm:right-0 col-span-1 flex justify-center">
        {showDelete && (
          <button onClick={onDelete} className="delete-btn p-1.5 sm:p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

function Total2({ rows }) {
  let totalHL = 0, totalCS = 0
  rows.forEach(row => {
    const skuData = SKU_MAP[row.sku]
    const factor = row.customFactor !== undefined ? parseFloat(row.customFactor) : (skuData?.factor ?? 0)
    const hl = parseFloat(row.hl)
    if (!isNaN(hl) && !isNaN(factor) && factor > 0) { totalHL += hl; totalCS += hl / factor }
  })
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-12 gap-3 items-center border-t border-white/10 pt-4">
      <div className="col-span-2 sm:col-span-4 text-white/40 text-[10px] sm:text-xs font-semibold uppercase pl-1 text-center sm:text-left">Total Keseluruhan</div>
      <div className="hidden sm:block col-span-2"></div>

      <div className="col-span-1 sm:col-span-2 p-2 bg-emerald-400/10 rounded-lg border border-emerald-400/20">
        <label className="sm:hidden text-emerald-400/50 text-[9px] uppercase font-bold block text-center mb-1">Total CS</label>
        <div className="text-center text-emerald-400 font-bold font-mono text-sm">{totalCS > 0 ? Math.round(totalCS) : '—'}</div>
      </div>

      <div className="hidden sm:block col-span-2"></div>
      
      <div className="col-span-1 sm:col-span-1 p-2 bg-yellow-400/10 rounded-lg border border-yellow-400/20">
        <label className="sm:hidden text-yellow-400/50 text-[9px] uppercase font-bold block text-center mb-1">Total HL</label>
        <div className="text-center text-yellow-400 font-bold text-sm">{totalHL > 0 ? totalHL.toFixed(1) : '—'}</div>
      </div>
      
      <div className="hidden sm:block col-span-1"></div>
    </div>
  )
}

// ─── Formula Info ─────────────────────────────────────────────────────────────
function FormulaCard() {
  return (
    <div className="glass-card rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="flex items-center gap-3 bg-yellow-500/10 rounded-xl px-4 py-3">
        <div className="text-2xl font-black text-yellow-400">1</div>
        <div>
          <div className="text-white/80 text-sm font-semibold">CS → HL</div>
          <div className="text-white/40 text-xs mt-0.5">CS × Faktor = <span className="text-emerald-400">HL</span></div>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-yellow-500/10 rounded-xl px-4 py-3">
        <div className="text-2xl font-black text-yellow-400">2</div>
        <div>
          <div className="text-white/80 text-sm font-semibold">HL → CS</div>
          <div className="text-white/40 text-xs mt-0.5">HL ÷ Faktor = <span className="text-emerald-400">CS</span> (dibulatkan)</div>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
        <div className="w-3 h-3 rounded-full bg-yellow-400 shrink-0"></div>
        <div className="text-white/50 text-xs">
          Kolom <span className="text-yellow-400 font-semibold">kuning</span> = Input wajib isi<br/>
          Faktor diisi otomatis saat pilih SKU
        </div>
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────
let nextId1 = 2, nextId2 = 2

export default function App() {
  const [rows1, setRows1] = useState([{ id: 1, sku: 'AB1D', cs: '', hl: '', customFactor: undefined }])
  const [rows2, setRows2] = useState([{ id: 1, sku: 'AB1D', cs: '', hl: '', customFactor: undefined }])

  const handleChange1 = (idx, field, val) => setRows1(p => { const u = [...p]; u[idx] = { ...u[idx], [field]: val }; return u })
  const handleAdd1 = () => setRows1(p => [...p, { id: nextId1++, sku: '', cs: '', hl: '', customFactor: undefined }])
  const handleDelete1 = (idx) => setRows1(p => p.filter((_, i) => i !== idx))

  const handleChange2 = (idx, field, val) => setRows2(p => { const u = [...p]; u[idx] = { ...u[idx], [field]: val }; return u })
  const handleAdd2 = () => setRows2(p => [...p, { id: nextId2++, sku: '', cs: '', hl: '', customFactor: undefined }])
  const handleDelete2 = (idx) => setRows2(p => p.filter((_, i) => i !== idx))

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 rounded-full px-4 py-1 text-yellow-400 text-xs font-semibold uppercase tracking-widest mb-2">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
            Kalkulator Konversi SKU
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            <span className="text-yellow-400">CS</span> ↔ <span className="text-emerald-400">HL</span> Converter
          </h1>
          <p className="text-white/40 text-sm">Perhitungan konversi Casis ↔ Hekto Liter berdasarkan SKU Barang</p>
        </div>

        <FormulaCard />
        <ConverterTable1 rows={rows1} onRowChange={handleChange1} onAddRow={handleAdd1} onDeleteRow={handleDelete1} />
        <ConverterTable2 rows={rows2} onRowChange={handleChange2} onAddRow={handleAdd2} onDeleteRow={handleDelete2} />

        <div className="text-center text-white/20 text-xs pb-4 space-y-1">
          <div>CS = Casis (pack) &nbsp;|&nbsp; HL = Hekto Liter &nbsp;|&nbsp; SKU = Kode Barang</div>
          <div className="text-white/30">
            © {new Date().getFullYear()} <span className="text-yellow-500/60 font-semibold">Bian Albaihaqi</span>. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  )
}
