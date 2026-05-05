import { Link } from "react-router-dom";
import { Heart, MapPin, Eye } from "lucide-react";
import { formatMiles, formatPrice, type Car } from "@/lib/car";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";

interface Props {
  car: Car;
  className?: string;
}

export function CarCard({ car, className }: Props) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(car.id);

  return (
    <article
      className={cn(
        "group relative bg-card border border-primary/30 transition-all duration-500 hover:border-primary hover:-translate-y-2 hover:shadow-gold",
        className,
      )}
    >
      {/* Corner brackets */}
      <span aria-hidden className="absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      <span aria-hidden className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-primary opacity-50 group-hover:opacity-100 transition-opacity" />

      {/* Image with double frame */}
      <Link to={`/car/${car.id}`} className="block relative overflow-hidden bg-background">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={car.image}
            alt={`${car.year} ${car.name} ${car.model}`}
            loading="lazy"
            width={1024}
            height={768}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
        </div>
        {/* Highlight tag */}
        <span className="absolute top-4 left-4 bg-background/85 backdrop-blur-sm border border-primary px-3 py-1 font-display text-[10px] uppercase tracking-deco text-primary">
          {car.highlight}
        </span>
        {/* Year ribbon */}
        <span className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-3 py-1 font-display text-xs tracking-deco-wide">
          {car.year}
        </span>
      </Link>

      {/* Favorite */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggle(car.id);
        }}
        aria-label={fav ? "Remove from favorites" : "Save to favorites"}
        className={cn(
          "absolute top-4 right-4 h-10 w-10 flex items-center justify-center border-2 border-primary bg-background/85 backdrop-blur-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground",
          fav && "bg-primary text-primary-foreground",
        )}
      >
        <Heart className={cn("h-4 w-4", fav && "fill-current")} />
      </button>

      {/* Body */}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl uppercase tracking-deco text-foreground">
              {car.name}
            </h3>
            <p className="font-sans text-xs uppercase tracking-deco-wide text-muted-foreground mt-1">
              {car.model}
            </p>
          </div>
          <span className="border border-primary/40 px-2 py-0.5 font-display text-[10px] uppercase tracking-deco text-primary">
            {car.color}
          </span>
        </div>

        <div className="flex items-end justify-between border-t border-primary/20 pt-4">
          <div>
            <p className="font-display text-[10px] uppercase tracking-deco text-muted-foreground">Reserve</p>
            <p className="font-display text-2xl text-primary">{formatPrice(car.price)}</p>
          </div>
          <div className="text-right space-y-1 text-xs text-muted-foreground">
            <p className="flex items-center gap-1.5 justify-end">
              <MapPin className="h-3 w-3 text-primary" />
              {car.location}
            </p>
            <p className="flex items-center gap-1.5 justify-end">
              <Eye className="h-3 w-3 text-primary" />
              {formatMiles(car.mileage)}
            </p>
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="block text-center font-display text-xs uppercase tracking-deco-wide text-primary border-t border-primary/30 pt-4 hover:tracking-[0.4em] transition-all duration-300"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}
