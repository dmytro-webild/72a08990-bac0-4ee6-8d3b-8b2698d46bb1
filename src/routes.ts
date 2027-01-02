export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/shipping-policy', label: 'Shipping Policy', pageFile: 'ShippingPolicyPage' },
  { path: '/refund-policy', label: 'Refund Policy', pageFile: 'RefundPolicyPage' },
  { path: '/privacy-policy', label: 'Privacy Policy', pageFile: 'PrivacyPolicyPage' },
  { path: '/terms-of-service', label: 'Terms of Service', pageFile: 'TermsOfServicePage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
