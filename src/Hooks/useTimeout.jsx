import { useCallback, useEffect, useRef, useState } from 'react'

const useTimeout = (callback, delayMs, enabled = true) => {
	const callbackRef = useRef(callback)
	const timeoutIdRef = useRef(null)
	const [isScheduled, setIsScheduled] = useState(false)

	useEffect(() => {
		callbackRef.current = callback
	}, [callback])

	const cancel = useCallback(() => {
		if (timeoutIdRef.current !== null) {
			window.clearTimeout(timeoutIdRef.current)
			timeoutIdRef.current = null
		}
		setIsScheduled(false)
	}, [])

	const start = useCallback(() => {
		if (timeoutIdRef.current !== null) {
			window.clearTimeout(timeoutIdRef.current)
		}

		timeoutIdRef.current = window.setTimeout(() => {
			callbackRef.current?.()
			timeoutIdRef.current = null
			setIsScheduled(false)
		}, delayMs)

		setIsScheduled(true)
	}, [delayMs])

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
					cancel()
				}
			})
		}

		return () => {
			microTaskCancelled = true
			if (timeoutIdRef.current !== null) {
				window.clearTimeout(timeoutIdRef.current)
				timeoutIdRef.current = null
			}
		}
	}, [enabled, start, cancel])

	return { start, cancel, isScheduled }
}

export default useTimeout
