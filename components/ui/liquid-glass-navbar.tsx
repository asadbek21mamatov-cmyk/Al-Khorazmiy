"use client"

/**
 * Dynamic Island Capsule Navbar — Clean Sliding Pill Edition
 * Zero WebGL, zero water-droplet refraction, smooth hardware-accelerated pill indicator
 * that tracks Dynamic Island label expansion seamlessly in Dark & Light themes.
 */

import * as React from "react"

export type NimbusFx = "plane" | "drop" | "spin" | "glow" | "wave" | "pop" | "none"

export type LiquidNavItem = {
  label: string
  href?: string
  icon?: React.ReactNode
  /** subtle micro-interaction on tap */
  fx?: NimbusFx
}

export type LiquidNavbarProps = {
  items?: LiquidNavItem[]
  defaultActive?: number
  active?: number
  onChange?: (index: number, item: LiquidNavItem) => void
  /** "light" for bright backgrounds, "dark" for dark ones */
  tone?: "light" | "dark"
  /** icons only */
  compact?: boolean
  /** Dynamic Island mode: only active and hovered items smoothly expand their text label */
  dynamicIsland?: boolean
  /** optional subtle audio click (disabled by default) */
  sound?: boolean
  className?: string
  style?: React.CSSProperties
}

/* ---------- icons ---------- */
const I = (d: React.ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
)

export const NimbusIcons = {
  home: I(
    <>
      <path d="M3.5 11.2 12 4l8.5 7.2" />
      <path d="M6 9.6V20h12V9.6" />
      <path className="nv-door" d="M10 20v-5h4v5Z" />
    </>
  ),
  globe: I(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17" />
    </>
  ),
  plane: I(<path d="M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13" />),
  drop: I(<path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z" />),
  user: I(
    <>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.8 20c1.2-3.4 4-5 7.2-5s6 1.6 7.2 5" />
    </>
  ),
}

const DEFAULT_ITEMS: LiquidNavItem[] = [
  { label: "Home", icon: NimbusIcons.home, fx: "glow" },
  { label: "Explore", icon: NimbusIcons.globe, fx: "spin" },
  { label: "Flights", icon: NimbusIcons.plane, fx: "plane" },
  { label: "Weather", icon: NimbusIcons.drop, fx: "drop" },
  { label: "Profile", icon: NimbusIcons.user, fx: "wave" },
]

/* ---------- styles ---------- */
const NIMBUS_CSS = `
.nimbus-nav{--n-tint:rgba(241,245,249,.88);--n-fg:#0f172a;--n-fg-soft:rgba(15,23,42,.68);--n-rim:rgba(255,255,255,.9);
  position:relative;display:inline-flex;align-items:center;gap:2px;padding:4px 5px;border-radius:999px;isolation:isolate;
  font-family:"Plus Jakarta Sans",ui-sans-serif,-apple-system,"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-tap-highlight-color:transparent}
.nimbus-nav[data-tone="dark"]{--n-tint:rgba(12,22,44,.52);--n-fg:#F1F7FF;--n-fg-soft:rgba(241,247,255,.72);--n-rim:rgba(255,255,255,.22)}
.nimbus-glass{position:absolute;inset:0;border-radius:inherit;z-index:-2;overflow:hidden;background:var(--n-tint);
  -webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2);
  box-shadow:inset 0 1px 0 var(--n-rim),inset 0 0 0 1px rgba(255,255,255,.1)}
.nimbus-indicator{position:absolute;left:0;top:0;height:38px;width:0;border-radius:999px;z-index:-1;pointer-events:none;
  will-change:transform,width,height;opacity:0;
  background:#ffffff;border:1px solid rgba(8,147,145,.28);
  box-shadow:0 2px 8px -2px rgba(15,23,42,.1),0 1px 2px rgba(8,147,145,.1);
  transition:background .25s ease,border-color .25s ease,box-shadow .25s ease,opacity .18s ease}
.nimbus-nav[data-tone="dark"] .nimbus-indicator{
  background:linear-gradient(135deg,rgba(20,184,166,.24) 0%,rgba(8,147,145,.15) 100%);
  border:1px solid rgba(45,212,191,.36);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 4px 12px -4px rgba(13,148,136,.35)}
.nimbus-item{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 15px;border:0;border-radius:999px;background:none;color:var(--n-fg-soft);
  font-family:inherit;font-weight:700;font-size:13.5px;line-height:1;letter-spacing:-.01em;text-decoration:none;cursor:pointer;transition:color .22s ease}
.nimbus-item:hover,.nimbus-item[aria-current="page"]{color:var(--n-fg)}
.nimbus-item:focus-visible{outline:2px solid #0d9488;outline-offset:2px}
.nv-ico{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none}
.nv-ico svg{transition:transform .28s cubic-bezier(.22,1,.36,1),color .22s ease}
.nimbus-item[aria-current="page"] .nv-ico svg{transform:scale(1.05)}
.nv-door{fill:transparent}
.nv-ico[data-playing="true"] svg{animation:nvSubtleTap .32s cubic-bezier(.22,1,.36,1) both}
@keyframes nvSubtleTap{0%{transform:scale(.9)}55%{transform:scale(1.1)}100%{transform:scale(1.05)}}
.nimbus-nav[data-compact="true"] .nimbus-item{padding:0 12px}
.nimbus-nav[data-compact="true"] .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.nimbus-nav[data-island="true"] .nimbus-item{padding:0 11px;gap:0;transition:color .22s ease,padding .34s cubic-bezier(.22,1,.36,1),gap .34s cubic-bezier(.22,1,.36,1)}
.nimbus-nav[data-island="true"] .nimbus-item[data-expanded="true"]{padding:0 15px;gap:7px}
.nimbus-nav[data-island="true"] .nimbus-label{display:inline-block;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transform:translateX(-4px);
  transition:max-width .36s cubic-bezier(.22,1,.36,1),opacity .22s ease,transform .34s cubic-bezier(.22,1,.36,1)}
.nimbus-nav[data-island="true"] .nimbus-item[data-expanded="true"] .nimbus-label{max-width:150px;opacity:1;transform:translateX(0)}
@media (max-width:520px){.nimbus-nav:not([data-compact="false"]):not([data-island="true"]) .nimbus-item{padding:0 12px}.nimbus-nav:not([data-compact="false"]):not([data-island="true"]) .nimbus-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
@media (prefers-reduced-motion:reduce){.nv-ico svg,.nimbus-item,.nimbus-label,.nimbus-indicator{animation:none!important;transition:none!important}}
`

export function LiquidNavbar({
  items = DEFAULT_ITEMS,
  defaultActive = 0,
  active,
  onChange,
  tone = "light",
  compact,
  dynamicIsland = false,
  className,
  style,
}: LiquidNavbarProps) {
  const [inner, setInner] = React.useState(defaultActive)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [tapFx, setTapFx] = React.useState<{ i: number; n: number }>({ i: -1, n: 0 })

  const current = active ?? inner
  const currentRef = React.useRef(current)
  const prevCurrentRef = React.useRef(current)
  currentRef.current = current

  const navRef = React.useRef<HTMLElement>(null)
  const indicatorRef = React.useRef<HTMLSpanElement>(null)
  const itemRefs = React.useRef<(HTMLElement | null)[]>([])

  const pillState = React.useRef({
    x: 0,
    y: 0,
    w: 0,
    h: 0,
    ready: false,
    gliding: false,
    syncUntil: 0,
    raf: 0,
    last: 0,
    reduce: false,
  })

  const applyIndicator = React.useCallback((x: number, y: number, w: number, h: number) => {
    const ind = indicatorRef.current
    if (!ind) return
    ind.style.width = `${w.toFixed(2)}px`
    ind.style.height = `${h.toFixed(2)}px`
    ind.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
    ind.style.opacity = w > 0 ? "1" : "0"
  }, [])

  const readTarget = React.useCallback(() => {
    const el = itemRefs.current[currentRef.current]
    if (!el) return null
    return {
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
    }
  }, [])

  const startLoop = React.useCallback(() => {
    const s = pillState.current
    if (s.raf) return
    s.last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 0.05)
      s.last = now
      const target = readTarget()

      if (target) {
        if (!s.ready || s.reduce || !s.gliding) {
          s.x = target.x
          s.y = target.y
          s.w = target.w
          s.h = target.h
          s.ready = true
          s.gliding = false
        } else {
          const alpha = 1 - Math.exp(-18 * dt)
          s.x += (target.x - s.x) * alpha
          s.y += (target.y - s.y) * alpha
          s.w += (target.w - s.w) * alpha
          s.h += (target.h - s.h) * alpha
          if (
            Math.abs(target.x - s.x) < 0.25 &&
            Math.abs(target.w - s.w) < 0.25 &&
            now >= s.syncUntil
          ) {
            s.x = target.x
            s.y = target.y
            s.w = target.w
            s.h = target.h
            s.gliding = false
          }
        }
        applyIndicator(s.x, s.y, s.w, s.h)
      }

      if (s.gliding || now < s.syncUntil) {
        s.raf = requestAnimationFrame(tick)
      } else {
        s.raf = 0
      }
    }

    s.raf = requestAnimationFrame(tick)
  }, [applyIndicator, readTarget])

  const scheduleSync = React.useCallback(
    (glide: boolean, durationMs = 420) => {
      const s = pillState.current
      if (glide && s.ready && !s.reduce) {
        s.gliding = true
      }
      s.syncUntil = Math.max(s.syncUntil, performance.now() + durationMs)
      startLoop()
    },
    [startLoop]
  )

  React.useEffect(() => {
    const s = pillState.current
    s.reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    return () => {
      cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [])

  React.useLayoutEffect(() => {
    const changedActive = prevCurrentRef.current !== current
    prevCurrentRef.current = current
    if (!pillState.current.ready) {
      const t = readTarget()
      if (t) {
        pillState.current.x = t.x
        pillState.current.y = t.y
        pillState.current.w = t.w
        pillState.current.h = t.h
        pillState.current.ready = true
        applyIndicator(t.x, t.y, t.w, t.h)
      }
    }
    scheduleSync(changedActive, 440)
  }, [current, hovered, items.length, compact, dynamicIsland, applyIndicator, readTarget, scheduleSync])

  React.useEffect(() => {
    const ro = new ResizeObserver(() => {
      scheduleSync(false, 120)
    })
    if (navRef.current) ro.observe(navRef.current)
    itemRefs.current.forEach((el) => {
      if (el) ro.observe(el)
    })
    return () => ro.disconnect()
  }, [items.length, scheduleSync])

  const select = (i: number) => {
    const kind = items[i]?.fx ?? "pop"
    if (kind !== "none") {
      setTapFx((f) => ({ i, n: f.n + 1 }))
    }
    if (i !== current) {
      if (active === undefined) setInner(i)
      onChange?.(i, items[i])
    }
    scheduleSync(true, 450)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const n = (current + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length
    select(n)
    itemRefs.current[n]?.focus()
  }

  return (
    <nav
      ref={navRef as any}
      className={["nimbus-nav", className].filter(Boolean).join(" ")}
      data-tone={tone}
      data-compact={dynamicIsland ? undefined : compact === undefined ? undefined : String(compact)}
      data-island={dynamicIsland ? "true" : undefined}
      aria-label="Main"
      onKeyDown={onKeyDown}
      onPointerLeave={() => {
        setHovered(null)
        scheduleSync(false, 420)
      }}
      style={style}
    >
      <style dangerouslySetInnerHTML={{ __html: NIMBUS_CSS }} />
      <span className="nimbus-glass" aria-hidden="true" />
      <span className="nimbus-indicator" ref={indicatorRef} aria-hidden="true" />
      {items.map((it, i) => {
        const playing = tapFx.i === i
        const expanded = dynamicIsland ? i === current || i === hovered : !compact
        const props = {
          ref: (el: HTMLElement | null) => {
            itemRefs.current[i] = el
          },
          className: "nimbus-item",
          "aria-current": i === current ? ("page" as const) : undefined,
          "data-expanded": expanded ? "true" : "false",
          onPointerEnter: (e: React.PointerEvent) => {
            if (e.pointerType === "mouse") {
              setHovered(i)
              scheduleSync(false, 420)
            }
          },
          onFocus: () => {
            setHovered(i)
            scheduleSync(false, 420)
          },
          onBlur: () => {
            setHovered((h) => (h === i ? null : h))
            scheduleSync(false, 420)
          },
          onClick: () => select(i),
        }
        const content = (
          <>
            {it.icon && (
              <span
                className="nv-ico"
                key={playing ? tapFx.n : 0}
                data-playing={playing ? "true" : undefined}
              >
                {it.icon}
              </span>
            )}
            <span className="nimbus-label">{it.label}</span>
          </>
        )
        return it.href ? (
          <a key={it.label + i} {...(props as any)} href={it.href} aria-label={it.label}>
            {content}
          </a>
        ) : (
          <button key={it.label + i} {...(props as any)} type="button" aria-label={it.label}>
            {content}
          </button>
        )
      })}
    </nav>
  )
}

/** alias for registries that import { Component } */
export { LiquidNavbar as Component }

export default LiquidNavbar
