import {
    Clock,
    Hotel,
    Plane,
    UtensilsCrossed,
    Camera,
    Car,
    UserRound,
    Mountain,
    Ship,
    Cable,
    Snowflake,
    Trees,
    Waves,
    Sun,
    BedDouble,
    type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
    Clock,
    Hotel,
    Plane,
    UtensilsCrossed,
    Camera,
    Car,
    UserRound,
    Mountain,
    Ship,
    Cable,
    Snowflake,
    Trees,
    Waves,
    Sun,
    BedDouble,
};

export function TourIcon({
    name,
    className,
}: {
    name: string;
    className?: string;
}) {
    const Cmp = ICONS[name] ?? Mountain;
    return <Cmp className={className} />;
}
