import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import SignInView from './view';

export const metadata: Metadata = { title: "Sign in — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <SignInView {...await designProps(searchParams)} />;
}
