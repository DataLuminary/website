import type { LegalDocument } from './types'

export const privacyEn: LegalDocument = {
  title: 'Privacy Policy',
  meta: [
    'DataLuminary online service',
    'Version dataluminary-legal-v2026-12-10',
    'Effective 10 December 2026',
    'Operator: LuminaryWorks',
  ],
  blocks: [
    {
      kind: 'p',
      text: 'This policy explains how LuminaryWorks (“we”) handles personal data when you use DataLuminary. It complements the LuminaryWorks Platform Privacy Policy, which covers the unified account, billing, and entitlement. Contact: admin@luminaryworks.dev.',
    },
    { kind: 'h2', id: 'data', text: '1. What we handle' },
    {
      kind: 'ul',
      items: [
        'Account data: identifier, email or login name, display name, and sign-in method, provided by the LuminaryWorks unified account service.',
        'Content you create: data source and connection settings, datasets, queries, dashboards, uploaded files, prompts and AI conversations, and sharing settings.',
        'Data from your sources: when you run a query, results pass through our service to be shown to you. We keep query results in cache or logs only as needed to run the product.',
        'Usage and device data: sign-in time, IP address, browser and device type, quotas, errors, and security logs.',
        'Billing data: plan, order, and payment status. Card and wallet details are handled by our payment partners, not by DataLuminary.',
      ],
    },
    { kind: 'h2', id: 'use', text: '2. Why we use it' },
    {
      kind: 'ul',
      items: [
        'To provide, secure, and support the service, including authentication, permissions, and quotas.',
        'To process orders, plans, and AI points, and to prevent fraud and abuse.',
        'To improve reliability and fix defects using aggregated or diagnostic data.',
        'To meet legal duties. We do not sell your personal data, and we do not use your content to train our own models.',
      ],
    },
    { kind: 'h2', id: 'ai', text: '3. AI processing' },
    {
      kind: 'p',
      text: 'When you use an AI feature, the prompt and the data context you choose are sent to the model provider configured for your space, such as a cloud model service or a provider key you supplied. That provider processes it under its own terms. We do not host large language models for the service at this stage. Do not send data you are not permitted to share with such providers.',
    },
    { kind: 'h2', id: 'sharing', text: '4. Who receives data' },
    {
      kind: 'ul',
      items: [
        'LuminaryWorks Platform services (identity, billing and entitlement, notifications).',
        'Infrastructure and hosting providers that run the service.',
        'Payment partners that process payments and may act as merchant of record, such as Creem.',
        'AI model providers, only when you use AI features.',
        'Authorities when the law requires it, and a successor if the business is transferred, with notice to you.',
        'People you choose: members of your space and anyone who opens a link or embed you share.',
      ],
    },
    { kind: 'h2', id: 'transfers', text: '5. Where data is processed' },
    {
      kind: 'p',
      text: 'The hosted service runs on infrastructure operated for LuminaryWorks, and our providers may process data in other countries. Where the law requires, we use safeguards for cross-border transfers. Private deployments run in an environment you control.',
    },
    { kind: 'h2', id: 'retention', text: '6. Retention and deletion' },
    {
      kind: 'p',
      text: 'We keep account and content data while your account is active. After a trial or paid term ends, or after you ask to delete your account, content is deleted within the period stated in the Trial and Data Deletion Policy, except data we must keep for law, tax, security, or dispute reasons. Backups are overwritten on their normal cycle.',
    },
    { kind: 'h2', id: 'security', text: '7. Security' },
    {
      kind: 'p',
      text: 'Connection credentials are stored encrypted, access is controlled by roles and permissions, and traffic uses TLS. No system is perfectly secure. Tell us at admin@luminaryworks.dev if you find a vulnerability.',
    },
    { kind: 'h2', id: 'rights', text: '8. Your rights' },
    {
      kind: 'p',
      text: 'Depending on where you live, you may have the right to access, correct, delete, export, or restrict use of your personal data, to object to processing, to withdraw consent, and to complain to your data-protection authority. Write to admin@luminaryworks.dev and we will answer within the time the law sets. If you put other people’s personal data into DataLuminary, you are responsible for having a lawful basis for it.',
    },
    { kind: 'h2', id: 'cookies', text: '9. Cookies and local storage' },
    {
      kind: 'p',
      text: 'We use cookies and browser storage for sign-in, language and interface preferences, and security. We do not use them for third-party advertising.',
    },
    { kind: 'h2', id: 'children', text: '10. Children' },
    {
      kind: 'p',
      text: 'DataLuminary is a business tool and is not directed to children under 16. If you believe a child gave us personal data, contact us and we will delete it.',
    },
    { kind: 'h2', id: 'changes', text: '11. Changes' },
    {
      kind: 'p',
      text: 'We may update this policy. A material change takes effect for you after notice in the product or by email.',
    },
  ],
}
