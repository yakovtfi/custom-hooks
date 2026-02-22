import { useCallback, useState } from 'react'

const useToggle = (initial = false) => {
  const [value, setValue] = useState(Boolean(initial))

  const toggle = useCallback(() => {
    setValue((prev) => !prev)
  }, [])

  const setTrue = useCallback(() => {
    setValue(true)
  }, [])

  const setFalse = useCallback(() => {
    setValue(false)
  }, [])

  return { value, toggle, setTrue, setFalse }
}

export default useToggle