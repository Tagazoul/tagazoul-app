// app/page.tsx

import Header from '@/components/Header';
import TabContainer from '@/components/TabContainer';
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bonjour',
}
export default function HomePage() {
  return (
    <>
      {/* <Header /> */}
      <TabContainer />
    </>
  );
}