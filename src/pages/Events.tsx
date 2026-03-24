import { useState, useEffect, useMemo } from 'react';
import { Search, Calendar, MapPin, Users, ChevronLeft, ChevronRight, Loader2, Navigation as NavigationIcon } from 'lucide-react';

interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  attendees: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

const EVENTS_PER_PAGE = 3;

// Simulated dummy data with coordinates
const eventsData: Event[] = [
  {
    id: 1,
    name: "Summer Music Festival",
    date: "July 15, 2026",
    time: "6:00 PM - 11:00 PM",
    location: "Central Park Amphitheater",
    description: "Experience an unforgettable evening of live music featuring local and international artists across multiple genres.",
    category: "Music",
    attendees: 1200,
    coordinates: { lat: 40.785091, lng: -73.968285 }
  },
  {
    id: 2,
    name: "Food & Wine Tasting Experience",
    date: "July 22, 2026",
    time: "4:00 PM - 8:00 PM",
    location: "Downtown Convention Center",
    description: "Indulge in a curated selection of gourmet dishes and premium wines from the region's finest culinary experts.",
    category: "Food",
    attendees: 350,
    coordinates: { lat: 40.758896, lng: -73.985130 }
  },
  {
    id: 3,
    name: "Tech Innovation Summit",
    date: "August 5, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "Silicon Valley Conference Hall",
    description: "Join industry leaders and innovators for a day of inspiring talks, workshops, and networking opportunities.",
    category: "Technology",
    attendees: 800,
    coordinates: { lat: 37.338208, lng: -121.886329 }
  },
  {
    id: 4,
    name: "Art Gallery Opening Night",
    date: "August 12, 2026",
    time: "7:00 PM - 10:00 PM",
    location: "Modern Art Museum",
    description: "Celebrate the launch of our newest exhibition featuring contemporary artists from around the world.",
    category: "Art",
    attendees: 420,
    coordinates: { lat: 40.761433, lng: -73.977621 }
  },
  {
    id: 5,
    name: "Charity Marathon Run",
    date: "August 20, 2026",
    time: "7:00 AM - 12:00 PM",
    location: "City Waterfront Trail",
    description: "Run for a cause! Join hundreds of participants in this annual marathon supporting local community programs.",
    category: "Sports",
    attendees: 950,
    coordinates: { lat: 40.706086, lng: -74.008824 }
  },
  {
    id: 6,
    name: "Digital Marketing Workshop",
    date: "August 25, 2026",
    time: "10:00 AM - 3:00 PM",
    location: "Business Plaza Conference Room",
    description: "Learn the latest digital marketing strategies from industry experts and improve your online presence.",
    category: "Technology",
    attendees: 275,
    coordinates: { lat: 40.752726, lng: -73.977229 }
  },
  {
    id: 7,
    name: "Jazz Night Live",
    date: "September 1, 2026",
    time: "8:00 PM - 12:00 AM",
    location: "The Blue Note Jazz Club",
    description: "Enjoy an evening of smooth jazz performances with world-class musicians in an intimate setting.",
    category: "Music",
    attendees: 500,
    coordinates: { lat: 40.730872, lng: -74.000676 }
  },
  {
    id: 8,
    name: "Fitness Bootcamp Challenge",
    date: "September 8, 2026",
    time: "6:00 AM - 8:00 AM",
    location: "Central Park Open Field",
    description: "High-energy fitness training with professional trainers. All fitness levels welcome!",
    category: "Sports",
    attendees: 180,
    coordinates: { lat: 40.781219, lng: -73.966514 }
  }
];

export default function Events() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Simulate data fetching
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEvents(eventsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  // Get user location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, []);

  // Haversine formula to calculate distance in km
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d.toFixed(1);
  };

  const categories = useMemo(() => Array.from(new Set(eventsData.map(e => e.category))), []);

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [events, searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE);
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * EVENTS_PER_PAGE,
    currentPage * EVENTS_PER_PAGE
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pb-20">
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">All Events</h1>
          <p className="text-xl text-emerald-50 max-w-2xl mx-auto">
            Browse all upcoming events and find something that excites you
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search events or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === null
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-600'
              }`}
            >
              All Events
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin mb-4" />
            <p className="text-slate-600 font-medium">Loading amazing events...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-200">
            <Search className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-500 text-xl font-medium">No events found matching your criteria.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory(null);}}
              className="mt-4 text-emerald-600 font-semibold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-6">
              {paginatedEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 group"
                >
                  <div className="h-1.5 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                  <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-emerald-100">
                          {event.category}
                        </span>
                        {userLocation && (
                          <span className="flex items-center gap-1 text-slate-500 text-sm bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                            <NavigationIcon className="w-3 h-3 text-emerald-600" />
                            {calculateDistance(userLocation.lat, userLocation.lng, event.coordinates.lat, event.coordinates.lng)} km away
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors">{event.name}</h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-slate-600 mb-4">
                        <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-lg">
                          <Calendar className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          <span className="text-sm font-medium">{event.date} • {event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-lg">
                          <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          <span className="text-sm font-medium">{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-lg">
                          <Users className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          <span className="text-sm font-medium">{event.attendees.toLocaleString()} attendees</span>
                        </div>
                      </div>

                      <p className="text-slate-600 leading-relaxed max-w-3xl">{event.description}</p>
                    </div>

                    <button className="w-full md:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-emerald-200">
                      Register Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-fit mx-auto">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-slate-600" />
                </button>
                <div className="flex items-center gap-2">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 rounded-lg font-bold transition-all ${
                        currentPage === i + 1
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'text-slate-600 hover:bg-emerald-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-slate-600" />
                </button>
              </div>
            )}
            
            <p className="text-center text-slate-500 text-sm mt-4 font-medium">
              Showing {paginatedEvents.length} of {filteredEvents.length} events
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
