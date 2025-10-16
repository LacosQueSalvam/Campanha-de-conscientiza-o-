import React from 'react';
import { Campaign } from '../types';

interface HelpModalProps {
  campaigns: Campaign[];
  onClose: () => void;
}

const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.5l.053-.053A2 2 0 018.828 4h6.344a2 2 0 011.414.586l.053.053M4 11V6a2 2 0 012-2h12a2 2 0 012 2v5" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);


const HelpModal: React.FC<HelpModalProps> = ({ campaigns, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div
        className="relative bg-gray-800 text-white rounded-lg shadow-2xl max-w-3xl w-full m-4 overflow-hidden animate-slide-up border border-white/10"
        onClick={(e) => e.stopPropagation()}
        style={{boxShadow: `0 0 25px rgba(255,255,255,0.1)`}}
      >
        <div className="p-8 lg:p-10">
            <div className="flex justify-between items-start">
                <h2
                id="help-modal-title"
                className="text-3xl sm:text-4xl font-bold uppercase text-gray-100"
                >
                Central de Ajuda
                </h2>
                <button
                    onClick={onClose}
                    className="p-2 -mt-2 -mr-2 rounded-full text-gray-400 bg-gray-900/50 hover:bg-gray-700/70 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
                    aria-label="Fechar"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <p className="mt-4 text-gray-400">
                Se você ou alguém que você conhece precisa de apoio, não hesite em procurar ajuda. Aqui estão alguns recursos importantes:
            </p>
        </div>

        <div className="p-8 lg:p-10 bg-black/20 max-h-[60vh] overflow-y-auto">
            <div className="space-y-8">
                {campaigns.map(campaign => (
                    <section key={campaign.id} aria-labelledby={`help-section-${campaign.id}`}>
                        <h3 id={`help-section-${campaign.id}`} className="text-2xl font-bold mb-4" style={{color: campaign.colors.neon, textShadow: `0 0 8px ${campaign.colors.neonGlow}`}}>
                            {campaign.title}
                        </h3>
                        <div className="space-y-4">
                            {campaign.details.help.items.map(item => (
                                <div key={item.name} className="p-4 bg-gray-700/50 rounded-lg border border-white/10">
                                    <h4 className="font-bold text-lg text-white">{item.name}</h4>
                                    <p className="text-gray-300 mt-1 text-sm">{item.description}</p>
                                    <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
                                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline inline-flex items-center gap-2" style={{color: campaign.colors.neonGlow}}>
                                            <GlobeIcon /> Visitar Site
                                        </a>
                                        {item.phone && (
                                            <a href={`tel:${item.phone}`} className="font-semibold hover:underline inline-flex items-center gap-2" style={{color: campaign.colors.neonGlow}}>
                                                <PhoneIcon /> Ligar: {item.phone}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>

      </div>
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-out forwards;
          }
          @keyframes slide-up {
            from { transform: translateY(20px) scale(0.98); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
          }
          .animate-slide-up {
            animation: slide-up 0.4s ease-out forwards;
            animation-delay: 0.05s;
          }
        `}
      </style>
    </div>
  );
};

export default HelpModal;