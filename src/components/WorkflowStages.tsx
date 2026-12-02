import type { ComponentChildren } from 'preact';

export function WorkflowStages({ count, children }: { count: 2 | 3; children: ComponentChildren }) {
  return <div class={`workflow workflow-${count}`} data-stage-count={count}>{children}</div>;
}

export function WorkflowStage({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ComponentChildren;
}) {
  return (
    <section class="workflow-stage" data-stage={step} aria-labelledby={`workflow-stage-${step}`}>
      <h2 class="workflow-stage-title" id={`workflow-stage-${step}`}>
        <span aria-hidden="true">{String(step).padStart(2, '0')}</span>
        {title}
      </h2>
      <div class="workflow-stage-body">{children}</div>
    </section>
  );
}
