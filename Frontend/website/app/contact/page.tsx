import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import ContactView from './view';

export const metadata: Metadata = { title: "Contact us — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <ContactView {...await designProps(searchParams)} />;
}
