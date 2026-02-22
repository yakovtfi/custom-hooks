import { useEffect, useRef, useState } from 'react'

const usePrevious = (value) => {
	const valueRef = useRef(value)
	const [previousValue, setPreviousValue] = useState(undefined)

	useEffect(() => {
		setPreviousValue(valueRef.current)
		valueRef.current = value
	}, [value])

	return previousValue
}

export default usePrevious
