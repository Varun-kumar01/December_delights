'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader } from '@/components/admin/data-table';
import { getContentBlocks, updateContentBlock } from '@/app/actions/admin';
import { LoadingSpinner } from '@/components/admin/dashboard-card';
import { Save } from 'lucide-react';

interface ContentBlock {
  id: string;
  type: string;
  title: string;
  content: string;
  imageUrl?: string;
  isPublished: boolean;
}

const contentTypes = [
  'HERO',
  'ABOUT_US',
  'CONTACT_INFO',
  'FRANCHISE_INFO',
  'TERMS_CONDITIONS',
  'PRIVACY_POLICY',
];

export default function ContentPage() {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<ContentBlock>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setIsLoading(true);
    try {
      const result = await getContentBlocks();
      if (result.success) {
        setBlocks(result.data);
      }
    } catch (error) {
      console.error('Error loading content blocks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (block: ContentBlock) => {
    setEditingId(block.id);
    setEditData(block);
  };

  const handleSave = async () => {
    if (!editingId) return;

    setIsSaving(true);
    try {
      await updateContentBlock(editingId, {
        title: editData.title,
        content: editData.content,
        imageUrl: editData.imageUrl,
        isPublished: editData.isPublished,
      });
      await loadContent();
      setEditingId(null);
      setEditData({});
    } catch (error) {
      console.error('Error saving content:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Content Management"
        description="Edit website content and pages"
      />

      {/* Content Blocks */}
      <div className="space-y-6">
        {blocks.map((block) => (
          <div
            key={block.id}
            className="rounded-lg border border-gray-200 bg-white p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {block.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {block.type.replace(/_/g, ' ')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    block.isPublished
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {block.isPublished ? 'Published' : 'Draft'}
                </span>
                {editingId !== block.id && (
                  <button
                    onClick={() => handleEdit(block)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Edit
                  </button>
                )}
              </div>
            </div>

            {editingId === block.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    value={editData.title || ''}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Content
                  </label>
                  <textarea
                    value={editData.content || ''}
                    onChange={(e) =>
                      setEditData({ ...editData, content: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    rows={6}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={editData.imageUrl || ''}
                    onChange={(e) =>
                      setEditData({ ...editData, imageUrl: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`publish-${block.id}`}
                    checked={editData.isPublished || false}
                    onChange={(e) =>
                      setEditData({ ...editData, isPublished: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <label
                    htmlFor={`publish-${block.id}`}
                    className="text-sm font-medium text-gray-700"
                  >
                    Publish this content
                  </label>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:bg-gray-400"
                  >
                    <Save size={18} />
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">Content:</p>
                  <p className="mt-1 line-clamp-3 text-gray-600">
                    {block.content}
                  </p>
                </div>
                {block.imageUrl && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Image URL:
                    </p>
                    <p className="mt-1 truncate text-sm text-gray-600">
                      {block.imageUrl}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
