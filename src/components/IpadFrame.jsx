export default function IpadFrame({ children, wide }) {
  return (
    <div
      className={`ipad-frame relative rounded-[48px] p-[14px] ${
        wide ? 'w-[90vw] max-w-[1200px]' : 'w-[90vw] max-w-[1200px]'
      }`}
      style={{
        background: 'var(--bezel)',
        border: '1px solid var(--bezel-border)',
        boxShadow: '0 0 80px 10px rgba(125, 4, 255, 0.15)',
      }}
    >
      {/* Camera dot */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[5px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-white/20"
      />
      <div
        className="relative overflow-hidden bg-black"
        style={{ borderRadius: 'calc(48px - 14px)' }}
      >
        {children}
      </div>
    </div>
  );
}
