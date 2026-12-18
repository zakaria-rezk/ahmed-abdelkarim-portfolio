import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
  src: './fonts/Inter.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-inter',
  fallback: ['system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

const mono = localFont({
  src: './fonts/JetBrainsMono.woff2',
  weight: '100 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
  adjustFontFallback: false,
});

const SITE = process.env.SITE_URL || 'https://ahmed-abdelkarim-portfolio.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE),
  title: 'Ahmed Abdelkarim Fadel — System Administrator',
  description:
    'System administrator in Egypt. VMware ESXi hosts, automated Veeam and Acronis backups, Sophos firewalls and Cisco CUCM across a live site of 300+ users. RHCSA and HCCDA certified.',
  keywords: [
    'Ahmed Abdelkarim Fadel',
    'system administrator',
    'IT specialist',
    'VMware ESXi',
    'Veeam',
    'Sophos',
    'RHCSA',
    'Egypt',
    'Hurghada',
  ],
  authors: [{ name: 'Ahmed Abdelkarim Fadel' }],
  creator: 'Ahmed Abdelkarim Fadel',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Ahmed Abdelkarim Fadel',
    title: 'Ahmed Abdelkarim Fadel — System Administrator',
    description:
      'VMware ESXi, Veeam and Acronis backups, Sophos firewalls and 300+ users across a live site. RHCSA and HCCDA certified.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Ahmed Abdelkarim Fadel, System Administrator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmed Abdelkarim Fadel — System Administrator',
    description: 'VMware ESXi, Veeam and Acronis backups, Sophos firewalls and 300+ users across a live site.',
    images: ['/og.png'],
  },
};

export const viewport = {
  themeColor: '#080b0f',
  width: 'device-width',
  initialScale: 1,
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ahmed Abdelkarim Fadel',
  jobTitle: 'System Administrator',
  description:
    'IT specialist administering VMware ESXi hosts, Veeam and Acronis backups, Sophos firewalls and Cisco CUCM for 300+ users.',
  email: 'mailto:ahmedabdelkarim252001@gmail.com',
  telephone: '+201022953963',
  url: SITE,
  address: { '@type': 'PostalAddress', addressCountry: 'EG' },
  worksFor: { '@type': 'Organization', name: 'Seldar Holding' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Qena University' },
  sameAs: ['https://linkedin.com/in/a7med-abdelkarim'],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'Red Hat Certified System Administrator (RHCSA)' },
    { '@type': 'EducationalOccupationalCredential', name: 'Huawei Certified Cloud Developer – Tech Essentials (HCCDA)' },
  ],
  knowsAbout: [
    'Red Hat Enterprise Linux',
    'Windows Server',
    'VMware vSphere',
    'Veeam Backup & Replication',
    'Acronis',
    'Sophos Firewall',
    'Cisco CUCM',
    'Docker',
    'Kubernetes',
    'Terraform',
    'Ansible',
    'AWS',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
