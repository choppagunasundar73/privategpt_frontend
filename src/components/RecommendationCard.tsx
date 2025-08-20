import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface RecommendationCardProps {
  title: string;
  description: string;
  image: string;
  rating: number;
  price?: string;
  location?: string;
  date?: string;
  primaryAction?: string;
  secondaryAction?: string;
}

export function RecommendationCard({
  title,
  description,
  image,
  rating,
  price,
  location,
  date,
  primaryAction = "Book now",
  secondaryAction = "Explore"
}: RecommendationCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="recommendation-card">
      <CardContent className="p-0">
        <div className="flex gap-4">
          <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 py-2">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-sm text-foreground">{title}</h3>
              {price && <span className="text-sm font-bold text-foreground">{price}</span>}
            </div>
            
            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
              {description}
            </p>
            
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                {renderStars(rating)}
              </div>
              {location && <span className="text-xs text-muted-foreground">• {location}</span>}
              {date && <span className="text-xs text-muted-foreground">• {date}</span>}
            </div>
            
            <div className="flex gap-2">
              <Button className="luxury-button text-xs px-4 py-1.5 h-auto">
                {primaryAction}
              </Button>
              <Button
                variant="outline"
                className="text-xs px-4 py-1.5 h-auto border-border hover:bg-accent"
              >
                {secondaryAction}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
