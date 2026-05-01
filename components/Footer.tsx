type Props = {
  className?: string;
};

export default function Footer({ className }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className={className}>
      <span>© {year} AgentClinic</span>
    </footer>
  );
}
