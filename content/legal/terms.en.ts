import type { LegalDocument } from './types'

export const termsEn: LegalDocument = {
  title: 'Terms of Use',
  meta: [
    'DataLuminary online service',
    'Version dataluminary-legal-v2026-12-10',
    'Effective 10 December 2026',
    'Operator: LuminaryWorks',
  ],
  blocks: [
    {
      kind: 'p',
      text: 'These terms are a contract between you and LuminaryWorks (“we”, the “operator”) for DataLuminary, a data visualization and BI service. The registered address and registration number are those published in the header at https://luminaryworks.dev/legal. Contact: admin@luminaryworks.dev.',
    },
    {
      kind: 'p',
      text: 'These terms cover DataLuminary only (data sources, datasets, dashboards, large-screen displays, sharing and embedding, and AI insight features). They sit next to the LuminaryWorks Platform Terms of Service, which cover the unified account, billing and entitlement. By checking “I have read and agree” and then registering, signing in, or using the service, you accept these terms and the Privacy Policy. The box is not pre-checked.',
    },
    { kind: 'h2', id: 'service', text: '1. The service and an early product' },
    {
      kind: 'p',
      text: 'DataLuminary is provided “as is” and “as available”. It is an early-stage product. Features may change, be throttled, or be withdrawn, and we do not promise uninterrupted or error-free operation. Hosted storage and analytics are Pilot-grade, with no high-availability promise and no service-level agreement unless you have signed commercial terms with us.',
    },
    { kind: 'h2', id: 'accounts', text: '2. Accounts' },
    {
      kind: 'p',
      text: 'You sign in with a LuminaryWorks unified account. Keep your credentials confidential, give accurate information, and tell us promptly about unauthorized use. You are responsible for activity under your account and for the members you invite to your space.',
    },
    { kind: 'h2', id: 'your-data', text: '3. Your data and connections' },
    {
      kind: 'ul',
      items: [
        '“Your content” means data sources, connection settings, datasets, queries, dashboards, screens, uploads, prompts, and results you create or store in DataLuminary. You keep your rights in it. You give us only the license needed to host, process, back up, display, and transmit it to run the service for you and the people you share it with.',
        'You must have the right to connect each data source and to analyze, display, and share its data. Connect read-only accounts where you can. You are responsible for credentials you enter. They are stored encrypted, but you should rotate any credential you believe was exposed.',
        'Shared links, embeds, and public dashboards are visible to anyone with access. Check what a dashboard shows before you share it.',
        'Do not upload unlawful content, malware, or data you have no right to process, and do not use the service to probe or overload other systems.',
      ],
    },
    { kind: 'h2', id: 'results', text: '4. Analysis is not advice' },
    {
      kind: 'p',
      text: 'Charts, metrics, forecasts, and AI-generated answers depend on the data and queries behind them and can be wrong, incomplete, or out of date, including because of errors in third-party data sources. They are not investment, legal, medical, tax, safety, or other professional advice. You decide what to do with them and you validate them before relying on them for any decision.',
    },
    { kind: 'h2', id: 'ai', text: '5. AI features' },
    {
      kind: 'p',
      text: 'AI features send the prompts and the data context you choose (such as field names, sample rows, or query results) to the model provider configured for your space. Providers can include cloud model services or a provider key you supply. Do not send data you are not allowed to send to a third-party provider. AI output can be wrong or incomplete and may be similar to output given to others. Features that use AI points consume them according to the published price list.',
    },
    { kind: 'h2', id: 'plans', text: '6. Plans, AI points, and payment' },
    {
      kind: 'p',
      text: 'Paid plans (Pro and Ultra, monthly or yearly) and AI point packs are sold through the LuminaryWorks Platform hosted checkout. Prices, currency, and billing terms are those shown at checkout and set by the server catalog. Payments are handled by the LuminaryWorks Platform and its payment partners, who may act as merchant of record. Taxes may be added where required. Plans renew only as stated at checkout and extend the paid term.',
    },
    {
      kind: 'p',
      text: 'AI points are a prepaid service credit. They have no cash value, are not transferable, and unused points may expire as stated at purchase. Refunds follow the Platform Terms, the payment partner’s policy, and mandatory consumer law in your place of residence. There is no permanent free membership. Without an active paid plan or an in-window trial you can sign in, view billing history, and use public demos only.',
    },
    { kind: 'h2', id: 'demo', text: '7. Demos and templates' },
    {
      kind: 'p',
      text: 'Public demo dashboards, sample data, and templates are illustrative. Their data is fictional or sample data and must not be treated as real figures. The color, style, and layout of dashboards you build are your choice.',
    },
    { kind: 'h2', id: 'ip', text: '8. Intellectual property and open source' },
    {
      kind: 'p',
      text: 'We and our licensors keep all rights in the DataLuminary software, brand, and documentation. Open-source components are covered by their own licenses, and the DataLuminary source is offered under the license stated in its repository (Polyform Noncommercial). Using the hosted service does not grant you a commercial source license. Do not copy, resell, or reverse engineer the hosted service except as the law allows.',
    },
    { kind: 'h2', id: 'conduct', text: '9. Acceptable use' },
    {
      kind: 'ul',
      items: [
        'No attempts to bypass quotas, entitlements, or access controls, or to attack, probe, or overload the service, shared storage, or payment callbacks.',
        'No use that breaks applicable law or infringes other people’s rights, including privacy and data-protection rights of the people in your data.',
        'No resale of the hosted service to third parties without a written agreement.',
      ],
    },
    { kind: 'h2', id: 'suspension', text: '10. Suspension and termination' },
    {
      kind: 'p',
      text: 'You can stop using the service and ask to delete your account at any time. We may suspend or end access if you breach these terms, if there is a legal order, or if your use risks the service or others. After a paid term or trial ends, access to paid features stops. Your content is kept for the period stated in the Privacy Policy and the Trial and Data Deletion Policy, then deleted. Export what you need before then.',
    },
    { kind: 'h2', id: 'liability', text: '11. Disclaimer and liability' },
    {
      kind: 'p',
      text: 'To the extent the law allows, we disclaim all warranties not stated here, and we are not liable for indirect or consequential loss, lost profits, lost data, or decisions made on the basis of the service. Our total liability for any claim is limited to the amount you paid for the service in the twelve months before the claim. Nothing here limits liability that cannot be limited by law, including for intent, gross negligence, or death or personal injury, or your mandatory consumer rights.',
    },
    { kind: 'h2', id: 'law', text: '12. Changes, law, and contact' },
    {
      kind: 'p',
      text: 'We may update these terms. A material change takes effect for you after notice in the product or by email, and continued use after that means you accept it. These terms are governed by the law stated in the LuminaryWorks Platform Terms, without taking away mandatory consumer protections of your country of residence. Questions: admin@luminaryworks.dev.',
    },
  ],
}
