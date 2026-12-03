const HOTELS = [
  {
    id: "h1",
    name: "Karen Gables Boutique Hotel",
    city: "Nairobi",
    stars: 4,
    description: "Tranquil Cape Dutch-style guesthouse set in lush gardens near Nairobi National Park and the Giraffe Centre.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Garden Veranda Room",
        cap: 2,
        price: 165,
        qty: 3,
        amenities: ["Free Wi-Fi", "Breakfast Included", "Garden View", "Airport Shuttle"],
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Executive Family Suite",
        cap: 4,
        price: 280,
        qty: 2,
        amenities: ["Free Wi-Fi", "Pool Access", "Breakfast Included", "Private Lounge"],
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  {
    id: "h2",
    name: "Diani Reef & Coral Resort",
    city: "Diani Beach",
    stars: 5,
    description: "Oceanfront tropical resort along Diani's white-sand coastline with coral reef snorkeling and palm-lined pools.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Oceanfront Deluxe Double",
        cap: 2,
        price: 210,
        qty: 4,
        amenities: ["Ocean View", "Private Balcony", "Free Wi-Fi", "Air Conditioning"],
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Swahili Beach Villa",
        cap: 4,
        price: 390,
        qty: 1,
        amenities: ["Beachfront Access", "Plunge Pool", "Half-Board Dining", "Free Wi-Fi"],
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  {
    id: "h3",
    name: "Mara River Tented Camp",
    city: "Maasai Mara",
    stars: 5,
    description: "Luxury eco-safari camp overlooking the Mara River hippo pools with daily guided game drives.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Savannah Luxury Tent",
        cap: 2,
        price: 340,
        qty: 3,
        amenities: ["All-Inclusive Meals", "River Deck", "Solar Power", "Free Wi-Fi"],
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Two-Bedroom Bush Suite",
        cap: 4,
        price: 560,
        qty: 1,
        amenities: ["Private Safari Vehicle", "All-Inclusive Meals", "Outdoor Shower", "Sunset Deck"],
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  {
    id: "h4",
    name: "Lake Naivasha Acacia Lodge",
    city: "Naivasha",
    stars: 3,
    description: "Lakeside retreat surrounded by yellow-barked acacia trees, ideal for weekend getaways and Hell's Gate excursions.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Acacia Standard Twin",
        cap: 2,
        price: 110,
        qty: 5,
        amenities: ["Free Wi-Fi", "Breakfast Included", "Free Parking", "Lake Access"],
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Lakeside Family Cottage",
        cap: 4,
        price: 185,
        qty: 2,
        amenities: ["Fireplace", "Kitchenette", "Breakfast Included", "Free Parking"],
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
      }
    ]
  }
];
{
    id: "h4", // Change to a unique ID (e.g., h4, h5)
    name: "The Hotel MeeGee",
    location: "Naivasha, Kenya",
    stars: 4, // Rating from 1 to 5
    description: "Lake side retrate surrounded with the great mountains and a nice veiw of the abader ranges.",
    image: "https://www.google.com/search?sca_esv=07fdf34ac10a732f&sxsrf=AKL5yDiYAIYqe5wXhvppYfMq-c1MIzSLJg:1796325120267&udm=2&fbs=ACAhTvwdifjn2dKXmjtOfBxVFl_koHVe5RLSnJlTH2QYaq_YVdLmrLcUHX_SwxOCJnubtIIfkFBtNyvuNluxGIMJwZYVeB_zfW2vYqTtsxNJ6zsxSIbrIbq2h5Oc1XVvYLXA_Y8ka3t-Rlp8mLm46YlHdzsQvhDAHYWrmCYJNROCRtGynDwekw3CwZPCGFDaT5XOFv7I7EXZFhxe8RJxyitQowrTabTJRg&q=the+he+hotel+mee+gee&sa=X&ved=2ahUKEwip3sbF-LeYAxUR9gIHHR_rEJ8QtKgLegQIHRAB&biw=1366&bih=641&dpr=1#sv=CAMSURoyKhBlLWRmd2FrX3N3OWVaZ3VNMg5kZndha19zdzllWmd1TToON0N6NkNFMzRZdFU0Q00gBCoXCgFzEhBlLWRmd2FrX3N3OWVaZ3VNGAEwARgHIMbN7iFKCBACGAEgAigB", // Or paste a full web URL like "https://..."
    rooms: [
      {
        id: "r1",
        type: "Standard Double Room",
        cap: 4, // Max number of guests
        price: 120, // Price per night
        qty: 5, // Number of available rooms
        amenities: ["Free Wi-Fi", "Breakfast Included", "Free Parking", "Air Conditioning"],
        image: "meegee.jpg"
      },
      {
        id: "r2",
        type: "Deluxe Suite",
        cap: 4,
        price: 220,
        qty: 2,
        amenities: ["Ocean View", "Balcony", "King Bed", "buffet"],
        image: "meegee room.jpg"
      }
    ]
  }