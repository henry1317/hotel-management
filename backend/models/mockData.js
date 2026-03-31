const roomImages = {
  duplexSingle:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  duplexDouble:
    "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1200&q=80",
  superior:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  penthouse3:
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
  penthouse4:
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
};

const meetingImages = {
  acacia:
    "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
  crescent:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
};

export const state = {
  admins: [
    {
      id: 1,
      name: "Front Office Manager",
      email: "admin@lakenaivasharesort.com",
      password: "Admin@123",
      role: "front-office",
    }
  ],
  rooms: [
    {
      id: 1,
      room_number: "D101",
      type: "Duplex Single",
      price_per_night: 14500,
      status: "Vacant",
      capacity: 1,
      description:
        "A quiet split-level single suite with lake-facing balcony and breakfast service.",
      images: [roomImages.duplexSingle],
    },
    {
      id: 2,
      room_number: "D202",
      type: "Duplex Double",
      price_per_night: 19800,
      status: "Vacant",
      capacity: 2,
      description:
        "Spacious duplex with lounge nook, rain shower, and direct access to the garden court.",
      images: [roomImages.duplexDouble],
    },
    {
      id: 3,
      room_number: "S115",
      type: "Superior",
      price_per_night: 23000,
      status: "Cleaning",
      capacity: 2,
      description:
        "Premium superior room with broad lake views, writing desk, and evening turndown service.",
      images: [roomImages.superior],
    },
    {
      id: 4,
      room_number: "P301",
      type: "Penthouse (3-bedroom)",
      price_per_night: 65000,
      status: "Occupied",
      capacity: 6,
      description:
        "Three-bedroom penthouse with full kitchen, dining room, and private entertainment terrace.",
      images: [roomImages.penthouse3],
    },
    {
      id: 5,
      room_number: "P401",
      type: "Penthouse (4-bedroom)",
      price_per_night: 84000,
      status: "Vacant",
      capacity: 8,
      description:
        "Signature four-bedroom penthouse designed for family retreats and executive groups.",
      images: [roomImages.penthouse4],
    }
  ],
  guests: [
    {
      id: 1,
      name: "Grace Njeri",
      email: "grace@example.com",
      phone: "+254700000001",
      id_number: "24682468",
    }
  ],
  bookings: [
    {
      id: 1,
      guest_id: 1,
      room_id: 2,
      booking_type: "stay",
      check_in_date: "2026-04-03",
      check_out_date: "2026-04-06",
      status: "Confirmed",
      total_amount: 59400,
      payment_status: "Paid",
      special_requests: "Late arrival",
    },
    {
      id: 2,
      guest_id: 1,
      room_id: 4,
      booking_type: "stay+conference",
      conference_hall_ids: [6],
      check_in_date: "2026-03-29",
      check_out_date: "2026-04-02",
      status: "Checked In",
      total_amount: 260000,
      payment_status: "Paid",
      special_requests: "Conference setup on arrival",
    }
  ],
  payments: [],
  invoices: [],
  services: [
    {
      id: 1,
      name: "Tilapia and ugali platter",
      description: "Fresh lake tilapia served with seasonal vegetables and house ugali.",
      price: 1800,
      category: "Dining",
    },
    {
      id: 2,
      name: "Sunrise breakfast buffet",
      description: "Continental and Kenyan breakfast station with fruit, pastries, and eggs.",
      price: 2200,
      category: "Dining",
    },
    {
      id: 3,
      name: "Boat riding",
      description: "Guided lake excursion for couples or private groups.",
      price: 3500,
      category: "Experiences",
    },
    {
      id: 4,
      name: "Swimming pool",
      description: "Outdoor temperature-controlled pool with poolside lounge service.",
      price: 0,
      category: "Wellness",
    },
    {
      id: 5,
      name: "Gym",
      description: "Compact fitness suite with cardio and free-weight stations.",
      price: 0,
      category: "Wellness",
    },
    {
      id: 6,
      name: "Conference room - Acacia",
      description: "Seats 40 guests theater-style, includes projector and tea station.",
      price: 18000,
      category: "Meetings",
      capacity: 40,
      setup: "Boardroom, classroom, and theatre",
      image: meetingImages.acacia,
    },
    {
      id: 7,
      name: "Conference room - Crescent",
      description: "Seats 120 guests banquet-style with flexible staging options.",
      price: 42000,
      category: "Meetings",
      capacity: 120,
      setup: "Banquet, conference, and presentation",
      image: meetingImages.crescent,
    }
  ],
};
