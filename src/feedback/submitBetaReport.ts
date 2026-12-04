import {verifyBetaCode} from './betaEmailCode';
import {betaPortalProject as project,betaPortalPublishableKey as publishableKey} from '../betaPortalConfig';

export type ReportKind = 'bug' | 'feedback';
type Report = { kind: ReportKind; title: string; description: string };
type Result = 'sent' | 'signIn' | 'notApproved';

export async function submitBetaReport(email: string, code: string, report: Report): Promise<Result> {
  const headers = { apikey: publishableKey, 'Content-Type': 'application/json' };
  const token=await verifyBetaCode(email,code);
  if(!token)return 'signIn';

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
