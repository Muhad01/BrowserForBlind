import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import SessionsView from './view';

export const metadata: Metadata = { title: "Browser sessions — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <SessionsView {...await designProps(searchParams)} />;
}
