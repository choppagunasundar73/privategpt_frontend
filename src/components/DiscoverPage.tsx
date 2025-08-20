import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RecommendationCard } from "./RecommendationCard";
import { Star, Calendar, MapPin, Share, ChevronLeft, ChevronRight } from "lucide-react";
import guySavoyImage from "@/assets/guy-savoy-restaurant.jpg";
import leMeuriceImage from "@/assets/le-meurice-restaurant.jpg";
import velvetEchoesImage from "@/assets/velvet-echoes-event.jpg";
import palmJumeirahImage from "@/assets/palm-jumeirah-villa.jpg";
import { useRef } from "react";

const hotels = [
  {
    title: "Guy Savoy",
    description: "Modern French classics overlooking the Seine.",
    image: guySavoyImage,
    rating: 5,
    location: "Dubai"
  },
  {
    title: "Le Meurice",
    description: "French haute cuisine by Alain Ducasse. Elegant dining with a...",
    image: leMeuriceImage, 
    rating: 4,
    location: "Dubai"
  },
  {
    title: "Burj Al Arab Restaurant",
    description: "Luxury dining with panoramic views of the Arabian Gulf.",
    image: guySavoyImage,
    rating: 5,
    location: "Dubai"
  },
  {
    title: "Atlantis Seafood",
    description: "Fresh seafood in an underwater dining experience.",
    image: leMeuriceImage, 
    rating: 5,
    location: "Dubai"
  }
];

const events = [
  {
    title: "Velvet Echoes",
    description: "An evening of smooth jazz and soulful melodies",
    image: velvetEchoesImage,
    rating: 5,
    date: "28-9-2025",
    location: "Dubai"
  },
  {
    title: "Golden Rhythm",
    description: "Experience the golden era of music",
    image: velvetEchoesImage,
    rating: 5, 
    date: "12-10-2025",
    location: "Dubai"
  },
  {
    title: "Art Horizon",
    description: "Contemporary art exhibition featuring emerging artists",
    image: velvetEchoesImage,
    rating: 5,
    date: "12-10-2025", 
    location: "Dubai"
  },
  {
    title: "Midnight Symp",
    description: "A symphony under the stars",
    image: velvetEchoesImage,
    rating: 5,
    date: "12-10-2025",
    location: "Dubai"
  }
];

const realEstate = [
  {
    title: "Palm Jumeirah Villas",
    description: "Luxury waterfront villas with private beach access",
    image: palmJumeirahImage,
    rating: 5,
    price: "AED 8.5M - 15M",
    location: "Dubai"
  },
  {
    title: "Luxury Apartments", 
    description: "Modern high-rise living with panoramic city views",
    image: palmJumeirahImage,
    rating: 5,
    price: "AED 1.2M - 2.8M",
    location: "Dubai"
  },
  {
    title: "Downtown Penthouses",
    description: "Exclusive penthouses in the heart of the city",
    image: palmJumeirahImage, 
    rating: 5,
    price: "AED 1.2M - 2.8M",
    location: "Dubai"
  },
  {
    title: "Business Bay Lofts",
    description: "Contemporary lofts with stunning architecture",
    image: palmJumeirahImage,
    rating: 5,
    price: "AED 950K - 1.8M", 
    location: "Dubai"
  }
];
export function DiscoverPage() {
  const hotelScrollRef = useRef<HTMLDivElement>(null);
  
  const scrollLeft = () => {
    if (hotelScrollRef.current) {
      hotelScrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };
  
  const scrollRight = () => {
    if (hotelScrollRef.current) {
      hotelScrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Discover</h1>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Star className="h-3 w-3 mr-1" />
              For You
            </Badge>
            <Badge variant="outline">
              <Star className="h-3 w-3 mr-1" />
              Top
            </Badge>
          </div>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Share className="h-4 w-4" />
          Share
        </Button>
      </div>

      {/* Hotels Section */}
      <section className="relative">
        <h2 className="text-lg font-semibold mb-4">Miftah Recommended hotels in Dubai</h2>
        <div className="relative">
          <div 
            ref={hotelScrollRef}
            className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {hotels.map((hotel, index) => (
              <div key={index} className="flex-shrink-0 w-[calc(50%-8px)]">
                <RecommendationCard {...hotel} />
              </div>
            ))}
          </div>
          <button 
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-md z-10"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-md z-10"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Events Section - Keep existing implementation */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Miftah Recommended Events in Dubai</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* ... existing events code ... */}
        </div>
      </section>

      {/* Real Estate Section - Keep existing implementation */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Miftah Recommended Realestate in Dubai</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* ... existing real estate code ... */}
        </div>
      </section>
    </div>
  );
}