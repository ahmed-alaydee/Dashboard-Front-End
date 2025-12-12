import { FolderKanban, Plus } from 'lucide-react';
import { Card } from '../components/Card';

export const Projects = () => {
  const projects = [
    { id: 1, name: 'Website Redesign', status: 'In Progress', progress: 65, team: 5, color: 'blue' },
    { id: 2, name: 'Mobile App Development', status: 'In Progress', progress: 40, team: 8, color: 'green' },
    { id: 3, name: 'Marketing Campaign', status: 'Planning', progress: 15, team: 3, color: 'purple' },
    { id: 4, name: 'Database Migration', status: 'Completed', progress: 100, team: 4, color: 'gray' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30';
      case 'Completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Projects</h1>
          <p className="text-secondary mt-1">Manage and track your projects</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} hoverable>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-${project.color}-100 dark:bg-${project.color}-900/30 flex items-center justify-center`}>
                <FolderKanban className={`text-${project.color}-600`} size={24} />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-primary mb-2">{project.name}</h3>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex -space-x-2">
                {Array.from({ length: Math.min(project.team, 3) }).map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white dark:border-gray-800"
                  />
                ))}
              </div>
              <span className="text-sm text-secondary">{project.team} team members</span>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-secondary">Progress</span>
                <span className="text-sm font-semibold text-primary">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`bg-${project.color}-500 h-2 rounded-full transition-all`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
