/**
 * Advanced Lazy Loading System for Theme Assets
 * Phase 6 Task 6 - Performance & Theme Optimization
 * 
 * Intelligent asset loading system that optimizes theme-related resources
 * based on user interaction patterns and device capabilities.
 */

interface ThemeAsset {
  type: 'font' | 'icon' | 'image' | 'component';
  url: string;
  provider?: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  size?: number;
  loaded?: boolean;
  loading?: boolean;
}

interface LoadingStrategy {
  immediate: boolean;
  onInteraction: boolean;
  onVisible: boolean;
  onProvider: boolean;
  preload: boolean;
}

class ThemeAssetManager {
  private assets: Map<string, ThemeAsset> = new Map();
  private loadingPromises: Map<string, Promise<void>> = new Map();
  private intersectionObserver: IntersectionObserver | null = null;
  private loadingStrategies: Map<string, LoadingStrategy> = new Map();
  private deviceCapabilities: {
    connection: string;
    memory: number;
    cores: number;
    isLowEnd: boolean;
  };

  constructor() {
    this.deviceCapabilities = this.assessDeviceCapabilities();
    this.initializeIntersectionObserver();
    this.setupConnectionMonitoring();
  }

  private assessDeviceCapabilities() {
    const nav = navigator as any;
    const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
    
    return {
      connection: connection?.effectiveType || 'unknown',
      memory: nav.deviceMemory || 4,
      cores: nav.hardwareConcurrency || 4,
      isLowEnd: (nav.deviceMemory || 4) < 4 || (nav.hardwareConcurrency || 4) < 4,
    };
  }

  private initializeIntersectionObserver() {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elementId = entry.target.getAttribute('data-lazy-theme-id');
            if (elementId) {
              this.loadAsset(elementId);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '50px',
        threshold: 0.1,
      }
    );
  }

  private setupConnectionMonitoring() {
    if (typeof window === 'undefined') return;

    const nav = navigator as any;
    const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
    
    if (connection) {
      connection.addEventListener('change', () => {
        this.deviceCapabilities.connection = connection.effectiveType;
        this.adjustLoadingStrategy();
      });
    }
  }

  private adjustLoadingStrategy() {
    const { connection, isLowEnd } = this.deviceCapabilities;
    const isSlowConnection = ['slow-2g', '2g', '3g'].includes(connection);

    if (isSlowConnection || isLowEnd) {
      // Conservative loading for low-end devices or slow connections
      this.setDefaultStrategy('conservative');
    } else {
      // Aggressive loading for high-end devices
      this.setDefaultStrategy('aggressive');
    }
  }

  private setDefaultStrategy(type: 'conservative' | 'aggressive') {
    const conservative: LoadingStrategy = {
      immediate: false,
      onInteraction: true,
      onVisible: true,
      onProvider: true,
      preload: false,
    };

    const aggressive: LoadingStrategy = {
      immediate: true,
      onInteraction: true,
      onVisible: true,
      onProvider: true,
      preload: true,
    };

    const strategy = type === 'conservative' ? conservative : aggressive;
    
    // Apply to all existing assets
    this.assets.forEach((asset, id) => {
      if (!this.loadingStrategies.has(id)) {
        this.loadingStrategies.set(id, { ...strategy });
      }
    });
  }

  /**
   * Register a theme asset for lazy loading
   */
  registerAsset(
    id: string,
    asset: ThemeAsset,
    strategy?: Partial<LoadingStrategy>
  ): void {
    this.assets.set(id, { ...asset, loaded: false, loading: false });
    
    const defaultStrategy = this.getDefaultStrategyForAsset(asset);
    const finalStrategy = { ...defaultStrategy, ...strategy };
    this.loadingStrategies.set(id, finalStrategy);

    // Apply immediate loading if strategy requires it
    if (finalStrategy.immediate) {
      this.loadAsset(id);
    }
  }

  private getDefaultStrategyForAsset(asset: ThemeAsset): LoadingStrategy {
    const { isLowEnd, connection } = this.deviceCapabilities;
    const isSlowConnection = ['slow-2g', '2g'].includes(connection);

    switch (asset.priority) {
      case 'critical':
        return {
          immediate: true,
          onInteraction: true,
          onVisible: true,
          onProvider: true,
          preload: true,
        };
      
      case 'high':
        return {
          immediate: !isSlowConnection && !isLowEnd,
          onInteraction: true,
          onVisible: true,
          onProvider: true,
          preload: !isLowEnd,
        };
      
      case 'medium':
        return {
          immediate: false,
          onInteraction: true,
          onVisible: true,
          onProvider: true,
          preload: false,
        };
      
      case 'low':
        return {
          immediate: false,
          onInteraction: false,
          onVisible: true,
          onProvider: false,
          preload: false,
        };
      
      default:
        return {
          immediate: false,
          onInteraction: true,
          onVisible: true,
          onProvider: true,
          preload: false,
        };
    }
  }

  /**
   * Load assets for a specific provider
   */
  async loadProviderAssets(provider: string): Promise<void> {
    const providerAssets = Array.from(this.assets.entries())
      .filter(([, asset]) => asset.provider === provider)
      .filter(([id]) => {
        const strategy = this.loadingStrategies.get(id);
        return strategy?.onProvider;
      });

    const loadPromises = providerAssets.map(([id]) => this.loadAsset(id));
    await Promise.all(loadPromises);
  }

  /**
   * Load an individual asset
   */
  async loadAsset(id: string): Promise<void> {
    const asset = this.assets.get(id);
    if (!asset || asset.loaded || asset.loading) {
      return this.loadingPromises.get(id) || Promise.resolve();
    }

    asset.loading = true;
    this.assets.set(id, asset);

    const loadPromise = this.executeAssetLoad(asset);
    this.loadingPromises.set(id, loadPromise);

    try {
      await loadPromise;
      asset.loaded = true;
      asset.loading = false;
      this.assets.set(id, asset);
      this.loadingPromises.delete(id);
    } catch (error) {
      asset.loading = false;
      this.assets.set(id, asset);
      this.loadingPromises.delete(id);
      console.warn(`Failed to load theme asset ${id}:`, error);
    }

    return loadPromise;
  }

  private async executeAssetLoad(asset: ThemeAsset): Promise<void> {
    switch (asset.type) {
      case 'font':
        return this.loadFont(asset.url);
      
      case 'icon':
        return this.loadIcon(asset.url);
      
      case 'image':
        return this.loadImage(asset.url);
      
      case 'component':
        return this.loadComponent(asset.url);
      
      default:
        throw new Error(`Unknown asset type: ${asset.type}`);
    }
  }

  private async loadFont(url: string): Promise<void> {
    if (typeof window === 'undefined') return;

    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      link.onload = () => resolve();
      link.onerror = () => reject(new Error(`Failed to load font: ${url}`));
      
      // Check if already loaded
      if (document.head.querySelector(`link[href="${url}"]`)) {
        resolve();
        return;
      }
      
      document.head.appendChild(link);
    });
  }

  private async loadIcon(url: string): Promise<void> {
    if (typeof window === 'undefined') return;

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed to load icon: ${url}`));
      img.src = url;
    });
  }

  private async loadImage(url: string): Promise<void> {
    if (typeof window === 'undefined') return;

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
      img.src = url;
    });
  }

  private async loadComponent(modulePath: string): Promise<void> {
    try {
      await import(/* @vite-ignore */ modulePath);
    } catch (error) {
      throw new Error(`Failed to load component: ${modulePath}`);
    }
  }

  /**
   * Register an element for intersection-based lazy loading
   */
  observeElement(element: Element, assetId: string): void {
    if (!this.intersectionObserver) return;

    element.setAttribute('data-lazy-theme-id', assetId);
    this.intersectionObserver.observe(element);
  }

  /**
   * Unobserve an element
   */
  unobserveElement(element: Element): void {
    if (!this.intersectionObserver) return;
    this.intersectionObserver.unobserve(element);
  }

  /**
   * Preload critical assets based on user behavior prediction
   */
  async preloadCriticalAssets(predictedProvider?: string): Promise<void> {
    const criticalAssets = Array.from(this.assets.entries())
      .filter(([, asset]) => asset.priority === 'critical')
      .filter(([, asset]) => !asset.loaded && !asset.loading);

    // If we have a predicted provider, prioritize its assets
    if (predictedProvider) {
      const providerAssets = criticalAssets.filter(
        ([, asset]) => asset.provider === predictedProvider
      );
      const otherAssets = criticalAssets.filter(
        ([, asset]) => asset.provider !== predictedProvider
      );
      
      // Load provider assets first, then others
      await Promise.all(providerAssets.map(([id]) => this.loadAsset(id)));
      await Promise.all(otherAssets.map(([id]) => this.loadAsset(id)));
    } else {
      await Promise.all(criticalAssets.map(([id]) => this.loadAsset(id)));
    }
  }

  /**
   * Get loading statistics
   */
  getLoadingStats(): {
    total: number;
    loaded: number;
    loading: number;
    pending: number;
    byType: Record<string, number>;
    byProvider: Record<string, number>;
  } {
    const assets = Array.from(this.assets.values());
    const byType: Record<string, number> = {};
    const byProvider: Record<string, number> = {};

    assets.forEach(asset => {
      byType[asset.type] = (byType[asset.type] || 0) + 1;
      if (asset.provider) {
        byProvider[asset.provider] = (byProvider[asset.provider] || 0) + 1;
      }
    });

    return {
      total: assets.length,
      loaded: assets.filter(a => a.loaded).length,
      loading: assets.filter(a => a.loading).length,
      pending: assets.filter(a => !a.loaded && !a.loading).length,
      byType,
      byProvider,
    };
  }

  /**
   * Get asset status by ID
   */
  getAssetStatus(assetId: string) {
    const asset = this.assets.get(assetId);
    return {
      loaded: asset?.loaded || false,
      loading: asset?.loading || false,
      exists: !!asset,
    };
  }

  /**
   * Load an asset by ID
   */
  loadAssetById(assetId: string) {
    return this.loadAsset(assetId);
  }

  /**
   * Clear all assets and observers
   */
  destroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }
    
    this.assets.clear();
    this.loadingPromises.clear();
    this.loadingStrategies.clear();
  }
}

// Singleton instance
export const themeAssetManager = new ThemeAssetManager();

// Predefined asset configurations for common theme resources
export const registerCommonThemeAssets = () => {
  // AWS Provider Assets
  themeAssetManager.registerAsset('aws-ember-font', {
    type: 'font',
    url: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    provider: 'aws',
    priority: 'high',
  });

  // GCP Provider Assets  
  themeAssetManager.registerAsset('gcp-sans-font', {
    type: 'font',
    url: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
    provider: 'gcp',
    priority: 'high',
  });

  // Azure Provider Assets
  themeAssetManager.registerAsset('azure-segoe-font', {
    type: 'font',
    url: 'system-ui',  // System font, no loading needed
    provider: 'azure',
    priority: 'critical',
  });
};

// Utility hooks for React components
export const useLazyThemeAsset = (assetId: string) => {
  const status = themeAssetManager.getAssetStatus(assetId);
  return {
    loaded: status.loaded,
    loading: status.loading,
    load: () => themeAssetManager.loadAssetById(assetId),
  };
};

// Export types
export type { ThemeAsset, LoadingStrategy };
