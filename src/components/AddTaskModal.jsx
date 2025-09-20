import React, { useState } from 'react'
import { X, Plus, Link } from 'lucide-react'

const AddTaskModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Default to 1 week
    skills: [],
    contextualLinks: []
  })
  const [newSkill, setNewSkill] = useState('')
  const [newLink, setNewLink] = useState({ title: '', url: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // AI-powered priority calculation (simplified)
    const calculatePriority = () => {
      let score = 50 // Base score
      
      // Urgency based on due date
      const daysUntilDue = (formData.dueDate - new Date()) / (1000 * 60 * 60 * 24)
      if (daysUntilDue <= 1) score += 40
      else if (daysUntilDue <= 3) score += 30
      else if (daysUntilDue <= 7) score += 20
      else score += 10
      
      // Importance based on keywords
      const importantKeywords = ['urgent', 'critical', 'important', 'deadline', 'project']
      const hasImportantKeyword = importantKeywords.some(keyword =>
        formData.title.toLowerCase().includes(keyword) ||
        formData.description.toLowerCase().includes(keyword)
      )
      if (hasImportantKeyword) score += 20
      
      return Math.min(100, Math.max(10, score))
    }

    const taskData = {
      ...formData,
      priorityScore: calculatePriority(),
      status: 'pending',
      createdAt: new Date()
    }

    onAdd(taskData)
  }

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }))
      setNewSkill('')
    }
  }

  const removeSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }))
  }

  const addLink = () => {
    if (newLink.title.trim() && newLink.url.trim()) {
      setFormData(prev => ({
        ...prev,
        contextualLinks: [...prev.contextualLinks, { ...newLink, id: Date.now().toString() }]
      }))
      setNewLink({ title: '', url: '' })
    }
  }

  const removeLink = (linkToRemove) => {
    setFormData(prev => ({
      ...prev,
      contextualLinks: prev.contextualLinks.filter(link => link.id !== linkToRemove.id)
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-textPrimary">Add New Task</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Task Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full input-default"
              placeholder="Enter task title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full input-default resize-none"
              rows="3"
              placeholder="Describe your task"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={formData.dueDate.toISOString().split('T')[0]}
              onChange={(e) => setFormData(prev => ({ ...prev, dueDate: new Date(e.target.value) }))}
              className="w-full input-default"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Skills
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 input-default"
                placeholder="Add a skill"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <button
                type="button"
                onClick={addSkill}
                className="btn-outline px-3"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.skills.map(skill => (
                <span
                  key={skill}
                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center space-x-1"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Contextual Links
            </label>
            <div className="space-y-2 mb-2">
              <input
                type="text"
                value={newLink.title}
                onChange={(e) => setNewLink(prev => ({ ...prev, title: e.target.value }))}
                className="w-full input-default"
                placeholder="Link title"
              />
              <div className="flex space-x-2">
                <input
                  type="url"
                  value={newLink.url}
                  onChange={(e) => setNewLink(prev => ({ ...prev, url: e.target.value }))}
                  className="flex-1 input-default"
                  placeholder="https://..."
                />
                <button
                  type="button"
                  onClick={addLink}
                  className="btn-outline px-3"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {formData.contextualLinks.map(link => (
                <div key={link.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Link className="w-4 h-4 text-textSecondary" />
                    <span className="text-sm">{link.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLink(link)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTaskModal