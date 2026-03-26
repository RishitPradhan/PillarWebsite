import { useRef, useEffect, useState } from 'react'
import { motion, useAnimation } from 'motion/react'

interface BlurTextProps {
  text: string
  className?: string
  delay?: number
  style?: React.CSSProperties
}

export default function BlurText({ text, className = '', delay = 0, style }: BlurTextProps) {
  const words = text.split(' ')
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const controls = useAnimation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          controls.start('visible')
        }
      },
      { threshold: 0.2 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [controls, isVisible])

  const wordVariants = {
    hidden: {
      filter: 'blur(10px)',
      opacity: 0,
      y: 50,
    },
    visible: (i: number) => ({
      filter: 'blur(0px)',
      opacity: 1,
      y: 0,
      transition: {
        delay: delay + i * 0.1,
        duration: 0.35,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  }

  return (
    <div ref={containerRef} className={className} style={style}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={wordVariants}
          initial="hidden"
          animate={controls}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}
