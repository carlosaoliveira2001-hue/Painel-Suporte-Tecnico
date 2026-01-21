export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: 'casa' | 'apartamento' | 'terreno';
  images: string[];
  location: {
    lat: number;
    lng: number;
  };
  features: string[];
}
