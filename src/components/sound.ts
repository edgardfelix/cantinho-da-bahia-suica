/**
 * Efeito sonoro opcional e discreto, desligado por padrão.
 * Só toca depois de a pessoa ligar o botão de som, nunca em autoplay.
 */
let ctx: AudioContext | null = null;

export function playPop(enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    ctx = ctx ?? new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.16);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {
    /* som é opcional, nunca quebra a experiência */
  }
}
