import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Admin Login | Meetech Solution's",
  description: "Sign in to access the Meetech Solution's admin panel",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
