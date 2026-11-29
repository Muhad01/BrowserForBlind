import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import HistoryView from './view';

export const metadata: Metadata = { title: "Task history — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <HistoryView {...await designProps(searchParams)} />;
}
