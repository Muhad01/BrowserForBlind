import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import DashboardView from './view';

export const metadata: Metadata = { title: "Assistant — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <DashboardView {...await designProps(searchParams)} />;
}
