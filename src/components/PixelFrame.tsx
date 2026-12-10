export default function PixelFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative inline-block ${className}`}>
      <div className="absolute -inset-1 border-2 border-[#211A36] bg-[#F1CB67]/20" style={{ clipPath: "polygon(0 4px,4px 0,calc(100%-4px) 0,100% 4px,100% calc(100%-4px),calc(100%-4px) 100%,4px 100%,0 calc(100%-4px))" }} />
      <div className="relative">{children}</div>
    </div>
  );
}
