export const seedData = {
  users: [
    {
      id: "user-demo-001",
      name: "Eleanor Vance",
      email: "eleanor@maisonmotors.com",
      phone: "+1 (212) 555-0142",
      password: "demo1234",
      role: "seller",
      location: "Manhattan, NY",
      bio: "Collector of pre-war marques. Particular about provenance.",
      avatar: "https://i.pravatar.cc/120?img=12",
      createdAt: "2024-01-15T10:00:00.000Z"
    }
  ],
  cars: [
    {
      id: "car-001",
      name: "Phantom",
      model: "Mark VIII",
      year: 2024,
      price: 184500,
      location: "Manhattan, NY",
      color: "Obsidian",
      highlight: "Low mileage",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=80"
      ],
      seats: 5,
      mileage: 4200,
      fuel: "Hybrid",
      transmission: "Automatic",
      condition: "Excellent",
      description: "An unparalleled expression of grand touring with bespoke walnut detailing and artisan upholstery.",
      seller: {
        name: "Eleanor Vance",
        phone: "+1 (212) 555-0142",
        location: "Manhattan, NY",
        verified: true,
        avatar: "https://i.pravatar.cc/120?img=12"
      },
      views: 1284,
      postedAt: "2024-09-12",
      status: "active",
      popularity: 98,
      ownerId: "user-demo-001"
    },
    {
      id: "car-002",
      name: "Noir",
      model: "GT Coupe",
      year: 2023,
      price: 92800,
      location: "Beverly Hills, CA",
      color: "Black",
      highlight: "Performance",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1400&q=80"
      ],
      seats: 2,
      mileage: 8900,
      fuel: "Petrol",
      transmission: "Automatic",
      condition: "Excellent",
      description: "Twin-turbo V8 performance paired with a silhouette inspired by 1930s coachwork.",
      seller: {
        name: "August Pierce",
        phone: "+1 (212) 555-0142",
        location: "Beverly Hills, CA",
        verified: true,
        avatar: "https://i.pravatar.cc/120?img=13"
      },
      views: 942,
      postedAt: "2024-10-02",
      status: "active",
      popularity: 87,
      ownerId: "user-demo-001"
    },
    {
      id: "car-003",
      name: "Riviera",
      model: "Roadster",
      year: 1939,
      price: 245000,
      location: "Miami, FL",
      color: "Cream",
      highlight: "Concours-restored",
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1400&q=80"
      ],
      seats: 2,
      mileage: 32100,
      fuel: "Petrol",
      transmission: "Manual",
      condition: "Excellent",
      description: "A frame-off restoration of a true Art Deco icon, restored to concours standards.",
      seller: {
        name: "Vivienne Astor",
        phone: "+1 (212) 555-0142",
        location: "Miami, FL",
        verified: true,
        avatar: "https://i.pravatar.cc/120?img=15"
      },
      views: 2103,
      postedAt: "2024-08-22",
      status: "pending",
      popularity: 95,
      ownerId: "user-demo-001"
    },
    {
      id: "car-004",
      name: "Belle",
      model: "Convertible",
      year: 1948,
      price: 219000,
      location: "Cote d'Azur, FR",
      color: "Cream",
      highlight: "Original documentation",
      image: "https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=1400&q=80"
      ],
      seats: 4,
      mileage: 28400,
      fuel: "Petrol",
      transmission: "Manual",
      condition: "Excellent",
      description: "A storied convertible with full original documentation and period-correct details.",
      seller: {
        name: "Henri Dubois",
        phone: "+33 01 45 55 12 34",
        location: "Cote d'Azur, FR",
        verified: true,
        avatar: "https://i.pravatar.cc/120?img=18"
      },
      views: 2412,
      postedAt: "2024-08-05",
      status: "sold",
      popularity: 99,
      ownerId: "user-demo-001"
    }
  ],
  favorites: {
    "user-demo-001": ["car-001", "car-002"]
  }
};
