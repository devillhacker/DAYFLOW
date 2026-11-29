let ctx: AudioContext | null = null
const ac = () => (ctx ??= new AudioContext())
export const unlockAudio = () => { try { void ac().resume() } catch { /* ignore */ } }
function tone(f: number, t0: number, dur: number, vol: number, type: OscillatorType = 'sine') {
  const c = ac(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05)
}
/** صدای کوتاه و ملایم اعلان */
export const ding = () => { try { tone(880, 0, 0.18, 0.15); tone(1320, 0.12, 0.28, 0.12) } catch { /* ignore */ } }
/** آلارم بلند و تکرارشونده؛ تابع توقف را برمی‌گرداند */
export function alarmLoop() {
  const play = () => { try { for (let i = 0; i < 3; i++) { tone(988, i * 0.35, 0.2, 0.6, 'square'); tone(740, i * 0.35 + 0.17, 0.15, 0.6, 'square') } } catch { /* ignore */ } }
  play(); const id = setInterval(play, 1500); return () => clearInterval(id)
}
