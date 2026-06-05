import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Monitor Air Quality in Real-Time
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Make informed decisions about your health with AirSense
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow p-8 hover:shadow-lg transition">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-2">Real-Time Data</h3>
              <p className="text-gray-600">
                Access up-to-date air quality information for cities worldwide
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-8 hover:shadow-lg transition">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold mb-2">Advanced Analytics</h3>
              <p className="text-gray-600">
                Visualize trends and patterns with our comprehensive analytics dashboard
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-8 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-xl font-bold mb-2">Compare Cities</h3>
              <p className="text-gray-600">
                Compare air quality metrics across multiple cities at a glance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why AirSense?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="text-3xl">✓</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Health Aware</h3>
                <p className="text-gray-600">
                  Make decisions based on current air quality to protect your health
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">✓</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Comprehensive Data</h3>
                <p className="text-gray-600">
                  Track multiple pollutants and their effects on air quality
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">✓</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Easy to Use</h3>
                <p className="text-gray-600">
                  Intuitive interface for accessing complex air quality data
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="text-3xl">✓</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Always Updated</h3>
                <p className="text-gray-600">
                  Real-time data collection and analysis for the most current information
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Start Monitoring Today</h2>
          <p className="text-xl mb-8">
            Join thousands of users who are already making smarter air quality decisions
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
          >
            Create Your Account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
