import { useCallback, useEffect, useState } from 'react';
import { MOCK_PORTFOLIO } from '../data/mockPortfolio';
import {
  deleteAcademicItem,
  deleteArticle,
  deleteGalleryItem,
  deleteInterestArea,
  deleteProject,
  deleteServiceOffering,
  deleteTestimonial,
  fetchPortfolio,
  resetDemoData,
  saveAcademicItem,
  saveArticle,
  saveGalleryItem,
  saveInterestArea,
  saveProject,
  saveServiceOffering,
  saveTestimonial,
  updateProfile,
} from '../services/portfolioService';
import type {
  AcademicItem,
  ArticleItem,
  GalleryItem,
  InterestArea,
  PortfolioData,
  PortfolioProject,
  ServiceOffering,
  SiteProfile,
  TestimonialItem,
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

  const handleSaveArticle = useCallback(
    async (item: Omit<ArticleItem, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveArticle(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar artigo.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteArticle = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteArticle(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover artigo.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleSaveGallery = useCallback(
    async (item: Omit<GalleryItem, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveGalleryItem(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar foto da galeria.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteGallery = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteGalleryItem(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover item da galeria.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleSaveTestimonial = useCallback(
    async (item: Omit<TestimonialItem, 'id'> & { id?: string }) => {
      setSaving(true);
      setError(null);
      try {
        await saveTestimonial(item);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao salvar depoimento.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [reload]
  );

  const handleDeleteTestimonial = useCallback(
    async (id: string) => {
      setSaving(true);
      setError(null);
      try {
        await deleteTestimonial(id);
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao remover depoimento.');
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
    saveArticle: handleSaveArticle,
    deleteArticle: handleDeleteArticle,
    saveGallery: handleSaveGallery,
    deleteGallery: handleDeleteGallery,
    saveTestimonial: handleSaveTestimonial,
    deleteTestimonial: handleDeleteTestimonial,
    resetDemo: handleResetDemo,
  };
}
