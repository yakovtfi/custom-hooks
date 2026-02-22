import { useCallback, useMemo, useState } from 'react'

const isBrowser = typeof window !== 'undefined'

const readStoredValue = (key, defaultValue) => {
	if (!isBrowser) return defaultValue
	try {
		const raw = window.sessionStorage.getItem(key)
		return raw === null ? defaultValue : JSON.parse(raw)
	} catch {
		return defaultValue
	}
}

const useSessionStorageState = (key, defaultValue) => {
	const resolvedDefault = useMemo(
		() => (typeof defaultValue === 'function' ? defaultValue() : defaultValue),
		[defaultValue]
	)

	const [value, setValueState] = useState(() => readStoredValue(key, resolvedDefault))

	const setValue = useCallback(
		(nextValue) => {
			setValueState((prev) => {
				const resolved = typeof nextValue === 'function' ? nextValue(prev) : nextValue
				if (isBrowser) {
					try {
						window.sessionStorage.setItem(key, JSON.stringify(resolved))
					} catch {
						// ignore storage write failures
					}
				}
				return resolved
			})
		},
		[key]
	)

	const remove = useCallback(() => {
		if (isBrowser) {
			try {
				window.sessionStorage.removeItem(key)
			} catch {
				// ignore storage remove failures
			}
		}
		setValueState(resolvedDefault)
	}, [key, resolvedDefault])

	return { value, setValue, remove }
}

export default useSessionStorageState
