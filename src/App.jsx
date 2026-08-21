import { useState, useRef, useLayoutEffect } from 'react'

const formatRupiah = (angka) => {
  if (isNaN(angka) || angka === null || angka === '') return 'Rp 0'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka)
}

const formatAngka = (angka) => {
  if (angka === null || angka === undefined || isNaN(angka) || angka === 0) return ''
  return Number(angka).toLocaleString('id-ID')
}

const parseAngka = (formatted) => {
  const hanyaDigit = String(formatted).replace(/[^0-9]/g, '')
  return hanyaDigit === '' ? 0 : parseInt(hanyaDigit, 10)
}

const hitungDigitDiDepan = (str, posisi) => {
  let n = 0
  const batas = Math.min(posisi, str.length)
  for (let i = 0; i < batas; i++) if (/[0-9]/.test(str[i])) n++
  return n
}

const cariPosisiUntukDigit = (str, targetDigit) => {
  let n = 0
  for (let i = 0; i < str.length; i++) {
    if (/[0-9]/.test(str[i])) {
      if (n === targetDigit) return i
      n++
    }
  }
  return str.length
}

function hitungRpc(gaji, persen, cicilan) {
  const kapasitasMaksimal = gaji * (persen / 100)
  const batasCicilanKpr = kapasitasMaksimal - cicilan
  return {
    gajiBersih: gaji,
    persenRpc: persen,
    cicilanBerjalan: cicilan,
    kapasitasMaksimal,
    batasCicilanKpr: batasCicilanKpr > 0 ? batasCicilanKpr : 0,
    tidakCukup: batasCicilanKpr <= 0,
  }
}

function NumberField({ label, value, onChange, prefix, suffix, hint }) {
  const inputRef = useRef(null)
  const cursorRestoreRef = useRef(null)

  useLayoutEffect(() => {
    const el = inputRef.current
    if (!el) return
    const info = cursorRestoreRef.current
    cursorRestoreRef.current = null

    if (document.activeElement === el && info !== null) {
      const teksSekarang = el.value
      const posisiBaru = cariPosisiUntukDigit(teksSekarang, info)
      el.setSelectionRange(posisiBaru, posisiBaru)
    } else if (document.activeElement !== el) {
      const len = el.value.length
      el.setSelectionRange(len, len)
    }
  }, [value])

  const handleChange = (e) => {
    const el = e.target
    const teksSebelum = el.value
    const posisiAwal = el.selectionStart
    const digitDiDepan = hitungDigitDiDepan(teksSebelum, posisiAwal)

    const angkaBaru = parseAngka(teksSebelum)
    cursorRestoreRef.current = digitDiDepan
    onChange(angkaBaru)
  }

  const handleKeyUp = (e) => {
    const el = e.currentTarget
    if (document.activeElement !== el) return
    if (cursorRestoreRef.current !== null) return
    const teks = el.value
    const pos = el.selectionStart
    const digitDiDepan = hitungDigitDiDepan(teks, pos)
    const posisiBenar = cariPosisiUntukDigit(teks, digitDiDepan)
    if (posisiBenar !== pos) el.setSelectionRange(posisiBenar, posisiBenar)
  }

  const nilaiTampil = formatAngka(value)

  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <div className="field-control">
        {prefix && <span className="field-prefix">{prefix}</span>}
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          className="field-input"
          value={nilaiTampil}
          onChange={handleChange}
          onKeyUp={handleKeyUp}
          onMouseUp={handleKeyUp}
        />
        {suffix && <span className="field-suffix">{suffix}</span>}
      </div>
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  )
}

function App() {
  const [gajiBersih, setGajiBersih] = useState(10000000)
  const [persenRpc, setPersenRpc] = useState(50)
  const [cicilanBerjalan, setCicilanBerjalan] = useState(1000000)
  const [hasil, setHasil] = useState(() => hitungRpc(10000000, 50, 1000000))
  const [sudahDihitung, setSudahDihitung] = useState(false)

  const handleHitung = () => {
    setHasil(hitungRpc(gajiBersih, persenRpc, cicilanBerjalan))
    setSudahDihitung(true)
    setTimeout(() => {
      document.getElementById('hasil-perhitungan')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 80)
  }

  return (
    <div className="page">
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="brand">
            <span className="brand-mark">◐</span>
            <span className="brand-text">KPR<span className="brand-accent">Cerdas</span></span>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner-single">
            <div className="hero-card-wrap">
              <div id="kalkulator" className="card calc-card">
                <div className="card-head">
                  <h2>Kalkulator Kapasitas KPR</h2>
                  <p>Masukkan data finansialmu di bawah ini.</p>
                </div>
                <div className="card-body">
                  <NumberField
                    label="Gaji Bersih (THP) per bulan"
                    value={gajiBersih}
                    onChange={setGajiBersih}
                    prefix="Rp"
                    hint="Gaji yang diterima setelah dipotong pajak & BPJS."
                  />
                  <div className="field">
                    <div className="field-label-row">
                      <label className="field-label">Persentase RPC Bank</label>
                      <span className="field-value-pill">{persenRpc}%</span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={70}
                      step={5}
                      value={persenRpc}
                      onChange={(e) => setPersenRpc(parseInt(e.target.value, 10))}
                      className="range-slider"
                    />
                    <div className="range-ticks">
                      <span>20%</span><span>40%</span><span>60%</span>
                    </div>
                    <p className="field-hint">Umumnya bank menggunakan 40% – 60% sesuai profil risiko.</p>
                  </div>
                  <NumberField
                    label="Cicilan Berjalan / bulan"
                    value={cicilanBerjalan}
                    onChange={setCicilanBerjalan}
                    prefix="Rp"
                    hint="Total semua cicilan: motor, mobil, kartu kredit, pinjaman online."
                  />
                  <button
                    type="button"
                    onClick={handleHitung}
                    className="btn-hitung"
                  >
                    Hitung Kapasitas KPR →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="hasil-perhitungan" className="result-section">
          <div className="container">
            <div className="result-card">
              <div className="result-card-head">
                <span className="result-tag">Hasil Perhitungan</span>
                <h3>Batas maksimal cicilan KPR kamu</h3>
              </div>
              <div className="result-card-body">
                <div className="result-main">
                  <p className="result-label">Cicilan KPR per bulan</p>
                  <p className={`result-amount ${hasil.tidakCukup ? 'danger' : ''}`}>
                    {formatRupiah(hasil.batasCicilanKpr)}
                  </p>
                  {hasil.tidakCukup ? (
                    <p className="result-msg danger">Cicilan berjalan melebihi kapasitas RPC. Kurangi cicilan atau tingkatkan pendapatanmu.</p>
                  ) : (
                    <p className="result-msg success">Kamu memiliki ruang cicilan yang sehat sesuai aturan bank.</p>
                  )}
                </div>

                <div className="result-breakdown">
                  <h4>Rincian Perhitungan</h4>
                  <ol className="steps">
                    <li>
                      <div className="step-num">1</div>
                      <div className="step-body">
                        <p className="step-title">Hitung Kapasitas Maksimal</p>
                        <p className="step-formula">
                          {formatRupiah(hasil.gajiBersih)} × {hasil.persenRpc}%
                        </p>
                        <p className="step-result">= {formatRupiah(hasil.kapasitasMaksimal)}</p>
                      </div>
                    </li>
                    <li>
                      <div className="step-num">2</div>
                      <div className="step-body">
                        <p className="step-title">Kurangi Cicilan Berjalan</p>
                        <p className="step-formula">
                          {formatRupiah(hasil.kapasitasMaksimal)} − {formatRupiah(hasil.cicilanBerjalan)}
                        </p>
                        <p className="step-result">= {formatRupiah(hasil.batasCicilanKpr)}</p>
                      </div>
                    </li>
                    <li className="step-final">
                      <div className="step-num">3</div>
                      <div className="step-body">
                        <p className="step-title">Batas Cicilan KPR</p>
                        <p className="step-result highlight">
                          Maksimal <strong>{formatRupiah(hasil.batasCicilanKpr)}</strong> / bulan
                        </p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
