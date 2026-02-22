import { useCallback, useState } from 'react'

const useCounter = (initial = 0) => {
	const [value, setValue] = useState(() => Number(initial) || 0)

	const inc = useCallback(() => {
		setValue((prev) => prev + 1)
	}, [])

	const dec = useCallback(() => {
		setValue((prev) => prev - 1)
	}, [])

	const reset = useCallback(() => {
		setValue(Number(initial) || 0)
	}, [initial])

	return { value, inc, dec, reset }
}

export default useCounter
