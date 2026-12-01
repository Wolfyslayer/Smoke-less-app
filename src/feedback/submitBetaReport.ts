// The same public project and row-level permissions used by the beta portal.
const project = 'https://twbwxvtazortlxzxdvtt.supabase.co';
const publishableKey = 'sb_publishable_oJgeQX7oAbsrK3v71KKEsQ_wlHrOHtz';

export type ReportKind = 'bug' | 'feedback';
type Report = { kind: ReportKind; title: string; description: string };
type Result = 'sent' | 'signIn' | 'notApproved';

export async function submitBetaReport(email: string, password: string, report: Report): Promise<Result> {
  const headers = { apikey: publishableKey, 'Content-Type': 'application/json' };
  const signIn = await fetch(project + '/auth/v1/token?grant_type=password', {
    method: 'POST', headers, body: JSON.stringify({ email, password }),
  });
  if ([400, 401, 403, 422].includes(signIn.status)) return 'signIn';
  if (!signIn.ok) throw Error('Beta authentication unavailable');
  const { access_token: token } = await signIn.json();
  if (typeof token !== 'string' || !token) throw Error('Missing beta access token');

  const response = await fetch(project + '/rest/v1/beta_reports', {
    method: 'POST',
    headers: { ...headers, Authorization: 'Bearer ' + token, Prefer: 'return=minimal' },
    body: JSON.stringify(report),
  });
  if (response.status === 401) return 'signIn';
  if (response.status === 403) return 'notApproved';
  if (!response.ok) throw Error('Beta report submission failed');
  return 'sent';
}
