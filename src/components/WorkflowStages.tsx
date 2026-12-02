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
    <section class="workflow-stage" data-stage={step} aria-label={title}>
      <div class="workflow-stage-body">{children}</div>
    </section>
  );
}
