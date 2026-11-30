import { useEffect, useRef, useState } from "react"
import { animate, useInView } from "motion/react"

export default function CountUp({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, to])

  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>
}