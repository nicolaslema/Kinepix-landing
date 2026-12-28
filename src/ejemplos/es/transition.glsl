// Igual para la simulación y para el dibujo
float transition(float seed, float progress) {
  float start = seed * 0.45;
  return smoothstep(start, start + 0.55, progress);
}
