import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import SettingsView from './view';

export const metadata: Metadata = { title: "Settings — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <SettingsView {...await designProps(searchParams)} />;
}
