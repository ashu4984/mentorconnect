import { Providers } from './providers';
import './globals.css';

export const metadata = {
  title: {
    template: '%s | MentorConnect',
    default: 'MentorConnect - Connect with top university mentors',
  },
  description: 'Discover and connect with verified student mentors from top universities like Harvard, Stanford, and MIT. Get 1-on-1 personalized guidance for your college journey.',
  keywords: ['mentorship', 'college admissions', 'university', 'student mentors', 'SAT prep', 'college essays'],
  openGraph: {
    title: 'MentorConnect',
    description: 'Connect with mentors from top universities',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
