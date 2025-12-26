
import * as React from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { IconType } from "react-icons"
import { Badge } from "@/components/ui/badge"

interface ThoughtBubbleProps {
  text: string;
  icon?: IconType;
  children: React.ReactNode;
}

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
          <Badge className="ms-1 relative -top-1 h-4 min-w-4 rounded-full px-1 font-mono tabular-nums text-xs">
          ?
          </Badge>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  )
}

export function ThoughtBubble({ text, icon, children } : ThoughtBubbleProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
          <Badge variant="outline" className="ms-1 h-4 min-w-4 rounded-full px-1 font-mono tabular-nums text-xs">
            {icon && React.createElement(icon, { className: "inline-block me-1" })}
            {text}
          </Badge>
      </TooltipTrigger>
      <TooltipContent className="max-w-50">
        {children}
      </TooltipContent>
    </Tooltip>
  )
}