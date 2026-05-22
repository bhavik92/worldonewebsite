import React, { useState } from 'react';
import { brochures } from '../data/mock';
import { Download, FileText, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BrochuresSection = () => {
  const { toast } = useToast();
  const [downloading, setDownloading] = useState(null);

  const handleDownload = async (brochure) => {
    setDownloading(brochure.id);

    try {
      await axios.post(`${API}/brochure/download`, {
        brochure_id: brochure.id,
        brochure_title: brochure.title,
      });
      toast({
        title: 'Download Started',
        description: `Downloading ${brochure.title}...`,
      });
    } catch (error) {
      const detail = error?.response?.data?.detail;
      toast({
        title: 'Download Tracking Failed',
        description: typeof detail === 'string' ? detail : 'Your download is starting anyway.',
        variant: 'destructive',
      });
    } finally {
      setDownloading(null);
    }
  };

  return (
    <section id="brochures" className="py-24 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Download <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">Brochures</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Get detailed information about our solutions and services
          </p>
        </div>

        {/* Brochures Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {brochures.map((brochure) => (
            <div
              key={brochure.id}
              className="glass-effect rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-cyan-600/20 rounded-lg flex items-center justify-center">
                    <FileText className="text-cyan-400" size={28} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {brochure.title}
                  </h3>
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-cyan-600/20 text-cyan-400 rounded-full">
                    {brochure.category}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {brochure.description}
              </p>

              <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                <span>{brochure.pages} pages</span>
                <span>{brochure.fileSize}</span>
              </div>

              <Button
                onClick={() => handleDownload(brochure)}
                disabled={downloading === brochure.id}
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white transition-all duration-300 group"
              >
                <Download size={16} className="mr-2" />
                {downloading === brochure.id ? 'Downloading...' : 'Download PDF'}
                <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrochuresSection;