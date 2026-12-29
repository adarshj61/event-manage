/**
 * BrandLogo — Exact vector recreation of the Amar Art & Work logo.
 * Supports full lockup (`variant="full"`) and standalone icon mark (`variant="mark"`).
 */
export default function BrandLogo({
  variant = 'full',
  className = 'h-9 w-auto',
  accentColor = 'var(--soft-pink, #F3CBD3)',
  textColor = 'var(--white, #FFFFFF)',
  label = 'Amar Art & Work',
}) {
  if (variant === 'mark') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 56 44"
        fill="none"
        role="img"
        aria-label={label}
        className={className}
      >
        <polygon points="22,0 32.2,0 10.2,44 0,44" fill={accentColor} />
        <polygon
          points="35.5,5 55,44 45.2,44 35.5,24.6 25.8,44 16,44"
          fill={accentColor}
        />
        <polygon points="35.5,33.5 40.7,44 30.3,44" fill={accentColor} />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 172 46"
      fill="none"
      role="img"
      aria-label={label}
      className={className}
    >
      {/* Stylized geometric "A" mark */}
      <g transform="translate(0, 1)">
        <polygon points="22,0 32.2,0 10.2,44 0,44" fill={accentColor} />
        <polygon
          points="35.5,5 55,44 45.2,44 35.5,24.6 25.8,44 16,44"
          fill={accentColor}
        />
        <polygon points="35.5,33.5 40.7,44 30.3,44" fill={accentColor} />
      </g>

      {/* Stacked wordmark */}
      <text
        x="70"
        y="26"
        fill={textColor}
        fontFamily="var(--font-body), 'Inter', 'Helvetica Neue', Arial, sans-serif"
        fontSize="31"
        fontWeight="700"
        letterSpacing="0.025em"
      >
        AMAR
      </text>
      <text
        x="70.5"
        y="44.5"
        fill={textColor}
        fontFamily="var(--font-body), 'Inter', 'Helvetica Neue', Arial, sans-serif"
        fontSize="12.2"
        fontWeight="500"
        textLength="92"
        lengthAdjust="spacing"
      >
        ART &amp; WORK
      </text>
    </svg>
  );
}
