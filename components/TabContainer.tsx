// components/TabContainer.tsx

'use client';

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HomeTab from './HomeTab';
import ProjectsTab from './ProjectsTab';
import AiStackTab from './AiStackTab';
import NotesTab from './NotesTab';
import { Card } from "@/components/ui/card";

const TabContainer: React.FC = () => {
  return (
    <div className="min-h-screen bg-blue-50 bg-[url('/robot_bg_4.png')]">
      <Tabs defaultValue="home" className="w-full">
        <div className="fixed top-16 w-full flex justify-center z-10">
          <Card className="p-1 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <TabsList>
              <TabsTrigger value="home" className="px-6 py-3 text-lg">Home</TabsTrigger>
              {/*<TabsTrigger value="notes" className="px-6 py-3 text-lg">Notes</TabsTrigger>*/}
              <TabsTrigger value="projects" className="px-6 py-3 text-lg">Blog</TabsTrigger>
              <TabsTrigger value="ai_stack" className="px-6 py-3 text-lg">Demo</TabsTrigger>
            </TabsList>
          </Card>
        </div>

        <main className="pt-32 pb-16">
            <TabsContent value="home">
                <HomeTab />
            </TabsContent>
            <TabsContent value="notes">
                <NotesTab />
            </TabsContent>
            <TabsContent value="projects">
                <ProjectsTab />
            </TabsContent>
            <TabsContent value="ai_stack">
                <AiStackTab />
            </TabsContent>
        </main>
      </Tabs>
    </div>
  );
};

export default TabContainer;