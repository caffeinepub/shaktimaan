interface ShieldLogoProps {
  size?: number;
  className?: string;
}

export default function ShieldLogo({
  size = 40,
  className = "",
}: ShieldLogoProps) {
  return (
    <img
      src="/assets/generated/shaktimaan-shield-transparent.dim_200x200.png"
      alt="Shaktimaan Shield"
      width={size}
      height={size}
      className={`object-contain ${className}`}
    />
  );
}
