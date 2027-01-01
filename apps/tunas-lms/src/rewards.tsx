import { Art, Bunting, Part, art, useToast } from './ui'
import { treasures } from './content'
import { starTotal, useTunas } from './store'
import { InventoryGrid } from './parts/inventory-grid'
import { RewardTrack } from './parts/reward-track'

export function Rewards() {
  const {state, take, update} = useTunas(), toast = useToast()
  const items = state.bag.map((id) => treasures.find((t) => t.id === id)!)
  return (
    <>
      <Bunting />
      <Part slug="reward-track">
        <RewardTrack label="bintang" value={starTotal(state)} claimed={state.bag} rewards={treasures.filter((t) => t.stars).map((t) => ({id: t.id, goal: t.stars, name: t.name, image: art(t.image)}))}
          onClaim={(id) => { take(id); const t = treasures.find((t) => t.id === id)!; toast({title: t.name, text: 'Masuk ke ransel Piko.', icon: <Art name={t.image} />, color: 'var(--soft)'}) }} />
      </Part>
      <section className="pack">
        <Art name="piko-jump" />
        <Part slug="inventory-grid">
          <InventoryGrid key={items.length} label="Ransel Piko" rows={2} items={items.map((t) => ({...t, image: art(t.image)}))} onChange={(slots) => update({bag: slots.filter((id) => id !== null)})} />
          {!items.length && <p className="pack-empty">Masih kosong. Ambil hadiah bintang atau buka peti di akhir dunia.</p>}
        </Part>
      </section>
    </>
  )
}
