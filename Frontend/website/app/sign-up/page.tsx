import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import SignUpView from './view';

export const metadata: Metadata = { title: "Create your account — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <SignUpView {...await designProps(searchParams)} />;
}
