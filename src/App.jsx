/**
 * App.jsx serves as the main component in a React application, structured for a Pomodoro timer. 
 */
import './App.css'
import { TimerSettingsProvider } from './contexts/TimerSettingsContext'
import Settings from './components/Settings'
import Timer from './components/Timer'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <header>
        <div className="container">
          <h1 className="text-center mt-lg-5 mb-lg-4 mt-3 mb-2">Pomodoro Timer</h1>
        </div>
      </header>
      <TimerSettingsProvider>
        <main className="container my-lg-4 mt-2 mb-4">
          <div className="d-flex flex-column flex-lg-row justify-content-center align-items-center align-items-lg-start gap-3 gap-lg-5 ">
            <section id="timer" className="d-flex flex-column justify-content-center align-items-center pt-lg-4 gap-3">
              <Timer />
            </section>
            <section id="settings" className="d-flex flex-column justify-content-start align-items-start bg-white shadow-sm pt-4 pb-5 px-4 rounded-4 col-lg-4 col-md-8 col-12 mb-4 mb-lg-0 gap-2 gap-lg-3">
              <Settings />
            </section>
          </div>
        </main>
      </TimerSettingsProvider>
      <Footer />
    </>
  )
}

export default App
