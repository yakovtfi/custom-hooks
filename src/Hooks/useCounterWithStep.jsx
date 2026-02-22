import { useCallback, useState } from 'react'

const useCounterWithStep = (initial = 0, step = 1) => {
	const [value, setValue] = useState(() => Number(initial) || 0)

	const inc = useCallback(() => {
		setValue((prev) => prev + (Number(step) || 0))
	}, [step])

	const dec = useCallback(() => {
		setValue((prev) => prev - (Number(step) || 0))
	}, [step])

	const reset = useCallback(() => {
		setValue(Number(initial) || 0)
	}, [initial])

	return { value, inc, dec, reset }
}

export default useCounterWithStep
