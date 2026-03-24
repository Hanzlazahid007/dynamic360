import { ArrowRight, Sparkles, Users, Zap, Shield, TrendingUp, Calendar } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <section className="relative bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Events Near You
          </h1>
          <p className="text-lg sm:text-xl text-emerald-50 max-w-2xl mx-auto mb-8">
            Connect with your community through amazing local experiences. From music festivals to tech summits, find the perfect event for you.
          </p>
          <button className="inline-flex items-center space-x-2 bg-white text-emerald-600 font-bold px-8 py-4 rounded-lg hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105 active:scale-95">
            <span>Explore Events</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Why Choose EventDiscover?</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              We make discovering and attending local events effortless
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="bg-emerald-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Curated Events</h3>
              <p className="text-slate-600">Handpicked local events that match your interests and schedule</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="bg-emerald-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Community First</h3>
              <p className="text-slate-600">Connect with like-minded people and build meaningful relationships</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="bg-emerald-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Easy Registration</h3>
              <p className="text-slate-600">Sign up for events in seconds and get instant confirmations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Your Gateway to Local Experiences
              </h2>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                EventDiscover brings together the best events happening in your area. Whether you're looking for cultural experiences, professional networking, or weekend entertainment, we've got you covered.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our platform makes it easy to discover what's happening around you, connect with your community, and create lasting memories.
              </p>
              <button className="inline-flex items-center space-x-2 bg-emerald-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 active:scale-95">
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <Sparkles className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-semibold">Thousands of Events Waiting</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">By The Numbers</h2>
            <p className="text-xl text-slate-600">Join thousands of event enthusiasts</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">50K+</div>
              <p className="text-slate-600 text-lg">Active Users</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">2,500+</div>
              <p className="text-slate-600 text-lg">Events Listed</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">150+</div>
              <p className="text-slate-600 text-lg">Cities Covered</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl text-center">
              <div className="text-5xl font-bold text-emerald-600 mb-2">100K+</div>
              <p className="text-slate-600 text-lg">Registrations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-emerald-50">Three simple steps to find your perfect event</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Browse</h3>
              <p className="text-emerald-50">Explore events happening near you with detailed information</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Register</h3>
              <p className="text-emerald-50">Quick and easy registration with instant confirmation</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Enjoy</h3>
              <p className="text-emerald-50">Attend your event and meet amazing people</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">What People Say</h2>
            <p className="text-xl text-slate-600">Join thousands of satisfied event attendees</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Event Enthusiast",
                text: "EventDiscover has completely changed how I find and attend events. The interface is intuitive and the event selection is amazing!"
              },
              {
                name: "Michael Chen",
                role: "Tech Professional",
                text: "I've met so many interesting people through the events I found on this platform. Highly recommend to anyone looking to expand their network."
              },
              {
                name: "Emily Rodriguez",
                role: "Community Organizer",
                text: "As someone who organizes events, EventDiscover is the perfect platform to reach engaged audiences. Great service and support!"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl border border-emerald-200">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-emerald-600">★</span>
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-slate-800">{testimonial.name}</p>
                  <p className="text-slate-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Discover?</h2>
          <p className="text-xl text-emerald-50 mb-8">
            Join our community and start exploring amazing local events today
          </p>
          <button className="inline-flex items-center space-x-2 bg-white text-emerald-600 font-bold px-8 py-4 rounded-lg hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105 active:scale-95">
            <span>Get Started Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
