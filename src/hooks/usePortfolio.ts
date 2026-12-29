import { useCallback, useEffect, useState } from 'react';
import { MOCK_PORTFOLIO } from '../data/mockPortfolio';
import {
  deleteAcademicItem,
  deleteInterestArea,
  deleteProject,
  deleteServiceOffering,
  fetchPortfolio,
  resetDemoData,
  saveAcademicItem,
  saveInterestArea,
  saveProject,
  saveServiceOffering,
  updateProfile,
} from '../services/portfolioService';
import type {
  AcademicItem,
  InterestArea,
  PortfolioData,
  PortfolioProject,
  ServiceOffering,
  SiteProfile,
} from '../types/portfolio';

export function usePortfolio(includeDrafts: boolean) {
  const [data, setData] = useState<PortfolioData>(MOCK_PORTFOLIO);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const next = await fetchPortfolio(includeDrafts);
      setData(next);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erro ao carregar dados do portfólio.'
      );
    } finally {
      setLoading(false);
    }
  }, [includeDrafts]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const handleUpdateProfile = useCallback(async (profile: SiteProfile) => {
    setSaving(true);
    setError(null);
    try {
      const updated = await updateProfile(profile);
      setData((prev) => ({ ...prev, profile: updated }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar perfil.');
      throw err;
    } finally {
      setSaving(false);
    }
  }, []);

  const handleSaveAcademic = useCallback(
    async (item: Omit<AcademicItem, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveAcademicItem(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar formação.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteAcademic = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteAcademicItem(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover item.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleSaveProject = useCallback(
    async (item: Omit<PortfolioProject, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveProject(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar projeto.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteProject = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteProject(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover projeto.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleSaveInterest = useCallback(
    async (item: Omit<InterestArea, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveInterestArea(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar área.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteInterest = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteInterestArea(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover área.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleSaveService = useCallback(
    async (item: Omit<ServiceOffering, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveServiceOffering(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar serviço.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteService = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteServiceOffering(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover serviço.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleResetDemo = useCallback(() => {
    const fresh = resetDemoData();
    setData(fresh);
  }, []);

  return {
    data,
    loading,
    saving,
    error,
    reload,
    updateProfile: handleUpdateProfile,
    saveService: handleSaveService,
    deleteService: handleDeleteService,
    saveAcademic: handleSaveAcademic,
    deleteAcademic: handleDeleteAcademic,
    saveProject: handleSaveProject,
    deleteProject: handleDeleteProject,
    saveInterest: handleSaveInterest,
    deleteInterest: handleDeleteInterest,
    resetDemo: handleResetDemo,
  };
}
