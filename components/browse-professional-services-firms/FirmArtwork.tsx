import type { FirmArt } from "./data";

function Windows({ x, y, cols, rows, fill, dx = 11, dy = 14.5 }: { x: number; y: number; cols: number; rows: number; fill: string; dx?: number; dy?: number }) {
  return (
    <g fill={fill}>
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect key={i} x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} width="5" height="8" />
      ))}
    </g>
  );
}

const art: Record<FirmArt, React.ReactNode> = {
  tower: (
    <>
      <path fill="#DCEBE8" d="M0 0h132v128H0z" />
      <path fill="#BAD6D1" d="M0 53h23v75H0z" />
      <path fill="#8FBDB5" d="M112 39h20v89h-20z" />
      <path fill="#0B6E69" d="M32 20h70v108H32z" />
      <Windows x={42} y={32} cols={5} rows={7} fill="#DCEBE8" />
      <Windows x={120} y={51} cols={1} rows={5} fill="#DCEBE8" />
    </>
  ),
  slant: (
    <>
      <path fill="#D9E0E6" d="M0 0h132v128H0z" />
      <path fill="#8FA3B1" d="M0 36h27v92H0z" />
      <path fill="#B7C5CF" d="M107 63h25v65h-25z" />
      <path fill="#2A3B47" d="M37 50l60-26v104H37z" />
      <Windows x={3} y={48} cols={2} rows={5} fill="#D9E0E6" />
      <Windows x={49} y={57} cols={4} rows={5} fill="#D9E0E6" />
    </>
  ),
  classical: (
    <>
      <path fill="#E6E1D6" d="M0 0h132v128H0z" />
      <path fill="#D3C6B5" d="M0 66h132v62H0z" />
      <path fill="#14202B" d="M66 26l54 29H12z" />
      <path fill="#A89C86" d="M3 55h126v12H3z" />
      <g fill="#14202B">
        {[13, 34, 54, 74, 95, 115].map((x) => (
          <rect key={x} x={x} y="67" width="9" height="61" />
        ))}
      </g>
    </>
  ),
  arch: (
    <>
      <path fill="#CDE3DB" d="M0 0h132v128H0z" />
      <path fill="#7FB0A3" d="M0 20c26-10 46 8 46 34v74H0z" />
      <path fill="#A9CFC4" d="M105 54h27v74h-27z" />
      <path fill="#0A5A52" d="M54 30h43v98H54z" />
      <Windows x={2} y={51} cols={3} rows={5} fill="#CDE3DB" />
      <Windows x={63} y={43} cols={3} rows={6} fill="#CDE3DB" />
      <Windows x={116} y={66} cols={2} rows={4} fill="#CDE3DB" />
    </>
  ),
};

export default function FirmArtwork({ variant }: { variant: FirmArt }) {
  return (
    <svg viewBox="0 0 132 128" aria-hidden className="h-32 w-[132px] shrink-0 rounded-2xl">
      {art[variant]}
    </svg>
  );
}
