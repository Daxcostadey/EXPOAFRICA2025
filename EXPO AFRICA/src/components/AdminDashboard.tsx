import React, { useState } from 'react';
import { 
  Palette, 
  Image as ImageIcon, 
  FileText, 
  Eye, 
  LogOut, 
  Plus, 
  Trash2, 
  Save,
  RotateCcw,
  Users,
  Ticket,
  BarChart3,
  Settings,
  Download,
  Search,
  Filter,
  Calendar,
  TrendingUp,
  DollarSign,
  UserCheck,
  Clock,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  Mail,
  Phone,
  MapPin,
  Star,
  Edit3,
  Copy,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { SiteConfig, Registration, TicketOrder, SiteStats, defaultConfig } from '../App';
import { ImageUploader } from './ImageUploader';

interface AdminDashboardProps {
  config: SiteConfig;
  registrations: Registration[];
  ticketOrders: TicketOrder[];
  stats: SiteStats;
  onConfigUpdate: (config: Partial<SiteConfig>) => void;
  onLogout: () => void;
  onPreview: () => void;
  onDeleteRegistration: (id: string) => void;
  onDeleteTicketOrder: (id: string) => void;
  onUpdateTicketStatus: (id: string, status: 'En attente' | 'Confirmé' | 'Annulé') => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  config,
  registrations,
  ticketOrders,
  stats,
  onConfigUpdate,
  onLogout,
  onPreview,
  onDeleteRegistration,
  onDeleteTicketOrder,
  onUpdateTicketStatus
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSection, setActiveSection] = useState('hero');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [tempConfig, setTempConfig] = useState(config);

  const tabs = [
    { id: 'dashboard', label: 'Tableau de Bord', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'event', label: 'Événement', icon: <Calendar className="w-5 h-5" /> },
    { id: 'partners', label: 'Partenaires', icon: <Users className="w-5 h-5" /> },
    { id: 'social', label: 'Réseaux Sociaux', icon: <Globe className="w-5 h-5" /> },
    { id: 'design', label: 'Design & Couleurs', icon: <Palette className="w-5 h-5" /> },
    { id: 'images', label: 'Images & Médias', icon: <ImageIcon className="w-5 h-5" /> },
    { id: 'content', label: 'Contenu & Textes', icon: <FileText className="w-5 h-5" /> },
    { id: 'registrations', label: 'Inscriptions', icon: <Users className="w-5 h-5" /> },
    { id: 'tickets', label: 'Billetterie', icon: <Ticket className="w-5 h-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'seo', label: 'SEO & Marketing', icon: <Globe className="w-5 h-5" /> },
    { id: 'settings', label: 'Paramètres', icon: <Settings className="w-5 h-5" /> }
  ];

  const sections = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'navigation', label: 'Navigation' },
    { id: 'apropos', label: 'À propos' },
    { id: 'programme', label: 'Programme' },
    { id: 'billetterie', label: 'Billetterie' },
    { id: 'galerie', label: 'Galerie' },
    { id: 'inscription', label: 'Inscription' },
    { id: 'footer', label: 'Footer' }
  ];

  // Fonctions de mise à jour
  const updateSectionColor = (section: string, colorKey: string, value: string) => {
    const newConfig = {
      ...tempConfig,
      colors: {
        ...tempConfig.colors,
        [section]: {
          ...tempConfig.colors[section as keyof typeof tempConfig.colors],
          [colorKey]: value
        }
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const updateSectionImage = (section: string, imageKey: string, value: string) => {
    const newConfig = {
      ...tempConfig,
      images: {
        ...tempConfig.images,
        [section]: {
          ...tempConfig.images[section as keyof typeof tempConfig.images],
          [imageKey]: value
        }
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const updateContent = (section: string, contentKey: string, value: any) => {
    const newConfig = {
      ...tempConfig,
      content: {
        ...tempConfig.content,
        [section]: {
          ...tempConfig.content[section as keyof typeof tempConfig.content],
          [contentKey]: value
        }
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const updateEventInfo = (field: string, value: any) => {
    const newConfig = {
      ...tempConfig,
      event: {
        ...tempConfig.event,
        [field]: value
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const updateSocial = (platform: string, url: string) => {
    const newConfig = {
      ...tempConfig,
      social: {
        ...tempConfig.social,
        [platform]: url
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const addPartner = (type: 'sponsors' | 'mediaPartners' | 'institutionalPartners') => {
    const newPartner = type === 'sponsors' 
      ? { name: '', logo: '', website: '', level: 'bronze' as const }
      : { name: '', logo: '', website: '' };
    
    const newConfig = {
      ...tempConfig,
      partners: {
        ...tempConfig.partners,
        [type]: [...tempConfig.partners[type], newPartner]
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const removePartner = (type: 'sponsors' | 'mediaPartners' | 'institutionalPartners', index: number) => {
    const newConfig = {
      ...tempConfig,
      partners: {
        ...tempConfig.partners,
        [type]: tempConfig.partners[type].filter((_, i) => i !== index)
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const updatePartner = (type: 'sponsors' | 'mediaPartners' | 'institutionalPartners', index: number, field: string, value: string) => {
    const newConfig = {
      ...tempConfig,
      partners: {
        ...tempConfig.partners,
        [type]: tempConfig.partners[type].map((partner, i) => 
          i === index ? { ...partner, [field]: value } : partner
        )
      }
    };
    setTempConfig(newConfig);
    onConfigUpdate(newConfig);
  };

  const addGalleryImage = (url: string) => {
    if (url.trim()) {
      const newImages = [...tempConfig.images.galerie.images, url.trim()];
      updateSectionImage('galerie', 'images', newImages);
    }
  };

  const removeGalleryImage = (index: number) => {
    const newImages = tempConfig.images.galerie.images.filter((_, i) => i !== index);
    updateSectionImage('galerie', 'images', newImages);
  };

  // Filtrage des données
  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = reg.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.telephone.includes(searchTerm) ||
                         reg.statut.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || reg.statut === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredTickets = ticketOrders.filter(ticket => {
    const matchesSearch = ticket.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.telephone.includes(searchTerm) ||
                         ticket.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  // Export des données
  const exportData = (type: 'registrations' | 'tickets') => {
    const data = type === 'registrations' ? registrations : ticketOrders;
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `expo-africa-${type}-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Dashboard Admin - EXPO AFRICA
              </h1>
              <p className="text-sm text-gray-600">
                Contrôle total de votre site web
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onPreview}
                className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>Aperçu Site</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
              <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors text-sm ${
                      activeTab === tab.id
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow-sm">
              
              {/* Dashboard Overview */}
              {activeTab === 'dashboard' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Tableau de Bord</h2>
                  
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-100">Total Inscriptions</p>
                          <p className="text-3xl font-bold">{stats.registrations.total}</p>
                        </div>
                        <Users className="w-8 h-8 text-blue-200" />
                      </div>
                      <div className="mt-4 text-sm text-blue-100">
                        +{stats.registrations.today} aujourd'hui
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-100">Billets Vendus</p>
                          <p className="text-3xl font-bold">{stats.tickets.total}</p>
                        </div>
                        <Ticket className="w-8 h-8 text-green-200" />
                      </div>
                      <div className="mt-4 text-sm text-green-100">
                        {stats.tickets.confirmed} confirmés
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-100">Revenus</p>
                          <p className="text-3xl font-bold">{stats.tickets.revenue.toLocaleString()}</p>
                        </div>
                        <DollarSign className="w-8 h-8 text-purple-200" />
                      </div>
                      <div className="mt-4 text-sm text-purple-100">
                        FCFA
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-orange-100">Cette Semaine</p>
                          <p className="text-3xl font-bold">{stats.registrations.thisWeek}</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-orange-200" />
                      </div>
                      <div className="mt-4 text-sm text-orange-100">
                        inscriptions
                      </div>
                    </div>
                  </div>

                  {/* Breakdown by Status */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold mb-4">Inscriptions par Statut</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Visiteur RDC</span>
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                            {stats.registrations.visiteurRDC}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Artistes</span>
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                            {stats.registrations.artiste}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Exposants</span>
                          <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                            {stats.registrations.exposant}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Mannequins</span>
                          <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-sm">
                            {stats.registrations.mannequin}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Stylistes</span>
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm">
                            {stats.registrations.styliste}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold mb-4">Billets par Type</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Standard (6000 FCFA)</span>
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                            {stats.tickets.standard}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>VIP (12000 FCFA)</span>
                          <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                            {stats.tickets.vip}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>VVP (30000 FCFA)</span>
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm">
                            {stats.tickets.vvp}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Event Management */}
              {activeTab === 'event' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Gestion de l'Événement</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Informations Générales</h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Année</label>
                        <input
                          type="number"
                          value={tempConfig.event.year}
                          onChange={(e) => updateEventInfo('year', parseInt(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Pays</label>
                        <input
                          type="text"
                          value={tempConfig.event.country}
                          onChange={(e) => updateEventInfo('country', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                        <input
                          type="text"
                          value={tempConfig.event.city}
                          onChange={(e) => updateEventInfo('city', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Édition</label>
                        <input
                          type="number"
                          value={tempConfig.event.edition}
                          onChange={(e) => updateEventInfo('edition', parseInt(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Dates et Paramètres</h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
                        <input
                          type="date"
                          value={tempConfig.event.startDate}
                          onChange={(e) => updateEventInfo('startDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
                        <input
                          type="date"
                          value={tempConfig.event.endDate}
                          onChange={(e) => updateEventInfo('endDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                        <select
                          value={tempConfig.event.status}
                          onChange={(e) => updateEventInfo('status', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                          <option value="upcoming">À venir</option>
                          <option value="ongoing">En cours</option>
                          <option value="completed">Terminé</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Devise</label>
                        <select
                          value={tempConfig.event.currency}
                          onChange={(e) => updateEventInfo('currency', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                          <option value="FCFA">FCFA</option>
                          <option value="EUR">EUR</option>
                          <option value="USD">USD</option>
                          <option value="CAD">CAD</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Partners Management */}
              {activeTab === 'partners' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Gestion des Partenaires</h2>
                  
                  {/* Sponsors */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Sponsors</h3>
                      <button
                        onClick={() => addPartner('sponsors')}
                        className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Ajouter Sponsor</span>
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      {tempConfig.partners.sponsors.map((sponsor, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <input
                              type="text"
                              placeholder="Nom du sponsor"
                              value={sponsor.name}
                              onChange={(e) => updatePartner('sponsors', index, 'name', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <input
                              type="url"
                              placeholder="URL du logo"
                              value={sponsor.logo}
                              onChange={(e) => updatePartner('sponsors', index, 'logo', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <input
                              type="url"
                              placeholder="Site web"
                              value={sponsor.website}
                              onChange={(e) => updatePartner('sponsors', index, 'website', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <div className="flex space-x-2">
                              <select
                                value={sponsor.level}
                                onChange={(e) => updatePartner('sponsors', index, 'level', e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                              >
                                <option value="bronze">Bronze</option>
                                <option value="silver">Silver</option>
                                <option value="gold">Gold</option>
                                <option value="platinum">Platinum</option>
                              </select>
                              <button
                                onClick={() => removePartner('sponsors', index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Media Partners */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Partenaires Médias</h3>
                      <button
                        onClick={() => addPartner('mediaPartners')}
                        className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Ajouter Média</span>
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      {tempConfig.partners.mediaPartners.map((partner, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                              type="text"
                              placeholder="Nom du média"
                              value={partner.name}
                              onChange={(e) => updatePartner('mediaPartners', index, 'name', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <input
                              type="url"
                              placeholder="URL du logo"
                              value={partner.logo}
                              onChange={(e) => updatePartner('mediaPartners', index, 'logo', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <div className="flex space-x-2">
                              <input
                                type="url"
                                placeholder="Site web"
                                value={partner.website}
                                onChange={(e) => updatePartner('mediaPartners', index, 'website', e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                              />
                              <button
                                onClick={() => removePartner('mediaPartners', index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Social Media */}
              {activeTab === 'social' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Réseaux Sociaux</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(tempConfig.social).map(([platform, url]) => (
                      <div key={platform}>
                        <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                          {platform}
                        </label>
                        <input
                          type="url"
                          value={url}
                          onChange={(e) => updateSocial(platform, e.target.value)}
                          placeholder={`https://${platform}.com/expoafrica`}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SEO & Marketing */}
              {activeTab === 'seo' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">SEO & Marketing</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Titre SEO</label>
                      <input
                        type="text"
                        value={tempConfig.seo.title}
                        onChange={(e) => {
                          const newConfig = {
                            ...tempConfig,
                            seo: { ...tempConfig.seo, title: e.target.value }
                          };
                          setTempConfig(newConfig);
                          onConfigUpdate(newConfig);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description SEO</label>
                      <textarea
                        value={tempConfig.seo.description}
                        onChange={(e) => {
                          const newConfig = {
                            ...tempConfig,
                            seo: { ...tempConfig.seo, description: e.target.value }
                          };
                          setTempConfig(newConfig);
                          onConfigUpdate(newConfig);
                        }}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mots-clés (séparés par des virgules)</label>
                      <input
                        type="text"
                        value={tempConfig.seo.keywords.join(', ')}
                        onChange={(e) => {
                          const keywords = e.target.value.split(',').map(k => k.trim()).filter(k => k);
                          const newConfig = {
                            ...tempConfig,
                            seo: { ...tempConfig.seo, keywords }
                          };
                          setTempConfig(newConfig);
                          onConfigUpdate(newConfig);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Image Open Graph</label>
                      <input
                        type="url"
                        value={tempConfig.seo.ogImage}
                        onChange={(e) => {
                          const newConfig = {
                            ...tempConfig,
                            seo: { ...tempConfig.seo, ogImage: e.target.value }
                          };
                          setTempConfig(newConfig);
                          onConfigUpdate(newConfig);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Design & Colors */}
              {activeTab === 'design' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Design & Couleurs</h2>
                    <div className="flex space-x-2">
                      {sections.map((section) => (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                            activeSection === section.id
                              ? 'bg-orange-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {section.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Controls for Active Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(tempConfig.colors[activeSection as keyof typeof tempConfig.colors] || {}).map(([colorKey, colorValue]) => (
                      <div key={colorKey} className="border border-gray-200 rounded-lg p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                          {colorKey.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="color"
                            value={typeof colorValue === 'string' && colorValue.startsWith('#') ? colorValue : '#000000'}
                            onChange={(e) => updateSectionColor(activeSection, colorKey, e.target.value)}
                            className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={colorValue as string}
                            onChange={(e) => updateSectionColor(activeSection, colorKey, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                            placeholder="#000000 ou gradient"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Images & Media */}
              {activeTab === 'images' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Images & Médias</h2>
                    <div className="flex space-x-2">
                      {sections.map((section) => (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                            activeSection === section.id
                              ? 'bg-orange-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {section.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Image Controls for Active Section */}
                  {activeSection === 'galerie' ? (
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Galerie d'Images</h3>
                      
                      {/* Upload nouvelle image */}
                      <div className="mb-6">
                        <ImageUploader
                          label="Ajouter une nouvelle image à la galerie"
                          onImageUploaded={addGalleryImage}
                        />
                      </div>

                      {/* Gallery Images */}
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {tempConfig.images.galerie.images.map((image, index) => (
                          <div key={index} className="relative group">
                            <div className="relative">
                              <img 
                                src={image} 
                                alt={`Galerie ${index + 1}`} 
                                className="w-full h-32 object-cover rounded-lg border border-gray-200"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center';
                                }}
                              />
                              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-lg flex items-center justify-center">
                                <span className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                  Image {index + 1}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeGalleryImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(tempConfig.images[activeSection as keyof typeof tempConfig.images] || {}).map(([imageKey, imageValue]) => (
                        <ImageUploader
                          key={imageKey}
                          label={imageKey.replace(/([A-Z])/g, ' $1').trim()}
                          currentImage={typeof imageValue === 'string' ? imageValue : ''}
                          onImageUploaded={(url) => updateSectionImage(activeSection, imageKey, url)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Content & Text */}
              {activeTab === 'content' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Contenu & Textes</h2>
                    <div className="flex space-x-2">
                      {sections.map((section) => (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                            activeSection === section.id
                              ? 'bg-orange-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {section.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Content Controls */}
                  <div className="space-y-6">
                    {Object.entries(tempConfig.content[activeSection as keyof typeof tempConfig.content] || {}).map(([contentKey, contentValue]) => (
                      <div key={contentKey} className="border border-gray-200 rounded-lg p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                          {contentKey.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        {Array.isArray(contentValue) ? (
                          <div className="space-y-2">
                            {contentValue.map((item, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <input
                                  type="text"
                                  value={typeof item === 'string' ? item : JSON.stringify(item)}
                                  onChange={(e) => {
                                    const newArray = [...contentValue];
                                    newArray[index] = e.target.value;
                                    updateContent(activeSection, contentKey, newArray);
                                  }}
                                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                />
                                <button
                                  onClick={() => {
                                    const newArray = contentValue.filter((_, i) => i !== index);
                                    updateContent(activeSection, contentKey, newArray);
                                  }}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => {
                                const newArray = [...contentValue, ''];
                                updateContent(activeSection, contentKey, newArray);
                              }}
                              className="flex items-center space-x-2 text-green-500 hover:text-green-700"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Ajouter un élément</span>
                            </button>
                          </div>
                        ) : typeof contentValue === 'string' ? (
                          contentValue.length > 100 ? (
                            <textarea
                              value={contentValue}
                              onChange={(e) => updateContent(activeSection, contentKey, e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                              rows={4}
                            />
                          ) : (
                            <input
                              type="text"
                              value={contentValue}
                              onChange={(e) => updateContent(activeSection, contentKey, e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                          )
                        ) : (
                          <>
                            <input
                              type="text"
                              value={JSON.stringify(contentValue)}
                              onChange={(e) => {
                                try {
                                  const parsed = JSON.parse(e.target.value);
                                  updateContent(activeSection, contentKey, parsed);
                                } catch (error) {
                                  // Invalid JSON, ignore
                                }
                              }}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                            />
                            <pre className="bg-gray-100 p-3 rounded-lg text-sm overflow-auto">
                              {JSON.stringify(contentValue, null, 2)}
                            </pre>
                            <p className="text-xs text-gray-500 mt-1">
                              Utilisez des URLs d'images fiables (Unsplash, Imgur, etc.)
                            </p>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Registrations */}
              {activeTab === 'registrations' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Gestion des Inscriptions</h2>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => exportData('registrations')}
                        className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Exporter</span>
                      </button>
                    </div>
                  </div>

                  {/* Search and Filter */}
                  <div className="flex space-x-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Rechercher par nom, téléphone ou statut..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="all">Tous les statuts</option>
                      <option value="Visiteur RDC">Visiteur RDC</option>
                      <option value="Artiste (Brazzaville / Kinshasa)">Artiste</option>
                      <option value="Exposant (Brazzaville / Kinshasa)">Exposant</option>
                      <option value="Mannequin (Brazzaville / Kinshasa)">Mannequin</option>
                      <option value="Styliste (Brazzaville / Kinshasa)">Styliste</option>
                    </select>
                  </div>

                  {/* Registrations Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-200">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="border border-gray-200 px-4 py-2 text-left">Nom</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Téléphone</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Statut</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Date</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRegistrations.map((registration) => (
                          <tr key={registration.id} className="hover:bg-gray-50">
                            <td className="border border-gray-200 px-4 py-2">{registration.nom}</td>
                            <td className="border border-gray-200 px-4 py-2">{registration.telephone}</td>
                            <td className="border border-gray-200 px-4 py-2">
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                {registration.statut}
                              </span>
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {new Date(registration.timestamp).toLocaleDateString('fr-FR')}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              <button
                                onClick={() => onDeleteRegistration(registration.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tickets */}
              {activeTab === 'tickets' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Gestion de la Billetterie</h2>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => exportData('tickets')}
                        className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Exporter</span>
                      </button>
                    </div>
                  </div>

                  {/* Search */}
                  <div className="mb-6">
                    <div className="relative">
                      <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Rechercher par nom, téléphone ou type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Tickets Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-200">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="border border-gray-200 px-4 py-2 text-left">Nom</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Type</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Prix</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Quantité</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Statut</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Date</th>
                          <th className="border border-gray-200 px-4 py-2 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTickets.map((ticket) => (
                          <tr key={ticket.id} className="hover:bg-gray-50">
                            <td className="border border-gray-200 px-4 py-2">{ticket.nom}</td>
                            <td className="border border-gray-200 px-4 py-2">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                ticket.type === 'Standard' ? 'bg-blue-100 text-blue-800' :
                                ticket.type === 'VIP' ? 'bg-purple-100 text-purple-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {ticket.type}
                              </span>
                            </td>
                            <td className="border border-gray-200 px-4 py-2">{ticket.prix}</td>
                            <td className="border border-gray-200 px-4 py-2">{ticket.quantite}</td>
                            <td className="border border-gray-200 px-4 py-2">
                              <select
                                value={ticket.statut}
                                onChange={(e) => onUpdateTicketStatus(ticket.id, e.target.value as any)}
                                className={`px-2 py-1 rounded-full text-xs border-none ${
                                  ticket.statut === 'Confirmé' ? 'bg-green-100 text-green-800' :
                                  ticket.statut === 'Annulé' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}
                              >
                                <option value="En attente">En attente</option>
                                <option value="Confirmé">Confirmé</option>
                                <option value="Annulé">Annulé</option>
                              </select>
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              {new Date(ticket.timestamp).toLocaleDateString('fr-FR')}
                            </td>
                            <td className="border border-gray-200 px-4 py-2">
                              <button
                                onClick={() => onDeleteTicketOrder(ticket.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Analytics */}
              {activeTab === 'analytics' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Analytics & Statistiques</h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold mb-4">Évolution des Inscriptions</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Aujourd'hui</span>
                          <span className="font-semibold">{stats.registrations.today}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Cette semaine</span>
                          <span className="font-semibold">{stats.registrations.thisWeek}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Ce mois</span>
                          <span className="font-semibold">{stats.registrations.thisMonth}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total</span>
                          <span className="font-semibold">{stats.registrations.total}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold mb-4">Performance Billetterie</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Billets vendus</span>
                          <span className="font-semibold">{stats.tickets.total}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Revenus générés</span>
                          <span className="font-semibold">{stats.tickets.revenue.toLocaleString()} FCFA</span>
                        </div>
                        <div className="flex justify-between">
                          <span>En attente</span>
                          <span className="font-semibold">{stats.tickets.pending}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Confirmés</span>
                          <span className="font-semibold">{stats.tickets.confirmed}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Settings */}
              {activeTab === 'settings' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Paramètres Avancés</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold mb-4">Paramètres Visuels</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Animations
                          </label>
                          <input
                            type="checkbox"
                            checked={tempConfig.advanced.animations}
                            onChange={(e) => {
                              const newConfig = {
                                ...tempConfig,
                                advanced: {
                                  ...tempConfig.advanced,
                                  animations: e.target.checked
                                }
                              };
                              setTempConfig(newConfig);
                              onConfigUpdate(newConfig);
                            }}
                            className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Ombres
                          </label>
                          <input
                            type="checkbox"
                            checked={tempConfig.advanced.shadows}
                            onChange={(e) => {
                              const newConfig = {
                                ...tempConfig,
                                advanced: {
                                  ...tempConfig.advanced,
                                  shadows: e.target.checked
                                }
                              };
                              setTempConfig(newConfig);
                              onConfigUpdate(newConfig);
                            }}
                            className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rayon des bordures (px)
                          </label>
                          <input
                            type="range"
                            min="0"
                            max="24"
                            value={tempConfig.advanced.borderRadius}
                            onChange={(e) => {
                              const newConfig = {
                                ...tempConfig,
                                advanced: {
                                  ...tempConfig.advanced,
                                  borderRadius: parseInt(e.target.value)
                                }
                              };
                              setTempConfig(newConfig);
                              onConfigUpdate(newConfig);
                            }}
                            className="w-full"
                          />
                          <span className="text-sm text-gray-500">{tempConfig.advanced.borderRadius}px</span>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold mb-4">Actions</h3>
                      <div className="flex space-x-4">
                        <button
                          onClick={() => {
                            if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les configurations ?')) {
                              setTempConfig(defaultConfig);
                              onConfigUpdate(defaultConfig);
                            }
                          }}
                          className="flex items-center space-x-2 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Réinitialiser</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};