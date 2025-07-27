import React, { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard';
import { MainSite } from './components/MainSite';
import { useLocalStorage } from './hooks/useLocalStorage';

export interface SiteConfig {
  // Informations événement
  event: {
    year: number;
    country: string;
    city: string;
    edition: number;
    status: 'upcoming' | 'ongoing' | 'completed';
    startDate: string;
    endDate: string;
    timezone: string;
    currency: string;
    language: 'fr' | 'en' | 'es' | 'pt';
  };
  
  // Partenaires et sponsors
  partners: {
    sponsors: Array<{
      name: string;
      logo: string;
      website: string;
      level: 'platinum' | 'gold' | 'silver' | 'bronze';
    }>;
    mediaPartners: Array<{
      name: string;
      logo: string;
      website: string;
    }>;
    institutionalPartners: Array<{
      name: string;
      logo: string;
      website: string;
    }>;
  };
  
  // Réseaux sociaux
  social: {
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
    tiktok: string;
    linkedin: string;
  };
  
  // SEO et marketing
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  
  // Couleurs par section
  colors: {
    hero: {
      background: string;
      title: string;
      subtitle: string;
      button: string;
      buttonText: string;
    };
    navigation: {
      background: string;
      text: string;
      activeText: string;
      hover: string;
    };
    apropos: {
      background: string;
      title: string;
      text: string;
      listItems: string;
      accent: string;
    };
    programme: {
      background: string;
      title: string;
      cardVendredi: string;
      cardSamedi: string;
      cardDimanche: string;
      textColor: string;
    };
    billetterie: {
      background: string;
      title: string;
      cardBackground: string;
      priceColor: string;
      buttonStandard: string;
      buttonVIP: string;
      buttonVVP: string;
    };
    galerie: {
      background: string;
      title: string;
      overlay: string;
    };
    inscription: {
      background: string;
      headerBackground: string;
      headerText: string;
      formBackground: string;
      inputBorder: string;
      buttonBackground: string;
      buttonText: string;
    };
    footer: {
      background: string;
      title: string;
      text: string;
    };
  };
  
  // Images par section
  images: {
    hero: {
      background: string;
      overlay: string;
    };
    apropos: {
      mainImage: string;
    };
    programme: {
      background: string;
    };
    billetterie: {
      background: string;
    };
    galerie: {
      images: string[];
    };
    inscription: {
      background: string;
    };
    footer: {
      background: string;
    };
  };
  
  // Contenu modifiable
  content: {
    hero: {
      title: string;
      subtitle: string;
      mention: string;
      dates: string;
      location: string;
      buttonText: string;
    };
    apropos: {
      title: string;
      description: string;
      activities: string[];
    };
    programme: {
      title: string;
      vendredi: Array<{ heure: string; activite: string; }>;
      samedi: Array<{ heure: string; activite: string; }>;
      dimanche: Array<{ heure: string; activite: string; }>;
    };
    billetterie: {
      title: string;
      tickets: Array<{
        type: string;
        prix: string;
        description: string;
        whatsapp: string;
      }>;
      infos: {
        lieu: string;
        codeVestimentaire: string;
      };
    };
    galerie: {
      title: string;
    };
    inscription: {
      title: string;
      statuts: string[];
    };
    footer: {
      title: string;
      description: string;
    };
  };
  
  // Paramètres avancés
  advanced: {
    animations: boolean;
    shadows: boolean;
    borderRadius: number;
    fontSize: {
      small: number;
      medium: number;
      large: number;
      xlarge: number;
    };
    spacing: {
      small: number;
      medium: number;
      large: number;
    };
  };
}

export interface Registration {
  id: string;
  nom: string;
  telephone: string;
  statut: string;
  reseauxSociaux?: string;
  pieceIdentite?: string[];
  photo?: string[];
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface TicketOrder {
  id: string;
  type: 'Standard' | 'VIP' | 'VVP';
  prix: string;
  nom: string;
  telephone: string;
  email?: string;
  quantite: number;
  timestamp: string;
  statut: 'En attente' | 'Confirmé' | 'Annulé';
}

export interface SiteStats {
  registrations: {
    total: number;
    visiteurRDC: number;
    artiste: number;
    exposant: number;
    mannequin: number;
    styliste: number;
    today: number;
    thisWeek: number;
    thisMonth: number;
  };
  tickets: {
    total: number;
    standard: number;
    vip: number;
    vvp: number;
    revenue: number;
    pending: number;
    confirmed: number;
  };
  analytics: {
    pageViews: number;
    uniqueVisitors: number;
    bounceRate: number;
    avgSessionTime: number;
    topPages: Array<{ page: string; views: number; }>;
    topDevices: Array<{ device: string; count: number; }>;
  };
}

export const defaultConfig: SiteConfig = {
  event: {
    year: 2025,
    country: 'Congo Brazzaville',
    city: 'Brazzaville',
    edition: 1,
    status: 'upcoming',
    startDate: '2025-10-24',
    endDate: '2025-10-26',
    timezone: 'Africa/Brazzaville',
    currency: 'FCFA',
    language: 'fr'
  },
  
  partners: {
    sponsors: [
      {
        name: 'Sponsor Principal',
        logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop',
        website: 'https://example.com',
        level: 'platinum'
      }
    ],
    mediaPartners: [
      {
        name: 'Média Partenaire',
        logo: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&h=100&fit=crop',
        website: 'https://example.com'
      }
    ],
    institutionalPartners: [
      {
        name: 'Partenaire Institutionnel',
        logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=100&fit=crop',
        website: 'https://example.com'
      }
    ]
  },
  
  social: {
    facebook: 'https://facebook.com/expoafrica',
    instagram: 'https://instagram.com/expoafrica',
    twitter: 'https://twitter.com/expoafrica',
    youtube: 'https://youtube.com/@expoafrica',
    tiktok: 'https://tiktok.com/@expoafrica',
    linkedin: 'https://linkedin.com/company/expoafrica'
  },
  
  seo: {
    title: 'EXPO AFRICA BRAZZAVILLE 2025 - Exposition Culture Africaine',
    description: 'Rejoignez la plus grande exposition d\'art et de culture africaine. 3 jours d\'événements, expositions, défilés et animations culturelles.',
    keywords: ['expo africa', 'culture africaine', 'art africain', 'brazzaville', 'congo', 'exposition'],
    ogImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=630&fit=crop'
  },
  
  colors: {
    hero: {
      background: 'linear-gradient(135deg, #f97316 0%, #dc2626 100%)',
      title: '#ffffff',
      subtitle: '#f3f4f6',
      button: '#fbbf24',
      buttonText: '#1f2937'
    },
    navigation: {
      background: '#ffffff',
      text: '#374151',
      activeText: '#f97316',
      hover: '#f97316'
    },
    apropos: {
      background: '#fef3c7',
      title: '#1f2937',
      text: '#374151',
      listItems: '#f97316',
      accent: '#dc2626'
    },
    programme: {
      background: '#ffffff',
      title: '#1f2937',
      cardVendredi: 'linear-gradient(135deg, #fef2f2 0%, #fecaca 100%)',
      cardSamedi: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
      cardDimanche: 'linear-gradient(135deg, #fefce8 0%, #fde68a 100%)',
      textColor: '#374151'
    },
    billetterie: {
      background: '#fef3c7',
      title: '#1f2937',
      cardBackground: '#ffffff',
      priceColor: '#f97316',
      buttonStandard: '#3b82f6',
      buttonVIP: '#8b5cf6',
      buttonVVP: '#f59e0b'
    },
    galerie: {
      background: '#ffffff',
      title: '#1f2937',
      overlay: 'rgba(0,0,0,0.3)'
    },
    inscription: {
      background: '#fef3c7',
      headerBackground: '#f97316',
      headerText: '#ffffff',
      formBackground: '#ffffff',
      inputBorder: '#d1d5db',
      buttonBackground: '#f97316',
      buttonText: '#ffffff'
    },
    footer: {
      background: '#1f2937',
      title: '#f97316',
      text: '#9ca3af'
    }
  },
  images: {
    hero: {
      background: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop&crop=center',
      overlay: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))'
    },
    apropos: {
      mainImage: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop&crop=center'
    },
    programme: {
      background: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=1080&fit=crop&crop=center'
    },
    billetterie: {
      background: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1920&h=1080&fit=crop&crop=center'
    },
    galerie: {
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop&crop=center'
      ]
    },
    inscription: {
      background: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&crop=center'
    },
    footer: {
      background: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&crop=center'
    }
  },
  content: {
    hero: {
      title: 'EXPO AFRICA BRAZZAVILLE',
      subtitle: 'Trois jours d\'exposition, d\'entrepreneuriat et de culture africaine',
      mention: '(JEUNE KONGOLAIS)',
      dates: 'Vendredi 24 – Samedi 25 – Dimanche 26 Octobre 2025',
      location: 'CONGO BRAZZAVILLE',
      buttonText: 'Découvrir le programme'
    },
    apropos: {
      title: 'À propos',
      description: 'EXPO AFRICA est un événement culturel et économique rassemblant les jeunes entrepreneurs, artistes, créateurs, marques et acteurs du développement autour de la richesse africaine.',
      activities: [
        'Expositions',
        'Défilés de mode',
        'Conférences',
        'Animations culturelles (danse, karaoké, cinéma, humour...)',
        'Et bien plus encore !'
      ]
    },
    programme: {
      title: 'Programme',
      vendredi: [
        { heure: '10h00', activite: 'Ouverture officielle et Exposition' },
        { heure: '14h00', activite: 'Conférence' },
        { heure: '17h00', activite: 'Défilé de mode' },
        { heure: '18h00', activite: 'Karaoké live' },
        { heure: '19h00', activite: 'Animation musicale' }
      ],
      samedi: [
        { heure: '10h00', activite: 'Marché des exposants' },
        { heure: '14h00', activite: 'Projection de film' },
        { heure: '17h00', activite: 'Danse traditionnelle' },
        { heure: '18h00', activite: 'Remise des prix' },
        { heure: '19h00', activite: 'Animation musicale' }
      ],
      dimanche: [
        { heure: '10h00', activite: 'Ouverture Jeunes Talents' },
        { heure: '14h00', activite: 'Rap & Slam' },
        { heure: '17h00', activite: 'Concours jeux vidéo' },
        { heure: '18h00', activite: 'Karaoké live' },
        { heure: '19h00', activite: 'Clôture musicale' }
      ]
    },
    billetterie: {
      title: 'Billetterie',
      tickets: [
        {
          type: 'Standard',
          prix: '6000 FCFA',
          description: 'Accès total + consommation + 3 jours',
          whatsapp: 'https://wa.me/242060109403?text=Bonjour, je souhaite acheter un ticket Standard pour EXPO AFRICA BRAZZAVILLE 2025'
        },
        {
          type: 'VIP',
          prix: '12000 FCFA',
          description: 'Accès + place réservée + consommation',
          whatsapp: 'https://wa.me/242060109403?text=Bonjour, je souhaite acheter un ticket VIP pour EXPO AFRICA BRAZZAVILLE 2025'
        },
        {
          type: 'VVP',
          prix: '30000 FCFA',
          description: 'Accès + place premium + consommation au choix',
          whatsapp: 'https://wa.me/242060109403?text=Bonjour, je souhaite acheter un ticket VVP pour EXPO AFRICA BRAZZAVILLE 2025'
        }
      ],
      infos: {
        lieu: 'À préciser bientôt (Google Maps intégré plus tard)',
        codeVestimentaire: 'Tenue aux couleurs africaines recommandée'
      }
    },
    galerie: {
      title: 'Galerie'
    },
    inscription: {
      title: 'Formulaire d\'inscription',
      statuts: [
        'Visiteur RDC',
        'Artiste (Brazzaville / Kinshasa)',
        'Exposant (Brazzaville / Kinshasa)',
        'Mannequin (Brazzaville / Kinshasa)',
        'Styliste (Brazzaville / Kinshasa)'
      ]
    },
    footer: {
      title: 'EXPO AFRICA BRAZZAVILLE',
      description: 'Célébrons ensemble la richesse et la diversité de la culture africaine'
    }
  },
  advanced: {
    animations: true,
    shadows: true,
    borderRadius: 12,
    fontSize: {
      small: 14,
      medium: 16,
      large: 20,
      xlarge: 32
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 32
    }
  }
};

function App() {
  const [config, setConfig] = useLocalStorage<SiteConfig>('expo-africa-config', defaultConfig);
  const [registrations, setRegistrations] = useLocalStorage<Registration[]>('expo-africa-registrations', []);
  const [ticketOrders, setTicketOrders] = useLocalStorage<TicketOrder[]>('expo-africa-tickets', []);
  const [stats, setStats] = useLocalStorage<SiteStats>('expo-africa-stats', {
    registrations: {
      total: 0,
      visiteurRDC: 0,
      artiste: 0,
      exposant: 0,
      mannequin: 0,
      styliste: 0,
      today: 0,
      thisWeek: 0,
      thisMonth: 0
    },
    tickets: {
      total: 0,
      standard: 0,
      vip: 0,
      vvp: 0,
      revenue: 0,
      pending: 0,
      confirmed: 0
    },
    analytics: {
      pageViews: 0,
      uniqueVisitors: 0,
      bounceRate: 0,
      avgSessionTime: 0,
      topPages: [],
      topDevices: []
    }
  });
  
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');

  // Calculer les statistiques
  useEffect(() => {
    const calculateStats = () => {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      const regStats = {
        total: registrations.length,
        visiteurRDC: registrations.filter(r => r.statut === 'Visiteur RDC').length,
        artiste: registrations.filter(r => r.statut.includes('Artiste')).length,
        exposant: registrations.filter(r => r.statut.includes('Exposant')).length,
        mannequin: registrations.filter(r => r.statut.includes('Mannequin')).length,
        styliste: registrations.filter(r => r.statut.includes('Styliste')).length,
        today: registrations.filter(r => new Date(r.timestamp) >= today).length,
        thisWeek: registrations.filter(r => new Date(r.timestamp) >= thisWeek).length,
        thisMonth: registrations.filter(r => new Date(r.timestamp) >= thisMonth).length
      };

      const ticketStats = {
        total: ticketOrders.reduce((sum, order) => sum + order.quantite, 0),
        standard: ticketOrders.filter(t => t.type === 'Standard').reduce((sum, order) => sum + order.quantite, 0),
        vip: ticketOrders.filter(t => t.type === 'VIP').reduce((sum, order) => sum + order.quantite, 0),
        vvp: ticketOrders.filter(t => t.type === 'VVP').reduce((sum, order) => sum + order.quantite, 0),
        revenue: ticketOrders.reduce((sum, order) => {
          const price = parseInt(order.prix.replace(/[^\d]/g, ''));
          return sum + (price * order.quantite);
        }, 0),
        pending: ticketOrders.filter(t => t.statut === 'En attente').length,
        confirmed: ticketOrders.filter(t => t.statut === 'Confirmé').length
      };

      setStats(prev => ({
        ...prev,
        registrations: regStats,
        tickets: ticketStats
      }));
    };

    calculateStats();
  }, [registrations, ticketOrders, setStats]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin2025') {
      setIsAuthenticated(true);
      setIsAdminMode(true);
      setShowLogin(false);
      setPassword('');
    } else {
      alert('Mot de passe incorrect');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdminMode(false);
  };

  const updateConfig = (newConfig: Partial<SiteConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const addRegistration = (registration: Omit<Registration, 'id' | 'timestamp'>) => {
    const newRegistration: Registration = {
      ...registration,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setRegistrations(prev => [...prev, newRegistration]);
  };

  const addTicketOrder = (order: Omit<TicketOrder, 'id' | 'timestamp'>) => {
    const newOrder: TicketOrder = {
      ...order,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setTicketOrders(prev => [...prev, newOrder]);
  };

  if (isAdminMode && isAuthenticated) {
    return (
      <AdminDashboard 
        config={config}
        registrations={registrations}
        ticketOrders={ticketOrders}
        stats={stats}
        onConfigUpdate={updateConfig}
        onLogout={handleLogout}
        onPreview={() => setIsAdminMode(false)}
        onDeleteRegistration={(id) => setRegistrations(prev => prev.filter(r => r.id !== id))}
        onDeleteTicketOrder={(id) => setTicketOrders(prev => prev.filter(t => t.id !== id))}
        onUpdateTicketStatus={(id, status) => setTicketOrders(prev => 
          prev.map(t => t.id === id ? { ...t, statut: status } : t)
        )}
      />
    );
  }

  return (
    <div className="relative">
      <MainSite 
        config={config} 
        onRegistration={addRegistration}
        onTicketOrder={addTicketOrder}
      />
      
      {/* Admin Access Button */}
      {!isAdminMode && (
        <>
          <button
            onClick={() => setShowLogin(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-700 transition-all duration-300 z-50 flex items-center justify-center"
            title="Accès Admin"
          >
            <Settings className="w-6 h-6" />
          </button>

          {/* Login Modal */}
          {showLogin && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 w-80">
                <h3 className="text-lg font-bold mb-4">Accès Administrateur</h3>
                <form onSubmit={handleLogin}>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mot de passe"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    autoFocus
                  />
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      Connexion
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLogin(false);
                        setPassword('');
                      }}
                      className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}

      {/* Return to Admin Button (when in preview mode) */}
      {!isAdminMode && isAuthenticated && (
        <button
          onClick={() => setIsAdminMode(true)}
          className="fixed bottom-6 left-6 bg-orange-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-orange-600 transition-all duration-300 z-50"
        >
          Retour Admin
        </button>
      )}
    </div>
  );
}

export default App;