import React from 'react';
import { sectors } from '../data/mock';
import * as Icons from 'lucide-react';

const SectorDetailSection = ({ sector, index }) => {
  const SectorIcon = Icons[sector.icon];
  const isEven = index % 2 === 0;

  return (
    <div className={`py-24 ${isEven ? 'bg-[#0f172a]' : 'bg-[#1e293b]'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-teal-600/20 rounded-2xl flex items-center justify-center">
              <SectorIcon className="text-cyan-400" size={40} />
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {sector.title}
          </h2>
          <p className="text-xl text-cyan-400 mb-6">{sector.subtitle}</p>
          <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
            {sector.description}
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Key Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sector.features.map((feature, idx) => {
              const FeatureIcon = Icons[feature.icon];
              return (
                <div
                  key={idx}
                  className="glass-effect rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center">
                        <FeatureIcon className="text-cyan-400" size={24} />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Specifications */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Specifications</h3>
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sector.specifications.map((spec, idx) => (
                <div key={idx} className="border-l-2 border-cyan-500 pl-4">
                  <div className="text-sm text-slate-400 mb-1">{spec.label}</div>
                  <div className="text-2xl font-bold text-white">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Explore More Button */}
        <div className="text-center mt-12">
          <a
            href={`/sector/${sector.id}`}
            className="inline-flex items-center px-8 py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-cyan-600/50 hover:shadow-cyan-600/70 group"
          >
            Explore More Details
            <Icons.ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

const SectorsSection = () => {
  return (
    <section id="sectors" className="relative">
      {/* Section Header */}
      <div className="py-20 bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">Five Sectors</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive solutions across critical technology domains
          </p>
        </div>
      </div>

      {/* Sector Details */}
      {sectors.map((sector, index) => (
        <SectorDetailSection key={sector.id} sector={sector} index={index} />
      ))}
    </section>
  );
};

export default SectorsSection;