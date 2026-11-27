import { useEffect, useState } from 'react'
import {
  Header, Hero, HowItWorks, Boxes, BoxModal, Subscription, Gift,
  Sustainability, About, FAQ, Newsletter, Footer, CartDrawer,
} from './components/Sections'

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [activeBox, setActiveBox] = useState(null)
  const [toast, setToast] = useState('')

  const addToCart = (item) => {
    setCart((c) => {
      const found = c.find((i) => i.id === item.id)
      if (found) return c.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      return [...c, { id: item.id, name: item.name, qty: 1 }]
    })
    setToast(`${item.name} toegevoegd aan je mandje`)
  }

  const changeQty = (id, d) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0))

  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id))

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setActiveBox(null); setCartOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <Header cartCount={count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <HowItWorks />
        <Boxes onAdd={addToCart} onOpen={setActiveBox} />
        <Subscription onAdd={addToCart} />
        <Gift />
        <Sustainability />
        <About />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <BoxModal box={activeBox} onClose={() => setActiveBox(null)} onAdd={addToCart} />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onRemove={removeItem} onQty={changeQty} />
      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status">{toast}</div>
    </>
  )
}
