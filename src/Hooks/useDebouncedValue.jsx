import { useEffect, useState } from 'react'

const useDebouncedValue = (value, delayMs = 300) => {
	const [debouncedValue, setDebouncedValue] = useState(value)

	useEffect(() => {
		const timeoutId = window.setTimeout(() => {
			setDebouncedValue(value)
		}, delayMs)

		return () => {
			window.clearTimeout(timeoutId)
		}
	}, [value, delayMs])

	return debouncedValue
}

export default useDebouncedValue
