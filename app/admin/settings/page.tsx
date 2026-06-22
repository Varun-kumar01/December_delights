'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader } from '@/components/admin/data-table';
import { getSettings, updateSettings } from '@/app/actions/admin';
import { LoadingSpinner } from '@/components/admin/dashboard-card';
import { Save } from 'lucide-react';

interface Settings {
  id: string;
  siteName: string;
  contactEmail: string;
  contactPhone: string;
  logoUrl?: string;
  siteUrl?: string;
  maintenanceMode: boolean;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<Settings | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setIsLoading(true);
    try {
      const result = await getSettings();
      if (result.success) {
        setSettings(result.data);
        setFormData(result.data);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    setIsSaving(true);
    setSaveSuccess(false);
    try {
      await updateSettings({
        siteName: formData.siteName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        logoUrl: formData.logoUrl,
        siteUrl: formData.siteUrl,
        maintenanceMode: formData.maintenanceMode,
      });
      setSaveSuccess(true);
      await loadSettings();
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !formData) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Settings"
        description="Configure site settings and preferences"
      />

      {/* Success Message */}
      {saveSuccess && (
        <div className="rounded-lg bg-green-50 p-4 text-green-800">
          Settings saved successfully!
        </div>
      )}

      {/* General Settings */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h3 className="mb-6 text-lg font-semibold text-gray-900">
          General Settings
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Site Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Site Name
            </label>
            <input
              type="text"
              value={formData.siteName}
              onChange={(e) =>
                setFormData({ ...formData, siteName: e.target.value })
              }
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Contact Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Contact Email
            </label>
            <input
              type="email"
              required
              value={formData.contactEmail}
              onChange={(e) =>
                setFormData({ ...formData, contactEmail: e.target.value })
              }
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            <p className="mt-1 text-xs text-gray-500">
              Used for customer inquiries and notifications
            </p>
          </div>

          {/* Contact Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Contact Phone
            </label>
            <input
              type="tel"
              required
              value={formData.contactPhone}
              onChange={(e) =>
                setFormData({ ...formData, contactPhone: e.target.value })
              }
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Logo URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Logo URL
            </label>
            <input
              type="url"
              value={formData.logoUrl || ''}
              onChange={(e) =>
                setFormData({ ...formData, logoUrl: e.target.value })
              }
              placeholder="https://example.com/logo.png"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Site URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Site URL
            </label>
            <input
              type="url"
              value={formData.siteUrl || ''}
              onChange={(e) =>
                setFormData({ ...formData, siteUrl: e.target.value })
              }
              placeholder="https://example.com"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Maintenance Mode */}
          <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="maintenance-mode"
                checked={formData.maintenanceMode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maintenanceMode: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-gray-300"
              />
              <div className="flex-1">
                <label
                  htmlFor="maintenance-mode"
                  className="font-medium text-gray-900"
                >
                  Maintenance Mode
                </label>
                <p className="text-sm text-gray-600">
                  When enabled, the site will show a maintenance page to visitors
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
            >
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <h3 className="mb-4 text-lg font-semibold text-red-900">Danger Zone</h3>
        <p className="mb-4 text-sm text-red-800">
          These actions are irreversible. Please proceed with caution.
        </p>
        <button
          disabled
          className="rounded-lg bg-red-600 px-4 py-2 text-white opacity-50 cursor-not-allowed"
        >
          Clear All Cache
        </button>
      </div>
    </div>
  );
}
