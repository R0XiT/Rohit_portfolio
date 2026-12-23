export function SectionHeading({ index, title, description }: { index: string; title: string; description: string }) {
  return <div className="section-heading"><div className="section-index">{index}</div><div><h2>{title}</h2><p>{description}</p></div></div>;
}
