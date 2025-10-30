import React from 'react';

const Services = () => {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Explore our services
          </h2>
        </div>

        <div className="space-y-24">
          {/* Web Development */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                Web Development
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                We create modern, responsive websites and web applications using the latest technologies. 
                Our team specializes in React, Node.js, and other cutting-edge frameworks to deliver 
                exceptional user experiences.
              </p>
              <div className="flex space-x-4">
                <button className="btn-primary">Learn More</button>
                <button className="text-primary-600 hover:text-primary-700 font-semibold">
                  View Portfolio →
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                <img 
                  src="/images/web-development-illustration.png" 
                  alt="Web Development" 
                  className="w-64 h-64 object-contain"
                />
              </div>
            </div>
          </div>

          {/* Mobile Development */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2 space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                MOBILE DEVELOPMENT
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Native and cross-platform mobile applications that provide seamless user experiences 
                across iOS and Android devices. We use React Native and Flutter to build high-performance 
                mobile solutions.
              </p>
              <div className="flex space-x-4">
                <button className="btn-primary">Learn More</button>
                <button className="text-primary-600 hover:text-primary-700 font-semibold">
                  View Portfolio →
                </button>
              </div>
            </div>
            <div className="lg:order-1 flex justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center">
                <img 
                  src="/images/mobile-development-illustration.png" 
                  alt="Mobile Development" 
                  className="w-64 h-64 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24">
          <div className="bg-white rounded-2xl p-8 lg:p-12 text-center shadow-lg">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Get the same high-quality service for a smaller task
            </h3>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Whether you need a simple landing page or a complex web application, 
              we deliver the same level of excellence for projects of any size.
            </p>
            <button className="btn-primary">
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;