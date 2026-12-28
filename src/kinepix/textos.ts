/** Textos que las demos dibujan adentro del canvas. */
export interface TextosDibujo {
  cuadros: string;
  pasos: string;
  acumulador: string;
  ultimoCuadro(pasos: number, alpha: number): string;
  progreso: string;
  avance: string;
  semillas: string;
  seLee: string;
  seEscribe: string;
  unPaso: string;
  intercambio: string;
}
