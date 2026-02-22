import Link from 'next/link';
import { FiCalendar, FiUser, FiArrowRight, FiFlag } from 'react-icons/fi';
import { format } from 'date-fns';
import StatusBadge from '@/components/ui/StatusBadge';
import ProgressBar from '@/components/ui/ProgressBar';
import Card from '@/components/ui/Card';

interface Project {
  id: string;
  name: string;
  description: string;
  status: string;
  progress: number;
  updatedAt: Date | string;
  manager: {
    name: string;
  };
  _count: {
    milestones: number;
    files: number;
    changeRequests: number;
  };
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/client/projects/${project.id}`}>
      <Card hoverable className="group relative overflow-hidden h-full">
        {/* Top accent stripe */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-accent opacity-80 rounded-t-xl" />

        <div className="pt-2">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-base font-bold text-text-primary flex-1 pr-3 group-hover:text-accent transition-colors leading-snug">
              {project.name}
            </h3>
            <StatusBadge status={project.status} type="project" />
          </div>

          <p className="text-sm text-text-muted mb-4 line-clamp-2 leading-relaxed">
            {project.description.length > 100
              ? project.description.slice(0, 100) + '...'
              : project.description}
          </p>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-text-muted">Progress</span>
              <span className="text-xs font-bold text-accent">{project.progress}%</span>
            </div>
            <ProgressBar progress={project.progress} showLabel={false} height="sm" />
          </div>

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-text-muted pt-3.5 border-t border-border-default">
            <div className="flex items-center gap-1.5">
              <FiUser className="w-3.5 h-3.5 text-text-disabled" />
              <span className="font-medium">{project.manager.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FiCalendar className="w-3.5 h-3.5 text-text-disabled" />
              <span>{format(new Date(project.updatedAt), 'MMM d, yyyy')}</span>
            </div>
          </div>

          {/* Counts + arrow */}
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-border-subtle">
            <div className="flex items-center gap-3 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1"><FiFlag className="w-3 h-3" /> {project._count.milestones}</span>
              <span className="text-text-disabled">&bull;</span>
              <span>{project._count.files} files</span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-bg-subtle flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
              <FiArrowRight className="w-3.5 h-3.5 text-text-disabled group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
