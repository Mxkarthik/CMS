import { useRef, useState } from 'react'
import Hero from './components/Hero/Hero'
import Loader from './components/Loader/Loader'

function App() {
  const [loading, setLoading] = useState(true)
  const heroRef = useRef(null)

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101010]">
      <Hero heroRef={heroRef} />
      {loading && <Loader heroRef={heroRef} onComplete={() => setLoading(false)} />}
    </main>
  )
}

export default App
