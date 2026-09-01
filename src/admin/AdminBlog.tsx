import React, { useState, useEffect } from 'react';
import api from '../api';
import { BlogPost } from '../types';
import { Plus, Edit2, Trash2, X, BookOpen, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminBlog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPost | null | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Market Trends');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [author, setAuthor] = useState('Luxury Dubai Estate Research');
  const [readTime, setReadTime] = useState('5 min read');
  const [loading, setLoading] = useState(false);

  const getAuthorName = (authorVal: any): string => {
    if (typeof authorVal === 'object' && authorVal !== null) {
      return authorVal.name || 'Luxury Dubai Estate Research';
    }
    return typeof authorVal === 'string' && authorVal ? authorVal : 'Luxury Dubai Estate Research';
  };

  const fetchPosts = async () => {
    try {
      const res = await api.get('/blog');
      setPosts(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const openForm = (post?: BlogPost | null) => {
    if (post) {
      setEditingPost(post);
      setTitle(post.title);
      setSlug(post.slug);
      setCategory(post.category);
      setExcerpt(post.excerpt);
      setContent(post.content);
      setCoverImage(post.coverImage);
      setAuthor(getAuthorName(post.author));
      setReadTime(post.readTime);
    } else {
      setEditingPost(null);
      setTitle('');
      setSlug('');
      setCategory('Market Trends');
      setExcerpt('');
      setContent('');
      setCoverImage('');
      setAuthor('Luxury Dubai Estate Research');
      setReadTime('5 min read');
    }
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingPost) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) return;

    setLoading(true);
    try {
      const payload = {
        title,
        slug,
        category,
        excerpt,
        content,
        coverImage: coverImage || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
        author,
        readTime
      };

      if (editingPost?.id) {
        await api.put(`/blog/${editingPost.id}`, payload);
        toast.success('Article updated');
      } else {
        await api.post('/blog', payload);
        toast.success('Article published');
      }

      fetchPosts();
      setEditingPost(undefined);
    } catch (err: any) {
      toast.error('Failed to save article');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await api.delete(`/blog/${id}`);
      toast.success('Article deleted');
      fetchPosts();
    } catch (err) {
      toast.error('Failed to delete article');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#8C6D3F] uppercase tracking-widest">
            Content & SEO
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
            Blog & Insights Management
          </h1>
        </div>

        <button
          onClick={() => openForm(null)}
          className="py-2.5 px-4 rounded-xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      <div className="bg-white border border-[#E8E4DC] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F5] text-[#52525B] uppercase text-[10px] tracking-wider border-b border-[#E8E4DC]">
              <tr>
                <th className="p-4">Article</th>
                <th className="p-4">Category</th>
                <th className="p-4">Author</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC] text-[#52525B]">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF9F5]/70 transition">
                  <td className="p-4">
                    <strong className="text-[#18181B] block font-medium line-clamp-1">{p.title}</strong>
                    <span className="text-[10px] text-[#52525B]">{p.readTime}</span>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded bg-[#FAF9F5] text-[#8C6D3F] border border-[#E8E4DC] text-[10px] font-bold">
                      {p.category}
                    </span>
                  </td>
                  <td className="p-4 text-[#18181B]">{getAuthorName(p.author)}</td>
                  <td className="p-4 text-[#52525B]">{p.publishedAt}</td>
                  <td className="p-4 text-right space-x-2">
                    <a
                      href={`/blog/${p.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#52525B] border border-[#E8E4DC] inline-flex items-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => openForm(p)}
                      className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#8C6D3F] border border-[#E8E4DC] transition cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {editingPost !== undefined && (
        <div className="fixed inset-0 z-50 bg-[#18181B]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-white border border-[#E8E4DC] rounded-3xl p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#E8E4DC] pb-3">
              <h3 className="text-lg font-bold text-[#18181B] font-['Bodoni_Moda',serif]">
                {editingPost ? 'Edit Article' : 'Write New Article'}
              </h3>
              <button
                onClick={() => setEditingPost(undefined)}
                className="w-7 h-7 rounded-full bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#18181B] border border-[#E8E4DC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs text-[#52525B]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                  >
                    <option value="Market Trends">Market Trends</option>
                    <option value="Investment Guide">Investment Guide</option>
                    <option value="Golden Visa">Golden Visa</option>
                    <option value="Off-Plan Advice">Off-Plan Advice</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#18181B] mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Cover Image URL *</label>
                <input
                  type="url"
                  required
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Short Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#18181B] mb-1">Article Content * (Paragraphs separated by empty line)</label>
                <textarea
                  rows={8}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-2.5 text-[#18181B] outline-none font-mono text-[11px] focus:border-[#C5A880]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8E4DC]">
                <button
                  type="button"
                  onClick={() => setEditingPost(undefined)}
                  className="py-2 px-4 bg-[#FAF9F5] hover:bg-[#F7F3EB] text-[#52525B] border border-[#E8E4DC] rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2 px-6 gold-gradient-btn text-white rounded-xl font-bold uppercase cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
