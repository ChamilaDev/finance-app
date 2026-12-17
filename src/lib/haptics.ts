/** A light vibration on Android. Does nothing where vibration isn't supported (iOS, desktop). */
export const tap = (): void => {
  navigator.vibrate?.(8)
}
