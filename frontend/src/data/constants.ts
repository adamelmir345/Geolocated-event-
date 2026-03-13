// Données statiques pour GeoEvent

export interface HeroCard {
  id: number;
  title: string;
  loc: string;
  tags: string[];
  price: string;
  img: string;
}

export interface GeoEventProduct {
  title: string;
  link: string;
  thumbnail: string;
}

export interface BlogPost {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  href: string;
  views: number;
  readTime: number;
  rating: number;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export const heroCards: HeroCard[] = [
  {
    id: 1,
    title: "Jazz Festival 2024",
    loc: "Casablanca, MA",
    tags: ["Music", "Live"],
    price: "450 DH",
    img: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Art Expo Marrakech",
    loc: "Marrakech, MA",
    tags: ["Art", "Culture"],
    price: "200 DH",
    img: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Tech Summit",
    loc: "Rabat, MA",
    tags: ["Tech", "Future"],
    price: "1200 DH",
    img: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Food Festival Tanger",
    loc: "Tanger, MA",
    tags: ["Food", "Night"],
    price: "Gratuit",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Marathon de Casablanca",
    loc: "Casablanca, MA",
    tags: ["Sport", "Run"],
    price: "Inscription",
    img: "https://images.unsplash.com/photo-1552674605-4694c0427c2d?w=800&auto=format&fit=crop"
  }
];

export const geoeventProducts: GeoEventProduct[] = [
  { title: "Jazz Festival Paris", link: "#", thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop" },
  { title: "Concert Rock Central Park", link: "#", thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&auto=format&fit=crop" },
  { title: "Festival de Musique Électronique", link: "#", thumbnail: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop" },
  { title: "Exposition d'Art Moderne", link: "#", thumbnail: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&auto=format&fit=crop" },
  { title: "Food Festival Tokyo", link: "#", thumbnail: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop" },
  { title: "Marathon de Londres", link: "#", thumbnail: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&auto=format&fit=crop" },
  { title: "Festival de Cinéma", link: "#", thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop" },
  { title: "Concert Classique Vienne", link: "#", thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format&fit=crop" },
  { title: "Festival de Street Art", link: "#", thumbnail: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&auto=format&fit=crop" },
  { title: "Tech Summit Berlin", link: "#", thumbnail: "https://images.unsplash.com/photo-1540575467063-178a55c36e42?w=800&auto=format&fit=crop" },
  { title: "Festival de Danse", link: "#", thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&auto=format&fit=crop" },
  { title: "Concert Pop Festival", link: "#", thumbnail: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&auto=format&fit=crop" },
  { title: "Festival de Jazz", link: "#", thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop" },
  { title: "Exposition Photo", link: "#", thumbnail: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&auto=format&fit=crop" },
  { title: "Festival de Théâtre", link: "#", thumbnail: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&auto=format&fit=crop" }
];

export const geoeventPosts: BlogPost[] = [
  { id: 1, title: "Festival de Jazz à Paris", category: "Musique", imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1600&auto=format&fit=crop", href: "#", views: 3240, readTime: 5, rating: 5 },
  { id: 2, title: "Marathon de Londres 2024", category: "Sport", imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1600&auto=format&fit=crop", href: "#", views: 1890, readTime: 3, rating: 4 },
  { id: 3, title: "Exposition d'Art Moderne", category: "Culture", imageUrl: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=1600&auto=format&fit=crop", href: "#", views: 2156, readTime: 7, rating: 5 }
];

export const testimonials: Testimonial[] = [
  { name: "Sarah M.", role: "Exploratrice", text: "GeoEvent a changé mes week-ends. Je trouve toujours quelque chose d'unique à faire !", avatar: "https://i.pravatar.cc/150?img=5" },
  { name: "Adam B.", role: "Organisateur", text: "La visibilité que j'ai gagnée pour mes ateliers tech est incroyable.", avatar: "https://i.pravatar.cc/150?img=11" },
  { name: "Rania A.", role: "Musicienne", text: "Une plateforme intuitive et magnifique. J'adore le design !", avatar: "https://i.pravatar.cc/150?img=9" }
];
