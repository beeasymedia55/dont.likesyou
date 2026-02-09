import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Article } from '../types';

interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (post: Omit<Article, 'id' | 'date' | 'avatar'> & { id?: string }) => void;
  editPost?: Article | null;
}

export const PostModal: React.FC<PostModalProps> = ({ isOpen, onClose, onSubmit, editPost }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Technology',
    excerpt: '',
    author: '',
    image: '',
  });

  useEffect(() => {
    if (editPost) {
      setFormData({
        title: editPost.title,
        category: editPost.category,
        excerpt: editPost.excerpt,
        author: editPost.author,
        image: editPost.image,
      });
    } else {
      setFormData({
        title: '',
        category: 'Technology',
        excerpt: '',
        author: '',
        image: '',
      });
    }
  }, [editPost, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: editPost?.id,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              {editPost ? 'Edit Article' : 'Create New Article'}
            </h2>
            <button onClick={onClose} className="rounded-full p-2 hover:bg-gray-100">
              <X className="h-6 w-6 text-gray-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-semibold text-gray-700">Title</label>
              <input 
                required
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                placeholder="Article title"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                >
                  <option>Technology</option>
                  <option>Design</option>
                  <option>Development</option>
                  <option>AI</option>
                  <option>Business</option>
                  <option>Lifestyle</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Author Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                  placeholder="Your name"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-gray-700">Image URL</label>
              <input 
                required
                type="url" 
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-gray-700">Excerpt</label>
              <textarea 
                required
                rows={3}
                value={formData.excerpt}
                onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                placeholder="Short description of the article..."
              />
            </div>

            <button 
              type="submit" 
              className="w-full rounded-xl bg-emerald-600 py-4 text-base font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-500"
            >
              {editPost ? 'Save Changes' : 'Publish Article'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
