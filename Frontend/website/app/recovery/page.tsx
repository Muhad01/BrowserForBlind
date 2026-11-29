import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import RecoveryView from './view';

export const metadata: Metadata = { title: "Reset your password — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <RecoveryView {...await designProps(searchParams)} />;
}
