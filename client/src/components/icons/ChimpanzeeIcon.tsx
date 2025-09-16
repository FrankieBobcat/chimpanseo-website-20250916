interface ChimpanzeeIconProps {
  className?: string;
  variant?: "white" | "green";
}

export const ChimpanzeeIcon = ({ className, variant = "white" }: ChimpanzeeIconProps) => {
  // Define colors based on variant
  const circleColor = variant === "white" ? "#111827" : "#006241";
  const detailsColor = "white";

  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" fill={circleColor} />
      {/* Ears */}
      <circle cx="8" cy="15" r="5" fill={circleColor} />
      <circle cx="32" cy="15" r="5" fill={circleColor} />
      <circle cx="8" cy="15" r="3" fill="#222" />
      <circle cx="32" cy="15" r="3" fill="#222" />
      
      {/* Face elements */}
      <circle cx="14" cy="17" r="3" fill={detailsColor} />
      <circle cx="26" cy="17" r="3" fill={detailsColor} />
      
      {/* Mouth/Smile */}
      <path d="M14,25 Q20,30 26,25" stroke={detailsColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      
      {/* Headphones */}
      <path d="M5,15 C5,9 10,5 20,5 C30,5 35,9 35,15" stroke={detailsColor} strokeWidth="2.5" fill="none" />
      <rect x="3" y="12" width="4" height="8" rx="2" fill={detailsColor} />
      <rect x="33" y="12" width="4" height="8" rx="2" fill={detailsColor} />
    </svg>
  );
};

export default ChimpanzeeIcon;