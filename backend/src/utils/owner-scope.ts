/**
 * Pure owner-scope policy, kept free of DB imports so it is unit-testable.
 *
 * When the drama service key is configured, every data request must carry the
 * owner id that the Next.js proxy resolved. Without it the backend cannot tell
 * which tenant the caller is acting for, so it must refuse instead of returning
 * every tenant's rows (the previous behaviour).
 */
export type OwnerScopeDecision =
  | { ok: true }
  | { ok: false; status: number; code: 'OWNER_REQUIRED'; message: string }

export function decideOwnerScope(
  serviceAuthEnabled: boolean,
  ownerUserId: string | null | undefined,
): OwnerScopeDecision {
  if (!serviceAuthEnabled) return { ok: true }
  const owner = String(ownerUserId || '').trim()
  if (owner) return { ok: true }
  return {
    ok: false,
    status: 400,
    code: 'OWNER_REQUIRED',
    message: '缺少租戶識別 (X-Drama-Owner-User-Id)',
  }
}
