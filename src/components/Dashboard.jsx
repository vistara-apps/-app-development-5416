import React from 'react'
import { useApp } from '../context/AppContext'
import { Calendar, TrendingUp, BookOpen, Target } from 'lucide-react'
import TaskItem from './TaskItem'
import LearningModuleCard from './LearningModuleCard'

const Dashboard = () => {
  const { state } = useApp()
  const { tasks, learningModules, skillRoadmaps } = state

  // Get top 3 priority tasks
  const topTasks = tasks
    .filter(task => task.status !== 'completed')
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 3)

  // Get suggested learning modules
  const suggestedModules = learningModules
    .filter(module => !module.completed)
    .slice(0, 2)

  // Calculate stats
  const completedTasks = tasks.filter(task => task.status === 'completed').length
  const totalTasks = tasks.length
  const completedModules = learningModules.filter(module => module.completed).length
  const totalModules = learningModules.length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {state.user.name}!</h1>
        <p className="text-primary/20">Let's make today productive with AI-powered insights.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Today's Tasks</p>
              <p className="text-xl font-bold text-textPrimary">{topTasks.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Completion Rate</p>
              <p className="text-xl font-bold text-textPrimary">
                {totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Learning Progress</p>
              <p className="text-xl font-bold text-textPrimary">
                {completedModules}/{totalModules}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-textSecondary">Roadmap Progress</p>
              <p className="text-xl font-bold text-textPrimary">
                {skillRoadmaps[0]?.progress || 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Tasks */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-textPrimary">Priority Tasks</h2>
              <span className="text-sm text-textSecondary">AI-optimized</span>
            </div>
            <div className="space-y-3">
              {topTasks.map(task => (
                <TaskItem key={task.id} task={task} showPriority />
              ))}
              {topTasks.length === 0 && (
                <p className="text-textSecondary text-center py-4">
                  No pending tasks. Great job! 🎉
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Suggested Learning */}
        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Suggested Learning</h2>
            <div className="space-y-3">
              {suggestedModules.map(module => (
                <LearningModuleCard key={module.id} module={module} compact />
              ))}
              {suggestedModules.length === 0 && (
                <p className="text-textSecondary text-center py-4">
                  All modules completed! 🏆
                </p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card mt-4">
            <h3 className="font-semibold text-textPrimary mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn-primary text-left">
                + Add New Task
              </button>
              <button className="w-full btn-outline text-left">
                📚 Browse Learning Modules
              </button>
              <button className="w-full btn-outline text-left">
                🗺️ View Skill Roadmaps
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard