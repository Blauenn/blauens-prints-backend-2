import { useRef, useState, type ReactNode } from "react"

type Props = {
  timeout: number
  onComplete: () => void
  className?: string
  children: ReactNode
}

export default function HoldToConfirm({
  timeout,
  onComplete,
  className,
  children,
}: Props) {
  const [isHolding, setIsHolding] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const circumference = 2 * Math.PI * 19

  function handlePointerDown() {
    if (isHolding || isCompleted) return

    setIsHolding(true)

    holdTimer.current = setTimeout(() => {
      setIsHolding(false)
      setIsCompleted(true)
      onComplete()
    }, timeout)
  }

  function handlePointerUp() {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current)
      holdTimer.current = null
    }

    setIsHolding(false)
    setIsCompleted(false)
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center p-1 cursor-grab ${className}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: "none" }}
    >
      {children}

      <svg
        viewBox="0 0 44 44"
        className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] pointer-events-none -rotate-90"
      >
        {/* Background ring */}
        <circle
          cx="22"
          cy="22"
          r="19"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="2.5"
        />

        {/* Progress ring */}
        <circle
          cx="22"
          cy="22"
          r="19"
          fill="none"
          stroke="#f87171"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={isHolding || isCompleted ? 0 : circumference}
          style={{
            transition: isHolding
              ? `stroke-dashoffset ${timeout}ms ease-in-out`
              : "none",
          }}
        />
      </svg>
    </div>
  )
}
