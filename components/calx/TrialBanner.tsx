"use client";

interface TrialBannerProps {
    daysRemaining?: number;
    isExpired?: boolean;
    isActivated?: boolean;
    onClick?: () => void;
}

export default function TrialBanner({
    daysRemaining = 7,
    isExpired = false,
    isActivated = false,
    onClick,
}: TrialBannerProps) {
    if (isActivated) return null;

    return (
        <button
            onClick={onClick}
            className={`
        w-full py-2 text-center transition-colors
        ${isExpired
                    ? "text-red-500 hover:text-red-400"
                    : "text-accent hover:text-accent/80"
                }
      `}
        >
            <span className="text-[10px] font-black tracking-wide">
                {isExpired ? "EXPIRED" : `${daysRemaining}d trial remaining`}
            </span>
        </button>
    );
}
