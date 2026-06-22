'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminFetch } from '@/lib/adminAuth';
import { useAdminAuthGuard } from '@/lib/useAdminAuthGuard';

export default function AdminProductDetailPage({ params }: { params: { id: string } }) {
  useAdminAuthGuard();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [showOnHomepage, setShowOnHomepage] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await adminFetch(`/api/admin/products/${params.id}`);
        const result = await response.json();
        setProduct(result.data || result);
        setName(result.data?.name || result.name || '');
        setPrice(String(result.data?.price ?? result.price ?? ''));
        setShowOnHomepage(result.data?.show_on_homepage ?? result.show_on_homepage ?? false);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [params.id]);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const response = await adminFetch(`/api/admin/products/${params.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          name,
          price: parseFloat(price),
          show_on_homepage: showOnHomepage,
        }),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage('Product updated successfully.');
      } else {
        setMessage(result.message || 'Unable to update product.');
      }
    } catch (error) {
      setMessage('Unable to update product.');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-slate-500">Loading product details…</div>;
  }

  if (!product) {
    return <div className="text-red-600">Product not found.</div>;
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white px-8 py-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Edit product</h1>
        <p className="mt-2 text-sm text-slate-600">
          Update product details and homepage visibility.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-3xl border border-slate-200 bg-white px-8 py-8 shadow-sm"
      >
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-700"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Price</span>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-700"
            required
          />
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={showOnHomepage}
            onChange={(e) => setShowOnHomepage(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
          />
          <span className="text-sm font-medium text-slate-700">Show on homepage</span>
        </label>

        {message && <p className="text-sm text-slate-700">{message}</p>}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/products')}
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
          >
            Back to products
          </button>
        </div>
      </form>
    </div>
  );
}
