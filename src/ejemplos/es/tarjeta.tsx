import { PixelGrid } from "@kinepix/react";

export function Tarjeta() {
  return (
    <div style={{ width: 420, height: 260 }}>
      <PixelGrid preset="card-ripple">
        <h3>Tu contenido</h3>
      </PixelGrid>
    </div>
  );
}
