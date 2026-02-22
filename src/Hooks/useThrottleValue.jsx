import { useEffect, useRef, useState } from 'react'

const useThrottleValue = (value, intervalMs = 300) => {
	const [throttledValue, setThrottledValue] = useState(value)
	const lastRunRef = useRef(0)
	const timeoutRef = useRef(null)

	useEffect(() => {
		const now = Date.now()
		const elapsed = now - lastRunRef.current

		const remaining = elapsed >= intervalMs ? 0 : intervalMs - elapsed
		timeoutRef.current = window.setTimeout(() => {
			setThrottledValue(value)
			lastRunRef.current = Date.now()
		}, remaining)

		return () => {
			if (timeoutRef.current) {
				window.clearTimeout(timeoutRef.current)
			}
		}
	}, [value, intervalMs])

	return throttledValue
}

export default useThrottleValue
