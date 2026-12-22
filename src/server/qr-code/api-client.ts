import { apiGet } from '@/lib/api-fetch';
import { qrCodesSchema } from './response-schemas';

export const getQrCodes = () =>
  apiGet('/api/fairteiler/qr-codes', qrCodesSchema);
