import { useCallback, useEffect, useRef, useState } from 'react'

const useInterval = (callback, intervalMs, enabled = true) => {
	const callbackRef = useRef(callback)
	const intervalIdRef = useRef(null)
	const [isRunning, setIsRunning] = useState(Boolean(enabled))

	useEffect(() => {
		callbackRef.current = callback
	}, [callback])

	const stop = useCallback(() => {
		if (intervalIdRef.current !== null) {
			window.clearInterval(intervalIdRef.current)
			intervalIdRef.current = null
		}
		setIsRunning(false)
	}, [])

	const start = useCallback(() => {
		if (intervalIdRef.current !== null) return
		intervalIdRef.current = window.setInterval(() => {
			callbackRef.current?.()
		}, intervalMs)
		setIsRunning(true)
	}, [intervalMs])

	useEffect(() => {
		let microTaskCancelled = false

		if (enabled) {
			queueMicrotask(() => {
				if (!microTaskCancelled) {
					start()
				}
			})
		} else {
			queueMicrotask(() => {
				if (!microTaskCancelled) {
					stop()
				}
			})
		}

		return () => {
			microTaskCancelled = true
			if (intervalIdRef.current !== null) {
				window.clearInterval(intervalIdRef.current)
				intervalIdRef.current = null
			}
		}
	}, [enabled, start, stop])

	return { start, stop, isRunning }
}

export default useInterval
