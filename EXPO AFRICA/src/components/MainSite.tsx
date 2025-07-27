import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Palette, 
  Music, 
  Camera, 
  Mic, 
  Trophy,
  Clock,
  Star,
  Crown,
  Gem,
  Phone,
  Upload,
  User,
  Send,
  AlertCircle,
  CheckCircle,
  X,
  FileText,
  Image as ImageIcon,
  File
} from 'lucide-react';
import { SiteConfig, Registration, TicketOrder } from '../App';
import { CountdownTimer } from './CountdownTimer';

interface MainSiteProps {
  config: SiteConfig;
  onRegistration: (registration: Omit<Registration, 'id' | 'timestamp'>) => void;
  onTicketOrder: (order: Omit<TicketOrder, 'id' | 'timestamp'>) => void;
}

interface FormData {
  nom: string;
  telephone: string;
  statut: string;
  reseauxSociaux?: string;
  pieceIdentite?: File[];
  photo?: File[];
}

export const MainSite: React.FC<MainSiteProps> = ({ config, onRegistration, onTicketOrder }) => {
  const [activeSection, setActiveSection] = useState('accueil');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    telephone: '',
    statut: '',
    reseauxSociaux: '',
    pieceIdentite: [],
    photo: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState<'success' | 'error'>('success');
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  // Programme avec icônes
  const programmeIcons = {
    'Ouverture officielle et Exposition': <Users className="w-5 h-5" />,
    'Conférence': <Mic className="w-5 h-5" />,
    'Défilé de mode': <Palette className="w-5 h-5" />,
    'Karaoké live': <Music className="w-5 h-5" />,
    'Animation musicale': <Music className="w-5 h-5" />,
    'Marché des exposants': <Users className="w-5 h-5" />,
    'Projection de film': <Camera className="w-5 h-5" />,
    'Danse traditionnelle': <Music className="w-5 h-5" />,
    'Remise des prix': <Trophy className="w-5 h-5" />,
    'Ouverture Jeunes Talents': <Star className="w-5 h-5" />,
    'Rap & Slam': <Mic className="w-5 h-5" />,
    'Concours jeux vidéo': <Trophy className="w-5 h-5" />,
    'Clôture musicale': <Music className="w-5 h-5" />
  };

  // Types de billets avec icônes
  const billetIcons = {
    'Standard': <Star className="w-8 h-8" />,
    'VIP': <Crown className="w-8 h-8" />,
    'VVP': <Gem className="w-8 h-8" />
  };

  // Scroll spy and AOS initialization
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['accueil', 'apropos', 'programme', 'billetterie', 'galerie', 'inscription'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Initialize AOS
    if (typeof window !== 'undefined' && (window as any).AOS) {
      (window as any).AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        delay: 0
      });
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Get the navigation height to offset the scroll
      const navHeight = document.querySelector('nav')?.offsetHeight || 0;
      const elementPosition = element.offsetTop - navHeight - 20; // 20px extra padding
      
      // Smooth scroll with better positioning
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      [fieldName]: files
    }));
  };

  const removeFile = (fieldName: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: (prev[fieldName as keyof FormData] as File[]).filter((_, i) => i !== index)
    }));
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <ImageIcon className="w-4 h-4" />;
    if (file.type === 'application/pdf') return <FileText className="w-4 h-4" />;
    return <File className="w-4 h-4" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateForm = (): string | null => {
    if (!formData.nom.trim()) return 'Le nom complet est requis';
    if (!formData.telephone.trim()) return 'Le téléphone est requis';
    if (!formData.statut) return 'Le statut est requis';

    if (formData.statut === 'Visiteur RDC') {
      if (!formData.pieceIdentite || formData.pieceIdentite.length === 0) {
        return 'La pièce d\'identité est requise pour les visiteurs RDC';
      }
      if (!formData.photo || formData.photo.length === 0) {
        return 'Une photo est requise pour les visiteurs RDC';
      }
    } else {
      if (!formData.reseauxSociaux?.trim()) {
        return 'Le lien des réseaux sociaux est requis pour ce statut';
      }
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationError = validateForm();
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      // Préparer les données pour FormSubmit
      const formDataToSend = new FormData();
      
      // Champs de base
      formDataToSend.append('nom', formData.nom);
      formDataToSend.append('telephone', formData.telephone);
      formDataToSend.append('statut', formData.statut);
      
      if (formData.reseauxSociaux) {
        formDataToSend.append('reseauxSociaux', formData.reseauxSociaux);
      }

      // Gestion des fichiers - envoyer les fichiers réels
      if (formData.pieceIdentite && formData.pieceIdentite.length > 0) {
        formData.pieceIdentite.forEach((file, index) => {
          formDataToSend.append(`pieceIdentite_${index}`, file);
        });
      }

      if (formData.photo && formData.photo.length > 0) {
        formData.photo.forEach((file, index) => {
          formDataToSend.append(`photo_${index}`, file);
        });
      }

      // Métadonnées
      const timestamp = new Date().toLocaleString('fr-FR', {
        timeZone: 'Africa/Brazzaville',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      formDataToSend.append('horodatage', timestamp);
      formDataToSend.append('evenement', 'EXPO AFRICA BRAZZAVILLE 2025');
      
      // Configuration FormSubmit
      formDataToSend.append('_subject', 'Nouvelle inscription EXPO AFRICA 2025');
      formDataToSend.append('_template', 'table');
      formDataToSend.append('_captcha', 'false');
      formDataToSend.append('_next', window.location.href);

      // Envoyer à FormSubmit
      const response = await fetch('https://formsubmit.co/daxcosta244@gmail.com', {
        method: 'POST',
        body: formDataToSend
      });

      // Vérifier la réponse
      if (response.ok) {
        // Succès - sauvegarder localement aussi
        onRegistration({
          nom: formData.nom,
          telephone: formData.telephone,
          statut: formData.statut,
          reseauxSociaux: formData.reseauxSociaux,
          pieceIdentite: formData.pieceIdentite?.map(f => f.name),
          photo: formData.photo?.map(f => f.name)
        });

        setIsSubmitting(false);
        setIsSubmitted(true);
        
        // Afficher notification de succès
        setNotificationMessage('Inscription réussie !');
        setNotificationType('success');
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 5000);
      } else {
        // Erreur HTTP
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

    } catch (error) {
      console.error('Erreur lors de l\'envoi du formulaire:', error);

      // En cas d'erreur, sauvegarder localement comme fallback
      try {
      onRegistration({
        nom: formData.nom,
        telephone: formData.telephone,
        statut: formData.statut,
        reseauxSociaux: formData.reseauxSociaux,
        pieceIdentite: formData.pieceIdentite?.map(f => f.name),
        photo: formData.photo?.map(f => f.name)
      });

      setIsSubmitting(false);
      setIsSubmitted(true);

        // Afficher notification de succès (fallback local)
        setNotificationMessage('Inscription enregistrée localement. Nous vous contacterons bientôt.');
        setNotificationType('success');
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 5000);
      } catch (localError) {
      setIsSubmitting(false);
        setSubmitError('Erreur lors de l\'inscription, veuillez réessayer.');
        
        // Afficher notification d'erreur
        setNotificationMessage('Erreur lors de l\'inscription, veuillez réessayer.');
        setNotificationType('error');
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 5000);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      telephone: '',
      statut: '',
      reseauxSociaux: '',
      pieceIdentite: [],
      photo: []
    });
    setIsSubmitted(false);
    setSubmitError(null);
  };

  const handleTicketOrder = (ticketType: 'Standard' | 'VIP' | 'VVP', prix: string) => {
    // Enregistrer la commande localement
    const timestamp = new Date().toISOString();
    onTicketOrder({
      type: ticketType,
      prix,
      nom: 'Commande WhatsApp',
      telephone: '+242060109403',
      quantite: 1,
      statut: 'En attente'
    });
  };

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set(prev).add(index));
  };

  const handleImageError = (index: number) => {
    setImageErrors(prev => new Set(prev).add(index));
  };

  if (isSubmitted) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4" 
        style={{ background: config.colors.inscription.background }}
      >
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-2xl">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: config.colors.inscription.buttonBackground }}
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4" style={{ color: config.colors.inscription.headerBackground }}>
            Inscription réussie !
          </h2>
          <p className="text-gray-600 mb-6">
            Merci pour votre inscription à EXPO AFRICA BRAZZAVILLE 2025 ! 
            Nous avons bien reçu votre dossier et vous contacterons bientôt.
          </p>
          <button
            onClick={resetForm}
            className="w-full text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-all duration-300"
            style={{ backgroundColor: config.colors.inscription.buttonBackground }}
          >
            Nouvelle inscription
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Notification */}
      {showNotification && (
        <div className={`fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 ${
          notificationType === 'success' 
            ? 'bg-green-500 text-white' 
            : 'bg-red-500 text-white'
        }`}>
          <div className="flex items-center space-x-2">
            {notificationType === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span className="text-sm font-medium">{notificationMessage}</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav 
        className="fixed top-0 w-full backdrop-blur-sm shadow-lg z-50 border-b border-white/10"
        style={{ backgroundColor: config.colors.navigation.background + 'F0' }}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-4">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div 
              className="font-bold text-lg sm:text-xl"
              style={{ color: config.colors.navigation.activeText }}
            >
              EXPO AFRICA
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-6 xl:space-x-8">
              {[
                { id: 'accueil', label: 'Accueil' },
                { id: 'apropos', label: 'À propos' },
                { id: 'programme', label: 'Programme' },
                { id: 'billetterie', label: 'Billetterie' },
                { id: 'galerie', label: 'Galerie' },
                { id: 'inscription', label: 'Inscription' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="font-medium transition-colors text-sm xl:text-base hover:scale-105"
                  style={{ 
                    color: activeSection === item.id ? config.colors.navigation.activeText : config.colors.navigation.text 
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden p-3 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              style={{ color: config.colors.navigation.text }}
              aria-label="Menu de navigation"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <div className={`w-6 h-0.5 bg-current transition-all ${showMobileMenu ? 'rotate-45 translate-y-1.5' : ''}`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all ${showMobileMenu ? 'opacity-0' : ''}`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all ${showMobileMenu ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
              </div>
            </button>
          </div>
          
          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className="lg:hidden border-t border-white/10">
              <div className="py-4 space-y-2">
                {[
                  { id: 'accueil', label: 'Accueil' },
                  { id: 'apropos', label: 'À propos' },
                  { id: 'programme', label: 'Programme' },
                  { id: 'billetterie', label: 'Billetterie' },
                  { id: 'galerie', label: 'Galerie' },
                  { id: 'inscription', label: 'Inscription' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id);
                      setShowMobileMenu(false);
                    }}
                    className="block w-full text-left px-4 py-4 sm:py-3 font-medium transition-colors rounded-lg min-h-[48px] flex items-center"
                    style={{ 
                      color: activeSection === item.id ? config.colors.navigation.activeText : config.colors.navigation.text,
                      backgroundColor: activeSection === item.id ? config.colors.navigation.activeText + '10' : 'transparent'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="accueil" 
        className="min-h-screen flex items-center justify-center relative pt-14 sm:pt-16 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `${config.images.hero.overlay}, url("${config.images.hero.background}")`,
        }}
      >
        <div className="text-center px-4 sm:px-6 max-w-4xl w-full">
          <h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 leading-tight"
            style={{ color: config.colors.hero.title }}
          >
            {config.content.hero.title}
          </h1>
          <p 
            className="text-lg sm:text-xl md:text-2xl mb-2 opacity-90 leading-relaxed"
            style={{ color: config.colors.hero.subtitle }}
          >
            {config.content.hero.subtitle}
          </p>
          <p 
            className="text-base sm:text-lg md:text-xl mb-3 sm:mb-2 opacity-80"
            style={{ color: config.colors.hero.subtitle }}
          >
            {config.content.hero.mention}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-6 lg:space-x-8 mb-6 sm:mb-8">
            <div className="flex items-center space-x-2 text-sm sm:text-base lg:text-lg" style={{ color: config.colors.hero.subtitle }}>
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
              <span className="text-center sm:text-left">{config.content.hero.dates}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base lg:text-lg" style={{ color: config.colors.hero.subtitle }}>
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
              <span>{config.content.hero.location}</span>
            </div>
          </div>
          
          <button
            onClick={() => scrollToSection('programme')}
            className="px-6 sm:px-8 py-4 sm:py-3 rounded-full text-base sm:text-lg font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg min-h-[48px] sm:min-h-[44px] flex items-center justify-center"
            style={{ 
              backgroundColor: config.colors.hero.button,
              color: config.colors.hero.buttonText
            }}
          >
            {config.content.hero.buttonText}
          </button>
          
          {/* Countdown Timer */}
          <div className="mt-8 max-w-md mx-auto">
            <CountdownTimer 
              targetDate={config.event.startDate} 
              eventName={config.content.hero.title}
            />
          </div>
        </div>
      </section>

      {/* Section À propos */}
      <section 
        id="apropos" 
        className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
        style={{ background: config.colors.apropos.background }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div>
              <h2 
                className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6"
                style={{ color: config.colors.apropos.title }}
              >
                {config.content.apropos.title}
              </h2>
              <p 
                className="text-base sm:text-lg mb-4 sm:mb-6 leading-relaxed"
                style={{ color: config.colors.apropos.text }}
              >
                {config.content.apropos.description}
              </p>
              <p 
                className="text-base sm:text-lg mb-4 sm:mb-6"
                style={{ color: config.colors.apropos.text }}
              >
                Pendant <strong>trois jours</strong>, profitez de :
              </p>
              <ul className="space-y-2 sm:space-y-3 text-base sm:text-lg">
                {config.content.apropos.activities.map((activity, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div 
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: config.colors.apropos.listItems }}
                    ></div>
                    <span style={{ color: config.colors.apropos.text }}>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img 
                src={config.images.apropos.mainImage}
                alt="Culture africaine"
                className="w-full rounded-2xl shadow-2xl"
                style={{ 
                  borderRadius: config.advanced.borderRadius + 'px',
                  boxShadow: config.advanced.shadows ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' : 'none'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section Programme */}
      <section 
        id="programme" 
        className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
        style={{ 
          background: config.colors.programme.background,
          backgroundImage: config.images.programme.background ? `url(${config.images.programme.background})` : 'none'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12"
            style={{ color: config.colors.programme.title }}
          >
            {config.content.programme.title}
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Vendredi */}
            <div 
              className="rounded-2xl p-4 sm:p-6 shadow-lg"
              style={{ 
                background: config.colors.programme.cardVendredi,
                borderRadius: config.advanced.borderRadius + 'px',
                boxShadow: config.advanced.shadows ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' : 'none'
              }}
            >
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 text-center text-red-700">
                Vendredi 24 Octobre
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {config.content.programme.vendredi.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 sm:space-x-4 bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                    <div className="text-red-600">
                      {programmeIcons[item.activite as keyof typeof programmeIcons] || <Clock className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />}
                    </div>
                    <div>
                      <div className="font-semibold text-red-700 text-sm sm:text-base">{item.heure}</div>
                      <div className="text-sm sm:text-base leading-tight" style={{ color: config.colors.programme.textColor }}>{item.activite}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Samedi */}
            <div 
              className="rounded-2xl p-4 sm:p-6 shadow-lg"
              style={{ 
                background: config.colors.programme.cardSamedi,
                borderRadius: config.advanced.borderRadius + 'px',
                boxShadow: config.advanced.shadows ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' : 'none'
              }}
            >
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 text-center text-orange-700">
                Samedi 25 Octobre
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {config.content.programme.samedi.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 sm:space-x-4 bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                    <div className="text-orange-600">
                      {programmeIcons[item.activite as keyof typeof programmeIcons] || <Clock className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />}
                    </div>
                    <div>
                      <div className="font-semibold text-orange-700 text-sm sm:text-base">{item.heure}</div>
                      <div className="text-sm sm:text-base leading-tight" style={{ color: config.colors.programme.textColor }}>{item.activite}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dimanche */}
            <div 
              className="rounded-2xl p-4 sm:p-6 shadow-lg sm:col-span-2 lg:col-span-1"
              style={{ 
                background: config.colors.programme.cardDimanche,
                borderRadius: config.advanced.borderRadius + 'px',
                boxShadow: config.advanced.shadows ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' : 'none'
              }}
            >
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 text-center text-yellow-700">
                Dimanche 26 Octobre
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {config.content.programme.dimanche.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 sm:space-x-4 bg-white rounded-lg p-3 sm:p-4 shadow-sm">
                    <div className="text-yellow-600">
                      {programmeIcons[item.activite as keyof typeof programmeIcons] || <Clock className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5" />}
                    </div>
                    <div>
                      <div className="font-semibold text-yellow-700 text-sm sm:text-base">{item.heure}</div>
                      <div className="text-sm sm:text-base leading-tight" style={{ color: config.colors.programme.textColor }}>{item.activite}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Billetterie */}
      <section 
        id="billetterie" 
        className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
        style={{ 
          background: config.colors.billetterie.background,
          backgroundImage: config.images.billetterie.background ? `url(${config.images.billetterie.background})` : 'none'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12"
            style={{ color: config.colors.billetterie.title }}
          >
            {config.content.billetterie.title}
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10 lg:mb-12">
            {config.content.billetterie.tickets.map((billet, index) => (
              <div 
                key={index} 
                className="rounded-2xl p-6 sm:p-8 shadow-xl text-center transform hover:scale-105 transition-all duration-300"
                style={{ 
                  backgroundColor: config.colors.billetterie.cardBackground,
                  borderRadius: config.advanced.borderRadius + 'px',
                  boxShadow: config.advanced.shadows ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' : 'none'
                }}
              >
                <div 
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 text-white"
                  style={{ 
                    backgroundColor: billet.type === 'Standard' ? config.colors.billetterie.buttonStandard :
                                   billet.type === 'VIP' ? config.colors.billetterie.buttonVIP :
                                   config.colors.billetterie.buttonVVP
                  }}
                >
                  {billetIcons[billet.type as keyof typeof billetIcons]}
                </div>
                <h3 
                  className="text-xl sm:text-2xl font-bold mb-2"
                  style={{ color: config.colors.billetterie.title }}
                >
                  {billet.type}
                </h3>
                <div 
                  className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4"
                  style={{ color: config.colors.billetterie.priceColor }}
                >
                  {billet.prix}
                </div>
                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                  {billet.description}
                </p>
                <div className="space-y-2 sm:space-y-3">
                  <button 
                    onClick={() => handleTicketOrder(billet.type as any, billet.prix)}
                    className="w-full text-white py-3 sm:py-2.5 rounded-xl font-semibold hover:opacity-90 transition-all duration-300 text-sm sm:text-base min-h-[48px] sm:min-h-[44px] flex items-center justify-center"
                    style={{ 
                      backgroundColor: billet.type === 'Standard' ? config.colors.billetterie.buttonStandard :
                                     billet.type === 'VIP' ? config.colors.billetterie.buttonVIP :
                                     config.colors.billetterie.buttonVVP
                    }}
                  >
                    Acheter un ticket
                  </button>
                  <a
                    href={billet.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-500 text-white py-3 sm:py-2.5 rounded-xl font-semibold hover:bg-green-600 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base min-h-[48px] sm:min-h-[44px]"
                  >
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Demander un ticket</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Infos pratiques */}
          <div 
            className="rounded-2xl p-6 sm:p-8 shadow-lg"
            style={{ 
              backgroundColor: config.colors.billetterie.cardBackground,
              borderRadius: config.advanced.borderRadius + 'px',
              boxShadow: config.advanced.shadows ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' : 'none'
            }}
          >
            <h3 
              className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6"
              style={{ color: config.colors.billetterie.title }}
            >
              Informations pratiques
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <MapPin 
                  className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
                  style={{ color: config.colors.billetterie.priceColor }}
                />
                <div>
                  <h4 
                    className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base"
                    style={{ color: config.colors.billetterie.title }}
                  >
                    Lieu
                  </h4>
                  <p className="text-gray-600 text-sm sm:text-base">{config.content.billetterie.infos.lieu}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 sm:space-x-4">
                <Palette 
                  className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
                  style={{ color: config.colors.billetterie.priceColor }}
                />
                <div>
                  <h4 
                    className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base"
                    style={{ color: config.colors.billetterie.title }}
                  >
                    Code vestimentaire
                  </h4>
                  <p className="text-gray-600 text-sm sm:text-base">{config.content.billetterie.infos.codeVestimentaire}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section 
        id="galerie" 
        className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
        style={{ background: config.colors.galerie.background }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12"
            style={{ color: config.colors.galerie.title }}
            data-aos="fade-up"
            data-aos-duration="800"
          >
            {config.content.galerie.title}
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {config.images.galerie.images.map((image, index) => (
              <div 
                key={index} 
                className="relative group overflow-hidden shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-500"
                style={{ 
                  borderRadius: config.advanced.borderRadius + 'px',
                  boxShadow: config.advanced.shadows ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' : 'none'
                }}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-duration="600"
                data-aos-once="true"
              >
                <a 
                  href={image}
                  data-lightbox="gallery"
                  data-title={`EXPO AFRICA - Image ${index + 1}`}
                  className="block w-full h-full"
                >
                  <div className="relative w-full h-32 sm:h-40 lg:h-48">
                    {!loadedImages.has(index) && !imageErrors.has(index) && (
                      <div className="absolute inset-0 gallery-image-loading rounded-lg"></div>
                    )}
                    <img 
                      src={image}
                      alt={`Galerie ${index + 1}`}
                      className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out ${
                        loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                      } ${imageErrors.has(index) ? 'hidden' : ''}`}
                      loading="lazy"
                      onLoad={() => handleImageLoad(index)}
                      onError={() => handleImageError(index)}
                    />
                    {imageErrors.has(index) && (
                      <div className="absolute inset-0 bg-gray-200 flex items-center justify-center rounded-lg">
                        <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div 
                    className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center"
                    style={{ backgroundColor: config.colors.galerie.overlay }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform scale-75 group-hover:scale-100">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire d'inscription */}
      <section 
        id="inscription" 
        className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
        style={{ 
          background: config.colors.inscription.background,
          backgroundImage: config.images.inscription.background ? `url(${config.images.inscription.background})` : 'none'
        }}
      >
        <div className="max-w-2xl mx-auto w-full">
          <div 
            className="rounded-3xl shadow-2xl overflow-hidden"
            style={{ 
              backgroundColor: config.colors.inscription.formBackground,
              borderRadius: config.advanced.borderRadius * 2 + 'px',
              boxShadow: config.advanced.shadows ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' : 'none'
            }}
          >
            <div 
              className="px-6 sm:px-8 py-4 sm:py-6"
              style={{ backgroundColor: config.colors.inscription.headerBackground }}
            >
              <h2 
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-center"
                style={{ color: config.colors.inscription.headerText }}
              >
                {config.content.inscription.title}
              </h2>
            </div>
            
            <div className="p-6 sm:p-8">
              {submitError && (
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-2 text-red-700">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm sm:text-base">{submitError}</span>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Nom complet */}
                <div>
                  <label 
                    className="block text-sm sm:text-base font-semibold mb-2"
                    style={{ color: config.colors.inscription.headerBackground }}
                  >
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    style={{ 
                      borderColor: config.colors.inscription.inputBorder,
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: config.advanced.borderRadius + 'px'
                    }}
                    placeholder="Votre nom complet"
                  />
                </div>

                {/* Téléphone */}
                <div>
                  <label 
                    className="block text-sm sm:text-base font-semibold mb-2"
                    style={{ color: config.colors.inscription.headerBackground }}
                  >
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    style={{ 
                      borderColor: config.colors.inscription.inputBorder,
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: config.advanced.borderRadius + 'px'
                    }}
                    placeholder="+242 XX XX XX XX"
                  />
                </div>

                {/* Statut */}
                <div>
                  <label 
                    className="block text-sm sm:text-base font-semibold mb-2"
                    style={{ color: config.colors.inscription.headerBackground }}
                  >
                    Statut *
                  </label>
                  <select
                    name="statut"
                    value={formData.statut}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    style={{ 
                      borderColor: config.colors.inscription.inputBorder,
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: config.advanced.borderRadius + 'px'
                    }}
                  >
                    <option value="">Sélectionnez votre statut</option>
                    {config.content.inscription.statuts.map((statut, index) => (
                      <option key={index} value={statut}>{statut}</option>
                    ))}
                  </select>
                </div>

                {/* Champs conditionnels */}
                {formData.statut === 'Visiteur RDC' ? (
                  <>
                    {/* Pièce d'identité */}
                    <div>
                      <label 
                        className="block text-sm sm:text-base font-semibold mb-2"
                        style={{ color: config.colors.inscription.headerBackground }}
                      >
                        Pièce d'identité (Passeport ou Carte) *
                      </label>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        multiple
                        onChange={(e) => handleFileChange(e, 'pieceIdentite')}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        style={{ 
                          borderColor: config.colors.inscription.inputBorder,
                          borderWidth: '1px',
                          borderStyle: 'solid',
                          borderRadius: config.advanced.borderRadius + 'px'
                        }}
                      />
                      {formData.pieceIdentite && formData.pieceIdentite.length > 0 && (
                        <div className="mt-2 sm:mt-3 space-y-2">
                          {formData.pieceIdentite.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                                {getFileIcon(file)}
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs sm:text-sm font-medium text-gray-700 truncate">{file.name}</p>
                                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile('pieceIdentite', index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="w-4 h-4 flex-shrink-0" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Photo */}
                    <div>
                      <label 
                        className="block text-sm sm:text-base font-semibold mb-2"
                        style={{ color: config.colors.inscription.headerBackground }}
                      >
                        Photo *
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleFileChange(e, 'photo')}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        style={{ 
                          borderColor: config.colors.inscription.inputBorder,
                          borderWidth: '1px',
                          borderStyle: 'solid',
                          borderRadius: config.advanced.borderRadius + 'px'
                        }}
                      />
                      {formData.photo && formData.photo.length > 0 && (
                        <div className="mt-2 sm:mt-3 space-y-2">
                          {formData.photo.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                                {getFileIcon(file)}
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs sm:text-sm font-medium text-gray-700 truncate">{file.name}</p>
                                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFile('photo', index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <X className="w-4 h-4 flex-shrink-0" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                ) : formData.statut && formData.statut !== 'Visiteur RDC' ? (
                  <div>
                    <label 
                      className="block text-sm sm:text-base font-semibold mb-2"
                      style={{ color: config.colors.inscription.headerBackground }}
                    >
                      Lien des réseaux sociaux *
                    </label>
                    <input
                      type="url"
                      name="reseauxSociaux"
                      value={formData.reseauxSociaux}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                      style={{ 
                        borderColor: config.colors.inscription.inputBorder,
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        borderRadius: config.advanced.borderRadius + 'px'
                      }}
                      placeholder="https://instagram.com/votre-profil"
                    />
                  </div>
                ) : null}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 sm:py-3 rounded-xl font-bold text-base sm:text-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none min-h-[48px] sm:min-h-[44px] flex items-center justify-center"
                  style={{ 
                    backgroundColor: config.colors.inscription.buttonBackground,
                    color: config.colors.inscription.buttonText,
                    borderRadius: config.advanced.borderRadius + 'px'
                  }}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Envoi en cours...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>Envoyer l'inscription</span>
                    </div>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer 
        className="py-8 sm:py-10 lg:py-12 px-4 sm:px-6 bg-cover bg-center bg-no-repeat"
        style={{ 
          background: config.colors.footer.background,
          backgroundImage: config.images.footer.background ? `url("${config.images.footer.background}")` : 'none'
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h3 
            className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4"
            style={{ color: config.colors.footer.title }}
          >
            {config.content.footer.title}
          </h3>
          <p 
            className="mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed"
            style={{ color: config.colors.footer.text }}
          >
            {config.content.footer.description}
          </p>
          <div 
            className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8 text-xs sm:text-sm"
            style={{ color: config.colors.footer.text }}
          >
            <span>{config.content.hero.dates}</span>
            <span className="hidden sm:inline">•</span>
            <span>{config.content.hero.location}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};