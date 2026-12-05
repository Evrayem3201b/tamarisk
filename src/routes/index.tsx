import { createFileRoute } from '@tanstack/react-router'
import { Craft, Footer, Header, Hero } from '../components/Chrome'
import { Menu } from '../components/Menu'
import { Reserve } from '../components/Reserve'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Craft />
        <Reserve />
      </main>
      <Footer />
    </div>
  )
}
