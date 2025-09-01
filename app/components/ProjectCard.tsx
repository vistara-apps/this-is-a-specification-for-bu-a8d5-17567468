"use client";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    skills: string[];
    creator: string;
    timeAgo: string;
    membersCount: number;
  };
  onJoin: (projectId: string) => void;
}

export function ProjectCard({ project, onJoin }: ProjectCardProps) {
  return (
    <div className="card mb-4 animate-slide-up">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="headline text-text-primary mb-1">{project.title}</h3>
          <p className="caption text-text-secondary">by {project.creator} • {project.timeAgo}</p>
        </div>
        <div className="text-accent font-medium text-sm">{project.membersCount} members</div>
      </div>
      
      <p className="body text-text-primary mb-3">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.skills.map((skill, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-accent/10 text-accent rounded-sm text-xs font-medium"
          >
            {skill}
          </span>
        ))}
      </div>
      
      <div className="flex justify-end">
        <button 
          onClick={() => onJoin(project.id)}
          className="btn-outline"
        >
          Join Project
        </button>
      </div>
    </div>
  );
}
