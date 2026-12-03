import { useParams, useSearchParams } from 'react-router-dom';
import { PrefixKey, displayName, parseSeats, toPrefixKey } from './invitation';

export interface Guest {
  prefix: PrefixKey;
  name: string;
  display: string;
}

/**
 * Reads the personalised guest from the URL.
 * New links:  /Sanjaya?prefix=mr&seats=2
 * Old links:  /?prefix=mr&guest=Sanjaya&seats=2
 */
export function useGuest(): { guest: Guest | null; reservedSeats: number | null } {
  const params = useParams();
  const [search] = useSearchParams();

  const name = (params.guest ?? search.get('guest') ?? '').trim();
  const prefix = toPrefixKey(search.get('prefix')) ?? 'dear';

  return {
    guest: name ? { prefix, name, display: displayName(prefix, name) } : null,
    reservedSeats: parseSeats(search.get('seats')),
  };
}
