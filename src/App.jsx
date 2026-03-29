import Header from './components/Header'
import Hero from './components/Hero'
import PlayerShowcase from './components/PlayerShowcase'
import Schedule from './components/Schedule'
import Store from './components/Store'
import Footer from './components/Footer'
import JoinLeagueModal from './components/JoinLeagueModal'

function App() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <PlayerShowcase />
        <Schedule />
        <Store />
      </main>
      <Footer />
      <JoinLeagueModal />
    </div>
  )
}

export default App
