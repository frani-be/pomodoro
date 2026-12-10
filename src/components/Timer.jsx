/**
 * The Timer component in this React application manages a countdown timer with customizable work,
 * short break, and long break durations, along with control buttons for starting, pausing, and
 * restarting the timer.
 * @returns The `Timer` component is being returned. It contains JSX elements for displaying the timer,
 * progress bar, control buttons, and cycle information based on the timer settings and state
 * variables.
 */
import { useState, useEffect, useRef } from 'react'
import { useTimerSettings } from '../contexts/TimerSettingsContext'
import ControlButton from './ControlButton'
import CircularProgress from './CircularProgress'
import soundFile from '../assets/click.mp3'
import finishFile from '../assets/finish.wav'

let timerWorker = null
const getTimerWorker = () => {
    if (!timerWorker) {
        timerWorker = new Worker(new URL('../timerWorker.js', import.meta.url), { type: 'module' })
    }
    return timerWorker
}

const Timer = () => {
    const { settings, isActive, setIsActive, hasStarted, setHasStarted } = useTimerSettings()

    let workMinutes = settings.workMinutes * 60
    let shortBreakMinutes = settings.shortBreakMinutes * 60
    let longBreakMinutes = settings.longBreakMinutes * 60
    let numberOfCycles = settings.numberOfCycles

    const [timeLeft, setTimeLeft] = useState(workMinutes)
    const [cycle, setCycle] = useState('work')
    const [cyclesCompleted, setCyclesCompleted] = useState(0)

    const timeLeftRef = useRef(timeLeft)
    timeLeftRef.current = timeLeft
    const timerExpired = timeLeft <= 0

    const totalTime = cycle === 'work' ? workMinutes : cycle === 'shortBreak' ? shortBreakMinutes : longBreakMinutes
    const progress = (timeLeft / totalTime) * 100

    /**
     * The `nextCycle` function in JavaScript React manages the progression of work, short breaks, and
     * long breaks based on the number of cycles completed and user settings.
     */
    const nextCycle = () => {
        if (cycle === 'work') {
            const newCyclesCompleted = cyclesCompleted + 1
            setCyclesCompleted(newCyclesCompleted)
            if (newCyclesCompleted % numberOfCycles === 0) {
                setCycle('longBreak')
                setTimeLeft(longBreakMinutes)
            } else {
                setCycle('shortBreak')
                setTimeLeft(shortBreakMinutes)
            }
        } else {
            setCycle('work')
            setTimeLeft(workMinutes)
        }

        if (cyclesCompleted < numberOfCycles) {
            setIsActive(settings.autoplay)
        } else {
            restartTimer()
        }
    }

    /**
    * The `useEffect` hook in the provided code snippet is responsible for managing the timer
    * functionality within the `Timer` component in the React application. 
    */
    useEffect(() => {
        if (!isActive && hasStarted) {
            return
        }

        if (!isActive) {
            setTimeLeft(workMinutes)
            return
        }

        if (!hasStarted) {
            setHasStarted(true)
        }

        if (timeLeft <= 0) {
            return
        }

        const endTime = Date.now() + timeLeftRef.current * 1000
        const tick = () => {
            setTimeLeft(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)))
        }

        if (typeof Worker !== 'undefined') {
            const worker = getTimerWorker()
            worker.addEventListener('message', tick)
            worker.postMessage('start')
            return () => {
                worker.postMessage('stop')
                worker.removeEventListener('message', tick)
            }
        }

        const interval = setInterval(tick, 250)
        return () => clearInterval(interval)
        // timeLeft is read through timeLeftRef so the interval is not recreated on every tick
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workMinutes, isActive, hasStarted, cycle, cyclesCompleted, timerExpired])

    useEffect(() => {
        if (isActive && hasStarted && timeLeft === 0) {
            const finished = cycle === 'longBreak' && cyclesCompleted >= numberOfCycles
            nextCycle()
            const audio = new Audio(finished ? finishFile : soundFile)
            audio.play()
        }
        // nextCycle and the cycle state are only needed when the countdown reaches zero
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timeLeft, isActive, hasStarted])

    useEffect(() => {
        const progressClasses = ["progress-work", "progress-short-break", "progress-long-break", "progress-default"]
        const currentClass = !hasStarted
            ? "progress-default"
            : cycle === 'work' ? "progress-work" : cycle === 'shortBreak' ? "progress-short-break" : "progress-long-break"
        document.body.classList.remove(...progressClasses)
        document.body.classList.add(currentClass)
        return () => document.body.classList.remove(...progressClasses)
    }, [cycle, hasStarted])

    useEffect(() => {
        document.title = hasStarted ? `${formatTime()} - Pomodoro Timer` : 'Pomodoro Timer'
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timeLeft, hasStarted])

    /**
     * The function `toggleTimer` toggles the value of `isActive` in a React component.
     */
    const toggleTimer = () => {
        setIsActive(!isActive)
    }

    /**
     * The `restartTimer` function resets the timer to its initial state for a work cycle in a React
     * application.
     */
    const restartTimer = () => {
        setTimeLeft(workMinutes)
        setIsActive(false)
        setHasStarted(false)
        setCycle('work')
        setCyclesCompleted(0)
    }

    /**
     * The `formatTime` function takes a time value in seconds and returns a formatted string in the
     * format "mm:ss".
     * @returns The `formatTime` function returns a formatted time string in the format "mm:ss" where
     * mm represents minutes and ss represents seconds. The function pads the minutes and seconds with
     * a leading '0' if they are less than 10.
     */
    const formatTime = () => {
        const minutes = Math.floor(timeLeft / 60)
        const seconds = Math.floor(timeLeft % 60)
        return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
    }

    return (
        <>
            <div className="position-relative d-inline-block pulse-once" id="progress" key={cycle}>
                <CircularProgress size={300} progress={progress} />
                <div className="position-absolute top-50 start-50 translate-middle text-center">
                    <span className='timer-digits font-monospace' data-test="timer-value">{formatTime()}</span>
                    <h3 className={`fs-6 mt-2 ${hasStarted ? `badge cycle-badge cycle-badge-${cycle}` : ''}`} aria-live="polite">{hasStarted === true ? (cycle === 'work' ? 'Work Time' : (cycle === 'shortBreak' ? 'Short Break' : 'Long Break')) : "Ready to start"}</h3>
                </div>
            </div>

            <h4 className="d-flex align-items-center gap-2">
                <span className="visually-hidden">{'Cycles: ' + cyclesCompleted + '/' + numberOfCycles}</span>
                <span aria-hidden="true" className="cycle-dots">
                    {Array.from({ length: numberOfCycles }, (_, i) => (
                        <span key={i} className={`cycle-dot${i < cyclesCompleted ? ' filled' : ''}`} />
                    ))}
                </span>
            </h4>

            <div className="d-flex justify-content-center align-items-center gap-3">
                <ControlButton text={isActive ? 'Pause' : 'Play'} onClick={toggleTimer} disabled={false} buttonType="primary" size="lg" label={isActive ? 'Pause timer' : 'Play timer'} />
                <ControlButton text='Restart' onClick={restartTimer} disabled={false} buttonType="outline-danger" size="sm" label="Restart timer" />
            </div>
        </>
    )
}

export default Timer
