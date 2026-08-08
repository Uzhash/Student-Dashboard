export default function StatCard(props: {
  title: string;
  value: string;
  subtitle?: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="text-sm text-zinc-300">{props.title}</div>
      <div className="mt-2 text-3xl font-semibold tracking-tight text-white">{props.value}</div>
      {props.subtitle ? <div className="mt-1 text-xs text-zinc-400">{props.subtitle}</div> : null}
    </div>
  );
}

