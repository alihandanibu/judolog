import { Link, type Href } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';

type HeaderLinkProps = {
  label: string;
  href: Href;
};

export default function HeaderLink({ label, href }: HeaderLinkProps) {
  const theme = useTheme();

  return (
    <Link
      href={href}
      style={{ color: theme.primary, padding: 12, fontSize: 16, fontWeight: '600' }}
    >
      {label}
    </Link>
  );
}
