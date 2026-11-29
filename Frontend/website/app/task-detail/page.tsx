import type { Metadata } from 'next';
import { designProps, type SearchParams } from '@/lib/dc-props';
import TaskDetailView from './view';

export const metadata: Metadata = { title: "Task details — CIGHT-BROWSER" };

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <TaskDetailView {...await designProps(searchParams)} />;
}
