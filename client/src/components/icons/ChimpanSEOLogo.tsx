interface LogoProps {
  className?: string;
  variant?: "full" | "icon-only";
}

const ChimpanSEOLogo = ({ className, variant = "full" }: LogoProps) => {
  // Import the logo image from attached assets
  const logoPath = "/attached_assets/Logo ChimpanSEO final.png";
  
  return (
    <img 
      src={logoPath} 
      alt="ChimpanSEO Logo" 
      className={className}
      style={{
        maxWidth: variant === "icon-only" ? "50px" : "auto",
        height: "auto"
      }}
    />
  );
};

export default ChimpanSEOLogo;