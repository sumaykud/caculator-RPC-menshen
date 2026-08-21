import { useState, useMemo } from 'react'

const formatRupiah = (angka) => {
  if (isNaN(angka) || angka === null || angka === '') return 'Rp 0'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka)
}

function App() {
  const [gajiBersih, setGajiBersih] = useState(10000000)
  const [persenRpc, setPersenRpc] = useState(50)
  const [cicilanBerjalan, setCicilanBerjalan] = useState(1000000)

  const hasil = useMemo(() => {
    const kapasitasMaksimal = gajiBersih * (persenRpc / 100)
    const batasCicilanKpr = kapasitasMaksimal - cicilanBerjalan
    return {
      kapasitasMaksimal,
      batasCicilanKpr: batasCicilanKpr > 0 ? batasCicilanKpr : 0,
      tidakCukup: batasCicilanKpr <= 0,
    }
  }, [gajiBersih, persenRpc, cicilanBerjalan])

  const handleNumberInput = (e, setter) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setter(value === '' ? 0 : parseInt(value, 10))
  }

  const NumberField = ({ label, value, onChange, prefix, suffix, hint }) => (
    <div className="field">
      <label className="field-label">
        {label}
      </label>
      <div className="field-control">
        {prefix && <span className="field-prefix">{prefix}</span>}
        <input
          type="text"
          inputMode="numeric"
          className="field-input"
          value={value.toLocaleString('id-ID')}
          onChange={(e) => handleNumberInput(e, onChange)}
        />
        {suffix && <span className="field-suffix">{suffix}</span>}
      </div>
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  )

  return (
    <div className="page">
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="brand">
            <span className="brand-mark">◐</span>
            <span className="brand-text">KPR<span className="brand-accent">Cerdas</span></span>
          </div>
          <nav className="nav-links">
            <a href="#kalkulator">Kalkulator</a>
            <a href="#tentang">Tentang RPC</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">Kalkulator RPC</span>
              <h1 className="hero-title">
                Ketahui berapa cicilan <span className="accent">KPR maksimal</span> yang bisa kamu ambil.
              </h1>
              <p className="hero-sub">
                Hitung kapasitas pembiayaanmu berdasarkan gaji bersih, persentase RPC bank, dan cicilan yang sedang berjalan — dalam hitungan detik.
              </p>
              <div className="hero-cta">
                <a href="#kalkulator" className="btn btn-primary">Mulai Hitung</a>
                <a href="#tentang" className="btn btn-ghost">Pelajari RPC →</a>
              </div>
              <div className="hero-stats">
                <div>
                  <p className="stat-num">2.3jt+</p>
                  <p className="stat-label">Pengguna</p>
                </div>
                <div>
                  <p className="stat-num">37 Bank</p>
                  <p className="stat-label">Terdaftar</p>
                </div>
                <div>
                  <p className="stat-num">Akurat</p>
                  <p className="stat-label">Sesuai OJK</p>
                </div>
              </div>
            </div>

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
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="result-section">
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
                  {hasil.tidakCicilanBerjalan && null}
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
                          {formatRupiah(gajiBersih)} × {persenRpc}%
                        </p>
                        <p className="step-result">= {formatRupiah(hasil.kapasitasMaksimal)}</p>
                      </div>
                    </li>
                    <li>
                      <div className="step-num">2</div>
                      <div className="step-body">
                        <p className="step-title">Kurangi Cicilan Berjalan</p>
                        <p className="step-formula">
                          {formatRupiah(hasil.kapasitasMaksimal)} − {formatRupiah(cicilanBerjalan)}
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

        <section id="tentang" className="about-section">
          <div className="container about-grid">
            <div>
              <span className="eyebrow">Apa itu RPC?</span>
              <h2 className="section-title">Rasio Pembiayaan Cicilan (RPC) yang aman.</h2>
              <p className="section-sub">
                RPC adalah persentase total cicilan bulanan (KPR + lainnya) terhadap pendapatan bersih. Bank
                dan OJK merekomendasikan angka di bawah 50% agar kamu tetap memiliki buffer untuk
                kebutuhan lain serta menghindari kredit macet.
              </p>
            </div>
            <div className="about-cards">
              <div className="mini-card">
                <div className="mini-icon icon-green">✓</div>
                <h4>Risiko Rendah</h4>
                <p>Cicilan di bawah 30% THP – ideal untuk keluarga muda.</p>
              </div>
              <div className="mini-card">
                <div className="mini-icon icon-blue">◉</div>
                <h4>Standar Bank</h4>
                <p>Rentang 40%–50% adalah ambang batas yang umum diterima.</p>
              </div>
              <div className="mini-card">
                <div className="mini-icon icon-orange">!</div>
                <h4>Perlu Hati-hati</h4>
                <p>Di atas 50% berisiko; pertimbangkan menunda pembelian.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section">
          <div className="container">
            <div className="faq-head">
              <span className="eyebrow">FAQ</span>
              <h2 className="section-title">Pertanyaan yang sering diajukan.</h2>
            </div>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Apakah hasil kalkulator ini sama dengan simulasi bank?</summary>
                <p>
                  Angka yang dihasilkan mengikuti rumus standar RPC yang digunakan sebagian besar bank di Indonesia.
                  Bank dapat memiliki suku bunga, tenor, dan kebijakan internal yang sedikit berbeda — gunakan
                  hasil ini sebagai acuan awal sebelum mengajukan.
                </p>
              </details>
              <details className="faq-item">
                <summary>Cicilan apa saja yang dimasukkan ke "Cicilan Berjalan"?</summary>
                <p>
                  Semua kewajiban cicilan bulanan yang berjalan: KPR sebelumnya, KKB motor/mobil,
                  kartu kredit (minimal 10% dari tagihan), pinjaman online, cicilan furniture, dan
                  cicilan resmi lainnya yang tercatat di SLIK OJK.
                </p>
              </details>
              <details className="faq-item">
                <summary>Berapa persen RPC yang disarankan OJK?</summary>
                <p>
                  OJK dan bank umumnya menyarankan total cicilan tidak melebihi 50% dari gaji bersih.
                  Untuk profil risiko lebih aman, banyak perencana keuangan menyarankan di bawah 40%.
                </p>
              </details>
              <details className="faq-item">
                <summary>Gaji saya termasuk pasangan? Bisa digabungkan?</summary>
                <p>
                  Bisa. Jika mengajukan KPR joint income, masukkan total gabungan gaji bersih kamu dan pasangan
                  pada kolom "Gaji Bersih" agar kapasitas pembiayaan menjadi lebih akurat.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand">
            <span className="brand-mark">◐</span>
            <span className="brand-text">KPR<span className="brand-accent">Cerdas</span></span>
          </div>
          <p className="copyright">© 2026 KPRCerdas. Untuk simulasi, bukan saran finansial resmi.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
