import React from 'react';

const CaseStudies = () => {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Case Studies
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover how we've helped businesses transform their digital presence 
            with innovative solutions and cutting-edge technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Dias Case Study */}
          <div className="case-study-card">
            <div className="relative z-10">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Dias</h3>
                <p className="text-blue-100 mb-4">
                  A comprehensive e-commerce platform built with modern technologies, 
                  featuring advanced analytics and seamless user experience.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">
                    React
                  </span>
                  <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">
                    Node.js
                  </span>
                  <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">
                    MongoDB
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold">$2,500</div>
                    <div className="text-blue-100 text-sm">Project Value</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">12w</div>
                    <div className="text-blue-100 text-sm">Timeline</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-4 right-4 w-32 h-32 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
              <img 
                src="/images/dias-preview.png" 
                alt="Dias Project Preview" 
                className="w-24 h-24 object-contain"
              />
            </div>
          </div>

          {/* Additional Case Study Placeholder */}
          <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-500 text-2xl">+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                More Case Studies Coming Soon
              </h3>
              <p className="text-gray-500">
                We're constantly working on exciting new projects. 
                Check back soon for more success stories.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            View All Case Studies
          </button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;