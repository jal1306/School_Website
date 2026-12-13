import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { publicApi } from '../api';

const SiteContext = createContext({
  profile: null,
  contact: null,
  loading: true,
  refreshSiteData: async () => {},
});

export function SiteProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const data = await publicApi.getSiteData();
      setProfile(data.profile);
      setContact(data.contact);
    } catch (err) {
      console.error('Failed to load site data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ profile, contact, loading, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteContext);
}
