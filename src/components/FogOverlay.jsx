export default function FogOverlay({ visible }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none animate-fog-drift backdrop-blur-[10px]"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(242, 235, 224, 0.72), rgba(242, 235, 224, 0.38) 60%, rgba(242, 235, 224, 0.15))',
      }}
    />
  );
}
