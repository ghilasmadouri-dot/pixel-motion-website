/**
 * Chemin: src/components/admin/CategoryForm.tsx
 * Composant de formulaire pour créer/modifier une catégorie
 * Version améliorée avec color picker avancé
 */

'use client';

import { useState, useEffect } from 'react';
import { X, Save, Palette } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface CategoryFormProps {
  category?: {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    color?: string;
    icon?: string;
    order: number;
    isActive: boolean;
  } | null;
  onClose: () => void;
  onSuccess: () => void;
}

// Palette de couleurs prédéfinies étendue
const PRESET_COLORS = [
  // Verts
  { name: 'Vert', value: '#10b981' },
  { name: 'Émeraude', value: '#059669' },
  { name: 'Menthe', value: '#34d399' },
  { name: 'Lime', value: '#84cc16' },
  
  // Bleus
  { name: 'Bleu', value: '#3b82f6' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Ciel', value: '#0ea5e9' },
  
  // Rouges/Roses
  { name: 'Rouge', value: '#ef4444' },
  { name: 'Rose', value: '#ec4899' },
  { name: 'Fuchsia', value: '#d946ef' },
  { name: 'Corail', value: '#f43f5e' },
  
  // Oranges/Jaunes
  { name: 'Orange', value: '#f97316' },
  { name: 'Ambre', value: '#f59e0b' },
  { name: 'Jaune', value: '#eab308' },
  { name: 'Or', value: '#ca8a04' },
  
  // Violets
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Pourpre', value: '#a855f7' },
  { name: 'Lavande', value: '#c084fc' },
  
  // Autres
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Slate', value: '#64748b' },
  { name: 'Zinc', value: '#71717a' },
];

// Icônes disponibles
const AVAILABLE_ICONS = [
  'Video',
  'Film',
  'Monitor',
  'Clapperboard',
  'Play',
  'Music',
  'Tv',
  'Radio',
  'Camera',
];

export default function CategoryForm({ category, onClose, onSuccess }: CategoryFormProps) {
  const [formData, setFormData] = useState({
    name: category?.name || '',
    description: category?.description || '',
    color: category?.color || '#10b981',
    icon: category?.icon || 'Video',
    order: category?.order || 0,
    isActive: category?.isActive ?? true,
  });

  const [customColor, setCustomColor] = useState(category?.color || '#10b981');
  const [colorMode, setColorMode] = useState<'preset' | 'custom'>('preset');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Vérifier si la couleur actuelle est dans les presets
    const isPreset = PRESET_COLORS.some(c => c.value === formData.color);
    setColorMode(isPreset ? 'preset' : 'custom');
    setCustomColor(formData.color);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const url = category
        ? `/api/categories/${category._id}`
        : '/api/categories';
      const method = category ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Une erreur est survenue');
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleColorSelect = (color: string) => {
    setFormData({ ...formData, color });
    setCustomColor(color);
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setCustomColor(newColor);
    setFormData({ ...formData, color: newColor });
  };

  const handleCustomColorInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Ajouter # si manquant
    if (value && !value.startsWith('#')) {
      value = '#' + value;
    }
    setCustomColor(value);
    // Valider le format hex avant de mettre à jour
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      setFormData({ ...formData, color: value });
    }
  };

  const getIconComponent = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className="h-5 w-5" /> : <LucideIcons.Video className="h-5 w-5" />;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
          <h2 className="text-2xl font-bold text-gray-900">
            {category ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Message d'erreur */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-2">
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Section: Informations de base */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Informations de base
            </h3>
            
            {/* Nom */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la catégorie *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                placeholder="Ex: Animation 3D"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none transition-shadow"
                placeholder="Description de la catégorie..."
              />
            </div>
          </div>

          {/* Section: Apparence */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Apparence
            </h3>

            {/* Sélecteur de couleur */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Couleur de la catégorie
              </label>

              {/* Tabs : Preset / Personnalisée */}
              <div className="flex gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setColorMode('preset')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    colorMode === 'preset'
                      ? 'bg-green-100 text-green-700 border-2 border-green-500'
                      : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
                  }`}
                >
                  Couleurs prédéfinies
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('custom')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    colorMode === 'custom'
                      ? 'bg-green-100 text-green-700 border-2 border-green-500'
                      : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
                  }`}
                >
                  Couleur personnalisée
                </button>
              </div>

              {/* Preset colors */}
              {colorMode === 'preset' && (
                <div className="grid grid-cols-8 gap-2">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => handleColorSelect(color.value)}
                      className={`aspect-square rounded-lg transition-all hover:scale-110 ${
                        formData.color === color.value
                          ? 'ring-4 ring-offset-2 ring-gray-900 scale-110'
                          : 'hover:ring-2 hover:ring-offset-1 hover:ring-gray-400'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              )}

              {/* Custom color picker */}
              {colorMode === 'custom' && (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    {/* Color picker natif */}
                    <div className="flex-shrink-0">
                      <label className="block text-xs text-gray-600 mb-2">
                        Sélecteur
                      </label>
                      <input
                        type="color"
                        value={customColor}
                        onChange={handleCustomColorChange}
                        className="h-12 w-20 rounded-lg border-2 border-gray-300 cursor-pointer"
                      />
                    </div>

                    {/* Hex input */}
                    <div className="flex-1">
                      <label className="block text-xs text-gray-600 mb-2">
                        Code hexadécimal
                      </label>
                      <input
                        type="text"
                        value={customColor}
                        onChange={handleCustomColorInput}
                        placeholder="#10b981"
                        className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-mono text-sm"
                      />
                    </div>

                    {/* Aperçu */}
                    <div className="flex-shrink-0">
                      <label className="block text-xs text-gray-600 mb-2">
                        Aperçu
                      </label>
                      <div
                        className="h-12 w-20 rounded-lg border-2 border-gray-300"
                        style={{ backgroundColor: formData.color }}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-gray-500">
                    💡 Astuce : Utilisez le sélecteur ou entrez un code hexadécimal (ex: #FF5733)
                  </p>
                </div>
              )}

              {/* Aperçu avec le nom */}
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: formData.color }}
                  />
                  <span className="font-medium text-gray-900">
                    {formData.name || 'Nom de la catégorie'}
                  </span>
                </div>
              </div>
            </div>

            {/* Icône */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Icône (Lucide React)
              </label>
              <div className="grid grid-cols-9 gap-2">
                {AVAILABLE_ICONS.map((iconName) => (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => setFormData({ ...formData, icon: iconName })}
                    className={`aspect-square flex items-center justify-center rounded-lg border-2 transition-all hover:bg-gray-50 ${
                      formData.icon === iconName
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 text-gray-600'
                    }`}
                    title={iconName}
                  >
                    {getIconComponent(iconName)}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="mt-3 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                placeholder="Ou entrez un nom d'icône Lucide"
              />
            </div>
          </div>

          {/* Section: Options */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Options
            </h3>

            {/* Ordre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ordre d'affichage
              </label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                className="w-32 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <p className="mt-2 text-sm text-gray-500">
                Les catégories seront affichées par ordre croissant
              </p>
            </div>

            {/* Statut */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="h-5 w-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                Catégorie active
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {category ? 'Mettre à jour' : 'Créer'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
