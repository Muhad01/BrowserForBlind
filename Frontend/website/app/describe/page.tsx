import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import DescribeView from './view';

export const metadata: Metadata = { title: "Describe page — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <DescribeView {...await designProps(searchParams)} />;
}
