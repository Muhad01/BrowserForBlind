import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import InterventionView from './view';

export const metadata: Metadata = { title: "Your help is needed — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <InterventionView {...await designProps(searchParams)} />;
}
