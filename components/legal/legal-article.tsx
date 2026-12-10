import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { privacyEn } from '@/content/legal/privacy.en'
import { privacyZhCN } from '@/content/legal/privacy.zh-CN'
import { termsEn } from '@/content/legal/terms.en'
import { termsZhCN } from '@/content/legal/terms.zh-CN'
import type { LegalDocument } from '@/content/legal/types'
import type { Locale } from '@/i18n/routing'

export type LegalKind = 'terms' | 'privacy'

/** Full text exists in English and Simplified Chinese; zh-TW reads zh-CN, the rest read English. */
function documentFor(kind: LegalKind, locale: Locale): { doc: LegalDocument; translated: boolean } {
  if (locale === 'zh-CN' || locale === 'zh-TW') {
    return { doc: kind === 'terms' ? termsZhCN : privacyZhCN, translated: locale === 'zh-CN' }
  }
  return { doc: kind === 'terms' ? termsEn : privacyEn, translated: locale === 'en' }
}

export async function LegalArticle({ kind, locale }: { kind: LegalKind; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'legal' })
  const { doc, translated } = documentFor(kind, locale)
  const prefix = locale === 'en' ? '' : `/${locale}`
  const otherKind: LegalKind = kind === 'terms' ? 'privacy' : 'terms'

  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-10 leading-relaxed text-slate-300">
      <p className="mb-2 text-sm">
        <Link href={`${prefix}/`} className="text-cyan hover:underline">
          {t('back')}
        </Link>
        <span className="text-slate-500"> · </span>
        <Link
          href={`${prefix}/legal/${otherKind}/`}
          className="text-cyan hover:underline"
        >
          {t(otherKind)}
        </Link>
      </p>
      <h1 className="mb-2 mt-3 text-3xl font-bold text-white">{doc.title}</h1>
      <p className="mt-0 text-sm text-slate-400">{doc.meta.join(' · ')}</p>
      {translated ? null : (
        <p className="mt-4 rounded-lg bg-slate-800/60 px-3 py-2 text-sm">{t('langNotice')}</p>
      )}
      {doc.blocks.map((block, index) => {
        const key = `${block.kind}-${index}`
        if (block.kind === 'h2') {
          return (
            <h2 id={block.id} key={key} className="mb-2 mt-8 text-xl font-semibold text-white">
              {block.text}
            </h2>
          )
        }
        if (block.kind === 'ul') {
          return (
            <ul key={key} className="my-2 list-disc space-y-1.5 pl-6">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )
        }
        return (
          <p key={key} className="my-3">
            {block.text}
          </p>
        )
      })}
    </main>
  )
}
