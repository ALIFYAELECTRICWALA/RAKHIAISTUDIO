import { useCallback, useEffect, useState } from 'react';
import { AccessCartDrawer } from './components/AccessCartDrawer';
import { CallSchedulerModal } from './components/CallSchedulerModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InquiryModal } from './components/InquiryModal';
import { ScreeningModal } from './components/ScreeningModal';
import {
  STUDIO_SHOWREEL,
  VAULT_BUNDLE,
  parseDurationToSeconds,
} from './data/studioData';
import {
  PageRoute,
  ProductItem,
  ProjectItem,
  ScreeningMedia,
  ServiceItem,
  StoredBooking,
  StoredInquiry,
} from './types';
import { ContactView } from './views/ContactView';
import { HomeView } from './views/HomeView';
import { PortfolioView } from './views/PortfolioView';
import { ProductsView } from './views/ProductsView';
import { ServicesView } from './views/ServicesView';

const VALID_ROUTES: PageRoute[] = ['home', 'work', 'services', 'products', 'contact'];

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return 'home';
}

function projectToMedia(project: ProjectItem): ScreeningMedia {
  return {
    title: project.title,
    category: project.category,
    description: project.description,
    image: project.image,
    durationSeconds: parseDurationToSeconds(project.duration),
    durationLabel: project.duration,
    isSample: project.isSample,
  };
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => getRouteFromHash());

  // Screening Room modal state
  const [screeningList, setScreeningList] = useState<ProjectItem[]>([]);
  const [screeningIndex, setScreeningIndex] = useState<number>(-1);
  const [customScreeningMedia, setCustomScreeningMedia] = useState<ScreeningMedia | null>(null);

  // Service booking / inquiry modal state
  const [inquiryModalState, setInquiryModalState] = useState<{
    isOpen: boolean;
    serviceTitle: string;
    serviceValue: string;
  }>({ isOpen: false, serviceTitle: 'Studio Inquiry', serviceValue: 'AI Filmmaking' });

  // Call scheduler modal state
  const [schedulerOpen, setSchedulerOpen] = useState(false);

  // Digital products selection drawer
  const [cartItems, setCartItems] = useState<ProductItem[]>(() => {
    try {
      const saved = localStorage.getItem('mcw_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('mcw_cart', JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((route: PageRoute) => {
    setActiveRoute(route);
    window.history.replaceState(null, '', route === 'home' ? '#home' : `#${route}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleWatchReel = useCallback(() => {
    setScreeningList([]);
    setScreeningIndex(-1);
    setCustomScreeningMedia(STUDIO_SHOWREEL);
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem, list: ProjectItem[]) => {
    const idx = list.findIndex((p) => p.id === project.id);
    setCustomScreeningMedia(null);
    setScreeningList(list);
    setScreeningIndex(idx >= 0 ? idx : 0);
  }, []);

  const handleWatchService = useCallback((service: ServiceItem) => {
    setScreeningList([]);
    setScreeningIndex(-1);
    setCustomScreeningMedia({
      title: service.title,
      category: service.kicker,
      description: service.description,
      image: service.image,
      durationSeconds: parseDurationToSeconds(service.duration),
      durationLabel: service.duration,
    });
  }, []);

  const handlePreviewProduct = useCallback((product: ProductItem) => {
    setScreeningList([]);
    setScreeningIndex(-1);
    setCustomScreeningMedia({
      title: product.title,
      category: product.categoryLabel,
      description: product.previewSubtitle,
      image: product.image,
      durationSeconds: parseDurationToSeconds(product.previewDuration),
      durationLabel: product.previewDuration,
    });
  }, []);

  const handleCloseScreening = useCallback(() => {
    setCustomScreeningMedia(null);
    setScreeningList([]);
    setScreeningIndex(-1);
  }, []);

  const activeScreeningMedia: ScreeningMedia | null =
    customScreeningMedia ||
    (screeningIndex >= 0 && screeningList[screeningIndex]
      ? projectToMedia(screeningList[screeningIndex])
      : null);

  const canNavigateList = !customScreeningMedia && screeningList.length > 1;

  const handlePrevScreening = useCallback(() => {
    if (!canNavigateList) return;
    setScreeningIndex((prev) => (prev - 1 + screeningList.length) % screeningList.length);
  }, [canNavigateList, screeningList.length]);

  const handleNextScreening = useCallback(() => {
    if (!canNavigateList) return;
    setScreeningIndex((prev) => (prev + 1) % screeningList.length);
  }, [canNavigateList, screeningList.length]);

  const handleBookService = useCallback((service: ServiceItem) => {
    setInquiryModalState({
      isOpen: true,
      serviceTitle: service.title,
      serviceValue: service.inquiryServiceValue,
    });
  }, []);

  const handleAddToCart = useCallback((product: ProductItem) => {
    setCartItems((prev) => {
      if (product.id === VAULT_BUNDLE.id) {
        return [VAULT_BUNDLE];
      }
      if (prev.some((i) => i.id === VAULT_BUNDLE.id) || prev.some((i) => i.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
    setCartOpen(true);
  }, []);

  const handleRemoveFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleUpgradeToVault = useCallback(() => {
    setCartItems([VAULT_BUNDLE]);
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleSubmitInquiry = useCallback((inquiry: Omit<StoredInquiry, 'id' | 'createdAt'>) => {
    try {
      const existing: StoredInquiry[] = JSON.parse(
        localStorage.getItem('mcw_inquiries') || '[]'
      );
      const record: StoredInquiry = {
        ...inquiry,
        id: `inq-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('mcw_inquiries', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleConfirmBooking = useCallback((booking: Omit<StoredBooking, 'id' | 'createdAt'>) => {
    try {
      const existing: StoredBooking[] = JSON.parse(
        localStorage.getItem('mcw_bookings') || '[]'
      );
      const record: StoredBooking = {
        ...booking,
        id: `call-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('mcw_bookings', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onWatchReel={handleWatchReel}
        cartCount={cartItems.length}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomeView
            onWatchReel={handleWatchReel}
            onOpenProject={handleOpenProject}
            onNavigate={handleNavigate}
          />
        )}
        {activeRoute === 'work' && (
          <PortfolioView onOpenProject={handleOpenProject} />
        )}
        {activeRoute === 'services' && (
          <ServicesView
            onWatchService={handleWatchService}
            onBookService={handleBookService}
          />
        )}
        {activeRoute === 'products' && (
          <ProductsView
            cartIds={cartItems.map((i) => i.id)}
            onPreviewProduct={handlePreviewProduct}
            onAddToCart={handleAddToCart}
          />
        )}
        {activeRoute === 'contact' && (
          <ContactView
            onSubmitInquiry={handleSubmitInquiry}
            onOpenScheduler={() => setSchedulerOpen(true)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onWatchReel={handleWatchReel} />

      <ScreeningModal
        media={activeScreeningMedia}
        onClose={handleCloseScreening}
        onPrev={canNavigateList ? handlePrevScreening : undefined}
        onNext={canNavigateList ? handleNextScreening : undefined}
      />

      <InquiryModal
        isOpen={inquiryModalState.isOpen}
        serviceTitle={inquiryModalState.serviceTitle}
        defaultServiceValue={inquiryModalState.serviceValue}
        onClose={() => setInquiryModalState((s) => ({ ...s, isOpen: false }))}
        onSubmitInquiry={handleSubmitInquiry}
      />

      <CallSchedulerModal
        isOpen={schedulerOpen}
        onClose={() => setSchedulerOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />

      <AccessCartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onUpgradeToVault={handleUpgradeToVault}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
