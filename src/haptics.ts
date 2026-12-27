export function tapHaptic(event: MouseEvent, duration = 12) {
  const touchInput = 'pointerType' in event
    && (event.pointerType === 'touch' || event.pointerType === 'pen')

  if (touchInput && typeof navigator.vibrate === 'function'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    navigator.vibrate(duration)
  }
}
