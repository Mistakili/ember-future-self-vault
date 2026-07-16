type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="space-y-4">
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <div className="space-y-3">
        <h1 className="max-w-3xl text-balance font-serif text-4xl leading-tight tracking-normal text-foreground md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
