import { useCallback, useState } from 'react'

const useTextarea = (initial = '') => {
	const [value, setValue] = useState(initial)

	const onChange = useCallback((event) => {
		setValue(event?.target?.value ?? '')
	}, [])

	const reset = useCallback(() => {
		setValue(initial)
	}, [initial])

	return { value, onChange, setValue, reset }
}

export default useTextarea
