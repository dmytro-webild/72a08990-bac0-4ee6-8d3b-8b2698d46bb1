export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/shipping-policy', label: 'Shipping Policy', pageFile: 'ShippingPolicyPage' },
  { path: '/refund-policy', label: 'Refund Policy', pageFile: 'RefundPolicyPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
