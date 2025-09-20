export interface Workshop {
  id: number;
  title: string;
  category: string;
  instructor: string;
  date: string;
  time: string;
  duration: string;
  capacity: number;
  bookedSeats: number;
  price: number;
  location: string;
  description: string;
  image: string;
  tags: string[];
}

export const workshops: Workshop[] = [
  {
    id: 1,
    title: "Atelier de cuisine française",
    category: "Cuisine",
    instructor: "Chef Marie Dubois",
    date: "25 Octobre 2025",
    time: "14:00",
    duration: "3h",
    capacity: 12,
    bookedSeats: 8,
    price: 75,
    location: "Paris, 8ème arrondissement",
    description: "Découvrez les secrets de la cuisine française traditionnelle avec notre chef étoilé. Vous apprendrez à préparer un menu complet comprenant entrée, plat et dessert.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Gastronomie", "Cuisine française", "Pâtisserie"]
  },
  {
    id: 2,
    title: "Initiation à la poterie",
    category: "Artisanat",
    instructor: "Lucas Martin",
    date: "15 Octobre 2025",
    time: "10:00",
    duration: "2h30",
    capacity: 8,
    bookedSeats: 3,
    price: 60,
    location: "Lyon, Atelier Terre & Feu",
    description: "Venez vous initier aux techniques de base de la poterie et repartez avec votre première création. Matériaux et outils fournis.",
    image: "https://images.unsplash.com/photo-1565122644474-edd8ee5b6251?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Artisanat", "Créativité", "Détente"]
  },
  {
    id: 3,
    title: "Yoga et méditation",
    category: "Bien-être",
    instructor: "Sophie Bernard",
    date: "18 Octobre 2025",
    time: "09:00",
    duration: "1h30",
    capacity: 15,
    bookedSeats: 12,
    price: 25,
    location: "Nantes, Studio Zen",
    description: "Un moment pour vous reconnecter à votre corps et votre esprit. Séance adaptée à tous les niveaux, suivie d'une méditation guidée.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Bien-être", "Relaxation", "Santé"]
  },
  {
    id: 4,
    title: "Photographie urbaine",
    category: "Art",
    instructor: "Thomas Leroy",
    date: "30 Octobre 2025",
    time: "16:00",
    duration: "4h",
    capacity: 10,
    bookedSeats: 5,
    price: 50,
    location: "Marseille, Vieux Port",
    description: "Explorez la ville à travers votre objectif. Techniques, composition et editing seront au programme de cet atelier en extérieur.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Photographie", "Ville", "Créativité"]
  },
  {
    id: 5,
    title: "Dégustation de vins",
    category: "Gastronomie",
    instructor: "Pierre Lavigne",
    date: "22 Octobre 2025",
    time: "19:00",
    duration: "2h",
    capacity: 15,
    bookedSeats: 14,
    price: 45,
    location: "Bordeaux, Cave du Sommelier",
    description: "Une soirée pour découvrir et apprendre à déguster les grands vins de Bordeaux. 6 vins seront présentés et accompagnés de plateaux de fromages et charcuteries.",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Œnologie", "Dégustation", "Terroir"]
  },
  {
    id: 6,
    title: "Cosmétiques naturels",
    category: "Bien-être",
    instructor: "Céline Dupont",
    date: "27 Octobre 2025",
    time: "14:30",
    duration: "3h",
    capacity: 8,
    bookedSeats: 4,
    price: 65,
    location: "Toulouse, L'Atelier Vert",
    description: "Apprenez à fabriquer vos propres cosmétiques naturels avec des ingrédients biologiques. Vous repartirez avec vos créations et toutes les recettes.",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Bio", "Cosmétique", "Écologie"]
  }
];

export const popularCategories = [
  { name: "Cuisine", count: 8, icon: "🍳", color: "bg-orange-100 text-orange-600" },
  { name: "Bien-être", count: 12, icon: "🧘", color: "bg-green-100 text-green-600" },
  { name: "Art", count: 15, icon: "🎨", color: "bg-blue-100 text-blue-600" },
  { name: "Artisanat", count: 7, icon: "🔨", color: "bg-yellow-100 text-yellow-600" },
  { name: "Technologie", count: 6, icon: "💻", color: "bg-purple-100 text-purple-600" },
  { name: "Sport", count: 9, icon: "⚽", color: "bg-red-100 text-red-600" },
];

export const upcomingWorkshops = workshops.filter((_, index) => index < 3);

export const statistics = [
  { name: "Ateliers disponibles", value: 42, icon: "📅", color: "bg-blue-100 text-blue-600" },
  { name: "Réservations ce mois", value: 189, icon: "📝", color: "bg-green-100 text-green-600" },
  { name: "Instructeurs", value: 27, icon: "👨‍🏫", color: "bg-purple-100 text-purple-600" },
  { name: "Satisfaction client", value: "96%", icon: "⭐", color: "bg-yellow-100 text-yellow-600" },
];

export const userBookings = [
  {
    id: 101,
    workshopTitle: "Yoga et méditation",
    date: "18 Octobre 2025",
    time: "09:00",
    status: "Confirmé",
    paymentStatus: "Payé",
    ticketSent: true,
  },
  {
    id: 102,
    workshopTitle: "Dégustation de vins",
    date: "22 Octobre 2025",
    time: "19:00",
    status: "En attente",
    paymentStatus: "En attente",
    ticketSent: false,
  }
];

export const monthlyBookings = [
  { month: "Jan", count: 45 },
  { month: "Fév", count: 52 },
  { month: "Mar", count: 61 },
  { month: "Avr", count: 58 },
  { month: "Mai", count: 78 },
  { month: "Jun", count: 84 },
  { month: "Jul", count: 91 },
  { month: "Aoû", count: 99 },
  { month: "Sep", count: 125 },
  { month: "Oct", count: 146 },
  { month: "Nov", count: 0 },
  { month: "Déc", count: 0 },
];

export const categoryDistribution = [
  { category: "Cuisine", percentage: 28 },
  { category: "Bien-être", percentage: 22 },
  { category: "Art", percentage: 20 },
  { category: "Artisanat", percentage: 15 },
  { category: "Sport", percentage: 10 },
  { category: "Technologie", percentage: 5 },
];
