// Interruptor único: ¿respetar el ajuste "Reducir movimiento" del sistema operativo?
//
// Hoy está en `false` por decisión del dueño (3 dic 2026): todos ven las animaciones completas.
// Para volver a respetarlo (recomendado por accesibilidad: hay personas a las que el movimiento marea):
//   1. Cambie RESPETAR_MOVIMIENTO_REDUCIDO a `true`.
//   2. En los CSS, busque `and (max-width: 0px)` (marca de los bloques de movimiento reducido
//      desactivados) y quítelo; y cambie `@media all /* sin-preferencia */` por
//      `@media (prefers-reduced-motion: no-preference)`.
export const RESPETAR_MOVIMIENTO_REDUCIDO = false;

export const movimientoReducido = (): boolean =>
	RESPETAR_MOVIMIENTO_REDUCIDO && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
