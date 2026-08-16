import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'

function Loader({ heroRef, onComplete }) {
  const loaderRef = useRef(null)
  const logoRef = useRef(null)
  const taglineRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete })

      tl.set(heroRef.current, { autoAlpha: 0, filter: 'blur(15px)', scale: 1.08 })
        .fromTo(
          logoRef.current,
          { autoAlpha: 0, y: 20, filter: 'blur(10px)' },
          { autoAlpha: 1, duration: 0.8, ease: 'power3.out', filter: 'blur(0px)', y: 0 },
        )
        .fromTo(
          taglineRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, duration: 0.55, ease: 'power3.out', y: 0 },
          '+=0.15',
        )
        .to(
          loaderRef.current,
          { autoAlpha: 0, duration: 1.2, ease: 'power2.inOut', filter: 'blur(15px)' },
          '+=0.25',
        )
        .to(
          heroRef.current,
          { autoAlpha: 1, duration: 1.2, ease: 'power3.out', filter: 'blur(0px)', scale: 1 },
          '<',
        )
    }, loaderRef)

    return () => ctx.revert()
  }, [heroRef, onComplete])

  return (
    <section
      ref={loaderRef}
      aria-label="Loading NSK ETECH"
      className="absolute inset-0 z-10 flex min-h-screen items-center justify-center bg-white px-6 text-[#111111]"
    >
      <div className="flex -translate-y-2 flex-col items-center text-center">
        <div ref={logoRef} className="invisible">
          <p className="text-3xl font-medium tracking-[0.24em] sm:text-4xl md:text-5xl">NSK ETECH</p>
          <span className="mx-auto mt-5 block h-px w-8 bg-[#b58b3e]" />
        </div>
        <p
          ref={taglineRef}
          className="invisible mt-7 text-[10px] font-medium tracking-[0.25em] text-neutral-600 sm:text-xs"
        >
          ENGINEERING <span className="text-[#b58b3e]">•</span> DESIGN <span className="text-[#b58b3e]">•</span>{' '}
          CONSTRUCTION
        </p>
      </div>
    </section>
  )
}

export default Loader
