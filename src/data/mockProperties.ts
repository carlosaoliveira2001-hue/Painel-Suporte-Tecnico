import { Property } from "../types/property";

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "Casa de Luxo no Jardins",
    description: "Espaçosa casa com acabamento de alto padrão, amplo jardim e piscina.",
    price: 4500000,
    address: "Rua Estados Unidos, 1200",
    city: "São Paulo",
    bedrooms: 4,
    bathrooms: 5,
    area: 450,
    type: "casa",
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"],
    location: { lat: -23.5678, lng: -46.6661 },
    features: ["Piscina", "Churrasqueira", "Ar condicionado", "Garagem"]
  },
  {
    id: "2",
    title: "Apartamento Moderno na Vila Madalena",
    description: "Apartamento recém reformado, vista incrível e próximo ao metrô.",
    price: 1200000,
    address: "Rua Harmonia, 300",
    city: "São Paulo",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    type: "apartamento",
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"],
    location: { lat: -23.5539, lng: -46.6893 },
    features: ["Academia", "Varanda", "Mobiliado"]
  },
  {
    id: "3",
    title: "Cobertura Duplex em Moema",
    description: "Cobertura espetacular com vista 360 graus e jacuzzi privativa.",
    price: 3200000,
    address: "Avenida Jauaperi, 500",
    city: "São Paulo",
    bedrooms: 3,
    bathrooms: 4,
    area: 210,
    type: "apartamento",
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"],
    location: { lat: -23.6015, lng: -46.6622 },
    features: ["Jacuzzi", "Vista panorâmica", "Segurança 24h"]
  },
  {
    id: "4",
    title: "Casa de Condomínio no Morumbi",
    description: "Tranquilidade e segurança em um dos melhores condomínios da região.",
    price: 2800000,
    address: "Rua Dr. Alberto Cardoso de Melo Neto, 150",
    city: "São Paulo",
    bedrooms: 4,
    bathrooms: 3,
    area: 320,
    type: "casa",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
    location: { lat: -23.6120, lng: -46.7212 },
    features: ["Segurança", "Playground", "Quadra de Tênis"]
  },
  {
    id: "5",
    title: "Studio Design no Itaim Bibi",
    description: "Praticidade e estilo no coração do Itaim Bibi.",
    price: 850000,
    address: "Rua Tabapuã, 800",
    city: "São Paulo",
    bedrooms: 1,
    bathrooms: 1,
    area: 35,
    type: "apartamento",
    images: ["https://images.unsplash.com/photo-1536376074432-ca7ae1742a0a?auto=format&fit=crop&w=800&q=80"],
    location: { lat: -23.5843, lng: -46.6775 },
    features: ["Lazer completo", "Serviços Pay-per-use"]
  }
];
