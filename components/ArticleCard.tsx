// components/ArticleCard.tsx
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ArticleCardProps {
  title: string;
  date: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function ArticleCard({ title, date, onClose, children }: ArticleCardProps) {
  return (
    <Card className="w-full h-full overflow-auto animate-slide-in-bottom gap-0">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl mb-2">{title}</CardTitle>
            <p className="text-sm text-muted-foreground">{date}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="max-w-none">{children}</div>
      </CardContent>
    </Card>
  );
}
