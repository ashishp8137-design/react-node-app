import Header from './components/Header'
import Sidebar from './components/Sidebar'
import StatusCard from './components/StatusCard'
import Footer from './components/Footer'

import './App.css'

function App() {

  const cards = [
    {
      title: 'Frontend',
      value: 'Running',
      description: 'React + Vite Application',
      icon: '⚛️'
    },
    {
      title: 'Docker',
      value: 'Ready',
      description: 'Container Environment',
      icon: '🐳'
    },
    {
      title: 'Port',
      value: '5173',
      description: 'Vite Development Server',
      icon: '🌐'
    },
    {
      title: 'Environment',
      value: 'Development',
      description: 'Node.js 22 Alpine',
      icon: '💻'
    }
  ]

  return (
    <div className="app">

      <Sidebar />

      <main className="main-content">

        <Header />

        <section className="welcome">

          <h1>Docker Practice Dashboard</h1>

          <p>
            Welcome to your React + Docker application.
          </p>

        </section>

        <section className="status-grid">

          {cards.map((card, index) => (

            <StatusCard
              key={index}
              {...card}
            />

          ))}

        </section>

        <section className="info-section">

          <h2>Application Information</h2>

          <div className="info-box">

            <p><strong>Framework:</strong> React.js</p>

            <p><strong>Build Tool:</strong> Vite</p>

            <p><strong>Runtime:</strong> Node.js 22</p>

            <p><strong>Base Image:</strong> node:22-alpine</p>

            <p><strong>Container Port:</strong> 5173</p>

            <p><strong>Application Status:</strong> Active</p>

          </div>

        </section>

        <Footer />

      </main>

    </div>
  )
}

export default App