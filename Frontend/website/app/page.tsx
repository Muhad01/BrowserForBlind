import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import MainView from './view';

export const metadata: Metadata = { title: "CIGHT-BROWSER — Tell the web what you need" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <MainView {...await designProps(searchParams)} />;
}
