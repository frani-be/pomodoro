/**
 * Web Worker that emits tick messages at a fixed interval. Timers inside a worker
 * are not affected by the intensive throttling browsers apply to hidden tabs,
 * so the countdown keeps its pace even when the page is in the background.
 */
let intervalId = null

self.onmessage = (event) => {
    if (event.data === 'start') {
        clearInterval(intervalId)
        intervalId = setInterval(() => self.postMessage('tick'), 250)
    } else if (event.data === 'stop') {
        clearInterval(intervalId)
        intervalId = null
    }
}
