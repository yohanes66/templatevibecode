import { useMemo } from 'react'
import { Link } from '@tanstack/react-router'
import { Art, Part, gallery, parts, useToast } from './ui'
import { dateKey, useTunas } from './store'
import { CopyButton } from './parts/copy-button'
import { HeatMap } from './parts/heat-map'
import { HoldButton } from './parts/hold-button'
import { ThemeSwitch } from './parts/theme-switch'

const weeks = 20
export function Profile() {
  const {state, update, reset} = useTunas(), toast = useToast()
  // Oldest first and seven rows from Monday to Sunday, so the last column may have days that are still to come.
  const {days, name} = useMemo(() => {
    const ahead = 6 - (new Date().getDay() + 6) % 7, total = weeks * 7
    const ago = (i: number) => total - 1 - i - ahead
    const d = (i: number) => { const d = new Date(); d.setDate(d.getDate() - ago(i)); return d }
    return {days: Array.from({length: total}, (_, i) => state.days[dateKey(ago(i))] ?? 0), name: (i: number) => d(i).toLocaleDateString('id-ID', {weekday: 'long', day: 'numeric', month: 'long'})}
  }, [state.days])
  return (
    <>
      <section className="me">
        <Art name="piko-wave" />
        <label>Nama<input maxLength={16} defaultValue={state.name} onBlur={(e) => { const name = e.target.value.trim(); if (name) update({name}); else e.target.value = state.name }} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} /></label>
        <label>Kelas<select value={state.grade} onChange={(e) => update({grade: e.target.value})}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>Kelas {n}</option>)}</select></label>
      </section>
      <Part slug="activity-heatmap"><HeatMap label={`Jawaban benar, ${weeks} minggu`} days={days} name={name} /></Part>
      <section className="settings">
        <div><span>Terang atau gelap</span><Part slug="theme-switch"><ThemeSwitch key={String(state.dark)} dark={state.dark} onChange={(dark) => setTimeout(() => update({dark}), 350)} /></Part></div>
        <label><span>Kurangi gerakan</span><input type="checkbox" role="switch" checked={state.still} onChange={(e) => update({still: e.target.checked})} /></label>
        <div><span>Mulai dari awal<small>Semua kemajuan di perangkat ini dihapus.</small></span><Part slug="hold-to-confirm"><HoldButton key={String(state.xp)} holding="Tahan terus" done="Sudah diulang" radius={14} onConfirm={() => { reset(); toast({title: 'Mulai dari awal', text: 'Petualangan baru menunggu.', icon: <Art name="compass" />, color: 'var(--soft)'}) }}>Tahan untuk hapus</HoldButton></Part></div>
      </section>
      <Link className="made profile-made" to="/komponen">Dibuat dengan Pages & Parts</Link>
    </>
  )
}

export function Parts() {
  const {state, update} = useTunas()
  return (
    <>
      <p className="lead">{parts.length} komponen di aplikasi ini berasal dari galeri gratis <a href={gallery} target="_blank" rel="noreferrer">pagesandparts.web.id</a>. Masing-masing hanya satu file React dan satu file CSS. Ambil semuanya, atau yang kamu suka saja.</p>
      <section className="settings"><label><span>Tampilkan nama komponen di layar</span><input type="checkbox" role="switch" checked={state.labels} onChange={(e) => update({labels: e.target.checked})} /></label></section>
      <ul className="parts-list">
        {parts.map(([slug, name, where]) => (
          <li key={slug}><a href={`${gallery}/components/${slug}`} target="_blank" rel="noreferrer"><b>{name}</b><small>{where}</small></a><CopyButton label="Salin perintah" done="Tersalin" text={`npx shadcn@latest add yohanes66/pagesandparts/${slug}`} /></li>
        ))}
      </ul>
    </>
  )
}
