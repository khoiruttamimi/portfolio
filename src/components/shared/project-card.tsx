import { GitFork, Globe } from 'lucide-react';
import Image from 'next/image';
import { ProjectIllustration } from '@/components/shared/project-illustration';
import type { ProjectSummary } from '@/data/portfolio';

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const { id, title, category, role, description, technologies, thumbnail, repository, liveApp } = project;
  const titleId = `project-${id}`;
  const demoLogin = liveApp?.demoLogin;

  return (
    <article className="project-card featured-project-card" aria-labelledby={titleId} tabIndex={-1}>
      {thumbnail ? (
        <Image
          src={thumbnail.src}
          alt={thumbnail.alt}
          width={thumbnail.width}
          height={thumbnail.height}
          sizes="(min-width: 75rem) 23.25rem, (min-width: 40rem) calc(50vw - 2rem), calc(100vw - 3rem)"
          className="h-auto w-full border-b border-[var(--border)]"
        />
      ) : (
        <ProjectIllustration projectId={id} />
      )}
      <div className="project-body featured-project-body">
        <div className="eyebrow mb-2">
          {category}
          {role && <span className="text-muted"> · {role}</span>}
        </div>
        <h3 id={titleId}>{title}</h3>
        {description && <p className="text-sm">{description}</p>}
        <ul aria-label="Tech stack" role="list" className="flex flex-wrap gap-1.5">
          {technologies.map((technology) => <li key={technology} className="tag">{technology}</li>)}
        </ul>
        {(repository || liveApp) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {repository && (
              <a className="button button-secondary min-h-9 gap-1.5 px-3 text-sm" href={repository}>
                <GitFork size={16} className="shrink-0" aria-hidden="true" />
                GitHub Repo<span className="sr-only"> for {title}</span>
              </a>
            )}
            {liveApp && (
              <a
                className="button button-secondary min-h-9 gap-1.5 px-3 text-sm"
                href={liveApp.url}
                target={liveApp.opensInNewTab ? '_blank' : undefined}
                rel={liveApp.opensInNewTab ? 'noopener noreferrer' : undefined}
              >
                <Globe size={16} className="shrink-0" aria-hidden="true" />
                {liveApp.label}
                <span className="sr-only"> for {title}{liveApp.opensInNewTab && ' (opens in a new tab)'}</span>
              </a>
            )}
          </div>
        )}
        {demoLogin && (
          <div className="mt-3 rounded-lg border border-[var(--border)] p-3 text-sm">
            <p className="font-semibold">Demo login</p>
            <dl className="mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
              <dt className="text-muted">Email</dt>
              <dd className="break-all font-mono">{demoLogin.email}</dd>
              <dt className="text-muted">Password</dt>
              <dd className="break-all font-mono">{demoLogin.password}</dd>
            </dl>
          </div>
        )}
      </div>
    </article>
  );
}
