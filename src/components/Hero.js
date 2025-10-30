import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="text-primary-600">AI-powered</span><br />
                <span className="text-gray-900">web and mobile</span><br />
                <span className="text-primary-600">in 12 weeks</span>
              </h1>
              
              <div className="flex items-center space-x-2 text-gray-600">
                <span>Powered by</span>
                <div className="flex items-center space-x-1">
                  <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                  <div className="w-6 h-6 bg-red-400 rounded-full -ml-2"></div>
                  <div className="w-6 h-6 bg-pink-400 rounded-full -ml-2"></div>
                  <span className="font-semibold ml-2">n8n</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">
                Start Discovery
              </button>
              <button className="btn-secondary flex items-center space-x-2">
                <span>Portfolio Showcase</span>
              </button>
            </div>

            {/* Contact Options */}
            <div className="flex items-center space-x-6 pt-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">T</span>
                </div>
                <span className="text-sm text-gray-600">Telegram</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">W</span>
                </div>
                <span className="text-sm text-gray-600">WhatsApp</span>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="pt-8">
              <p className="text-sm text-gray-500 mb-4">We use only modern technologies</p>
              <div className="flex flex-wrap gap-3">
                <span className="tech-badge react">#react</span>
                <span className="tech-badge javascript">#javascript</span>
                <span className="tech-badge html">#html</span>
                <span className="tech-badge css">#css</span>
                <span className="tech-badge nodejs">#nodejs</span>
                <span className="tech-badge yii2">#yii2</span>
                <span className="tech-badge laravel">#laravel</span>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Element */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96">
                <img 
                  src="/images/3d-abstract.png" 
                  alt="3D Abstract Design" 
                  className="w-full h-full object-contain floating-element"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;