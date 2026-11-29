import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import ConfirmView from './view';

export const metadata: Metadata = { title: "Confirm a sensitive action — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <ConfirmView {...await designProps(searchParams)} />;
}
