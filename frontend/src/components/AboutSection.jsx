import React from 'react';
import { companyInfo, stats } from '../data/mock';
import { Zap, Cpu, Radio, Globe, Target, Award } from 'lucide-react';

const iconMap = {
  Zap,
  Cpu,
  Radio,
  Globe
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Description */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Transforming Industries Through Innovation
          </h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            {companyInfo.description}
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-20 max-w-5xl mx-auto">
          <div className="glass-effect rounded-2xl p-8 hover:border-cyan-500/30 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center mr-4">
                <Target className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
              {companyInfo.vision}
            </p>
          </div>

          <div className="glass-effect rounded-2xl p-8 hover:border-cyan-500/30 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-teal-600/20 rounded-lg flex items-center justify-center mr-4">
                <Award className="text-teal-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
              {companyInfo.mission}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <div
                key={index}
                className="glass-effect rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-teal-600/20 rounded-full flex items-center justify-center">
                    <Icon className="text-cyan-400" size={32} />
                  </div>
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;