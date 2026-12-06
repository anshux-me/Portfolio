export default function FogOverlay({ visible }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none animate-fog-drift backdrop-blur-[10px]"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(230, 233, 225, 0.94), rgba(209, 214, 201, 0.78) 60%, rgba(24, 29, 26, 0.25))',
      }}
    />
  );
}
