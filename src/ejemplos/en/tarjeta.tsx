import { PixelGrid } from "@kinepix/react";

export function Card() {
  return (
    <div style={{ width: 420, height: 260 }}>
      <PixelGrid preset="card-ripple">
        <h3>Your content</h3>
      </PixelGrid>
    </div>
  );
}
