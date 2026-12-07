'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Trash2,
  Edit,
  Eye,
  Plus,
  RefreshCw,
  Filter,
  X,
  Check,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

export interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (item: T) => React.ReactNode;
}

export interface DataGridProps<T> {
  title: string;
  columns: Column<T>[];
  fetchUrl: string;
  onAdd?: () => void;
  onEdit?: (item: T) => void;
  onView?: (item: T) => void;
  onDelete?: (ids: string[]) => Promise<void>;
  filters?: {
    key: string;
    label: string;
    options: { value: string; label: string }[];
  }[];
  searchPlaceholder?: string;
  idField?: keyof T;
}

export default function DataGrid<T extends Record<string, unknown>>({
  title,
  columns,
  fetchUrl,
  onAdd,
  onEdit,
  onView,
  onDelete,
  filters = [],
  searchPlaceholder = 'Rechercher...',
  idField = '_id' as keyof T,
}: DataGridProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // États pour les filtres et la recherche
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // États pour la sélection
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);

  // État pour la suppression
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  
  // Ref pour le debounce
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Charger les données
  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      params.set('limit', limit.toString());
      params.set('sortBy', sortBy);
      params.set('sortOrder', sortOrder);

      if (search.trim()) {
        params.set('search', search.trim());
      }

      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value && value !== 'all') {
          params.set(key, value);
        }
      });

      const url = `${fetchUrl}?${params.toString()}`;
      
      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        setData(result.data || []);
        setTotal(result.pagination?.total || 0);
        setTotalPages(result.pagination?.totalPages || 0);
      } else {
        setError(result.message || 'Erreur lors du chargement');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  // Fetch sur changement de paramètres
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, sortBy, sortOrder, activeFilters, fetchUrl]);

  // Gestion de la recherche avec debounce
  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    searchTimeoutRef.current = setTimeout(() => {
      setSearch(value);
      setPage(1);
    }, 300);
  };

  // Cleanup du timeout
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // Gestion du tri
  const handleSort = (key: string) => {
    if (sortBy === key) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortOrder('desc');
    }
    setPage(1);
  };

  // Gestion des filtres
  const handleFilterChange = (key: string, value: string) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  // Gestion de la sélection
  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedIds(new Set());
    } else {
      const allIds = new Set(data.map((item) => String(item[idField])));
      setSelectedIds(allIds);
    }
    setSelectAll(!selectAll);
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
    setSelectAll(newSelected.size === data.length && data.length > 0);
  };

  // Gestion de la suppression
  const handleDelete = async () => {
    if (!onDelete || selectedIds.size === 0) return;

    setDeleting(true);
    try {
      await onDelete(Array.from(selectedIds));
      setSelectedIds(new Set());
      setSelectAll(false);
      setDeleteConfirm(false);
      fetchData();
    } catch {
      setError('Erreur lors de la suppression');
    } finally {
      setDeleting(false);
    }
  };

  // Rendu d'une cellule
  const renderCell = (item: T, column: Column<T>) => {
    if (column.render) {
      return column.render(item);
    }

    const keys = String(column.key).split('.');
    let value: unknown = item;
    for (const key of keys) {
      value = (value as Record<string, unknown>)?.[key];
    }

    if (value === null || value === undefined) return '-';
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="h-4 w-4 text-brand" />
      ) : (
        <X className="h-4 w-4 text-fg-subtle" />
      );
    }
    if (value instanceof Date) {
      return new Date(value).toLocaleDateString('fr-FR');
    }
    if (Array.isArray(value)) {
      return value.join(', ');
    }

    return String(value);
  };

  return (
    <div className="bg-surface rounded-xl shadow-sm border border-line">
      {/* En-tête */}
      <div className="px-6 py-4 border-b border-line">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-xl font-semibold text-fg">{title}</h2>

          <div className="flex items-center gap-2">
            {onAdd && (
              <button
                onClick={onAdd}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-on-brand rounded-lg hover:bg-brand transition-colors"
              >
                <Plus className="h-4 w-4" />
                Ajouter
              </button>
            )}

            <button
              onClick={fetchData}
              disabled={loading}
              className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-muted rounded-lg transition-colors"
              title="Rafraîchir"
            >
              <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="px-6 py-4 border-b border-line bg-surface-muted">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-subtle" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
            />
            {searchInput && (
              <button
                onClick={() => {
                  setSearchInput('');
                  setSearch('');
                  setPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle hover:text-fg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {filters.map((filter) => (
            <div key={filter.key} className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-fg-subtle" />
              <select
                value={activeFilters[filter.key] || 'all'}
                onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                className="px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
              >
                <option value="all">{filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {selectedIds.size > 0 && (
          <div className="mt-4 flex items-center gap-4">
            <span className="text-sm text-fg-muted">
              {selectedIds.size} élément(s) sélectionné(s)
            </span>

            {onDelete && (
              <>
                {deleteConfirm ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-red-600 dark:text-red-300">Confirmer la suppression ?</span>
                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 disabled:opacity-50"
                    >
                      {deleting ? 'Suppression...' : 'Oui'}
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(false)}
                      className="px-3 py-1 bg-line text-fg-muted text-sm rounded-lg hover:bg-line"
                    >
                      Non
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirm(true)}
                    className="inline-flex items-center gap-1 px-3 py-1 text-red-600 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/15 rounded-lg transition-colors text-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                    Supprimer
                  </button>
                )}
              </>
            )}

            <button
              onClick={() => {
                setSelectedIds(new Set());
                setSelectAll(false);
              }}
              className="text-sm text-fg-subtle hover:text-fg-muted"
            >
              Désélectionner tout
            </button>
          </div>
        )}
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        {error ? (
          <div className="p-8 text-center text-red-500">{error}</div>
        ) : loading && data.length === 0 ? (
          <div className="p-8 text-center text-fg-subtle">Chargement...</div>
        ) : data.length === 0 ? (
          <div className="p-8 text-center text-fg-subtle">Aucun résultat trouvé</div>
        ) : (
          <table className="w-full">
            <thead className="bg-surface-muted border-b border-line">
              <tr>
                <th className="px-4 py-3 w-12">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={toggleSelectAll}
                    className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
                  />
                </th>

                {columns.map((column) => {
                  const colKey = String(column.key);
                  const isSorted = sortBy === colKey;
                  
                  return (
                    <th
                      key={colKey}
                      className={`px-4 py-3 text-left text-xs font-medium text-fg-subtle uppercase tracking-wider ${
                        column.sortable ? 'cursor-pointer hover:bg-surface-muted select-none' : ''
                      }`}
                      style={{ width: column.width }}
                      onClick={() => {
                        if (column.sortable) {
                          handleSort(colKey);
                        }
                      }}
                    >
                      <div className="flex items-center gap-1">
                        {column.label}
                        {column.sortable && (
                          <span className={isSorted ? 'text-brand' : 'text-fg-subtle'}>
                            {isSorted ? (
                              sortOrder === 'asc' ? (
                                <ArrowUp className="h-3 w-3" />
                              ) : (
                                <ArrowDown className="h-3 w-3" />
                              )
                            ) : (
                              <ArrowUpDown className="h-3 w-3" />
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}

                <th className="px-4 py-3 w-24 text-right text-xs font-medium text-fg-subtle uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-line">
              {data.map((item) => {
                const id = String(item[idField]);
                const isSelected = selectedIds.has(id);

                return (
                  <tr
                    key={id}
                    className={`hover:bg-surface-muted ${isSelected ? 'bg-brand-soft' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(id)}
                        className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
                      />
                    </td>

                    {columns.map((column) => (
                      <td key={String(column.key)} className="px-4 py-3 text-sm text-fg">
                        {renderCell(item, column)}
                      </td>
                    ))}

                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {onView && (
                          <button
                            onClick={() => onView(item)}
                            className="p-1.5 text-fg-subtle hover:text-blue-600 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-500/15 rounded"
                            title="Voir"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        )}
                        {onEdit && (
                          <button
                            onClick={() => onEdit(item)}
                            className="p-1.5 text-fg-subtle hover:text-brand-hover hover:bg-brand-soft rounded"
                            title="Modifier"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-sm text-fg-subtle">
            Affichage de {(page - 1) * limit + 1} à{' '}
            {Math.min(page * limit, total)} sur {total} résultats
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-muted rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(p => p - 1)}
              disabled={page === 1}
              className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-muted rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="px-4 py-2 text-sm text-fg-muted">
              Page {page} / {totalPages}
            </span>

            <button
              onClick={() => setPage(p => p + 1)}
              disabled={page === totalPages}
              className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-muted rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-muted rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
