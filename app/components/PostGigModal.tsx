"use client";

import { useState } from "react";

interface PostGigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (gigData: any) => void;
}

export function PostGigModal({ isOpen, onClose, onSubmit }: PostGigModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    payment: "",
    location: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      payment: parseFloat(formData.payment),
    });
    setFormData({ title: "", description: "", payment: "", location: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-slide-up">
        <div className="flex justify-between items-center mb-4">
          <h2 className="headline">Post a Gig</h2>
          <button 
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary text-xl"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="input-field w-full"
              placeholder="What do you need help with?"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="input-field w-full h-20 resize-none"
              placeholder="Describe the task in detail..."
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Payment ($)</label>
            <input
              type="number"
              value={formData.payment}
              onChange={(e) => setFormData({...formData, payment: e.target.value})}
              className="input-field w-full"
              placeholder="25"
              min="1"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="input-field w-full"
              placeholder="Downtown, 2 blocks from..."
              required
            />
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Post Gig
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
