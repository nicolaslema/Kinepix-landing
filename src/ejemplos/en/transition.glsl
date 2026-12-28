// The same for simulating and for drawing
float transition(float seed, float progress) {
  float start = seed * 0.45;
  return smoothstep(start, start + 0.55, progress);
}
