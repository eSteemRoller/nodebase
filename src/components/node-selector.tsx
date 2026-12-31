
'use client';

import { createId } from '@paralleldrive/cuid2';
import { useReactFlow } from '@xyflow/react';
import { 
  GlobeIcon,
  MousePointerIcon,
  WebhookIcon
} from 'lucide-react';
import { useCallback } from 'react';
import { toast } from 'sonner';
import { 
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet';
import { NodeType } from '@/generated/prisma';
import { Separator } from './ui/separator';


export type NodeTypeOption = { 
  type: NodeType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }> | string;
}

const triggerNodes: NodeTypeOption[] = [ 
  { 
    type: NodeType.MANUAL_TRIGGER,
    label: "Trigger Workflow manually",
    description: "Enables manual Workflow execution via the ''Execute Workflow'' button. Good for getting started quickly.",
    icon: MousePointerIcon,
  },
  { 
    type: NodeType.MANUAL_TRIGGER,
    label: "Trigger Workflow manually",
    description: "Enables manual Workflow execution via the ''Execute Workflow'' button. Good for getting started quickly.",
    icon: MousePointerIcon,
  },
  { 
    type: NodeType.GOOGLE_FORM_TRIGGER,
    label: "Google Form",
    description: "Executes the Workflow when a Google Form is opened or submitted.",
    icon: '/logos/googleform.svg',
  },
  { 
    type: NodeType.STRIPE_TRIGGER,
    label: "Stripe Event",
    description: "Executes the Workflow when a Stripe event is detected/captured.",
    icon: '/logos/stripe.svg',
  },
];

const executionNodes: NodeTypeOption[] = [
  { 
    type: NodeType.HTTP_REQUEST_EXECUTION,
    label: "HTTP Request",
    description: "Makes an HTTP request",
    icon: GlobeIcon,
  },
  { 
    type: NodeType.HTTP_REQUEST_EXECUTION,
    label: "HTTP Request",
    description: "Makes an HTTP request",
    icon: GlobeIcon,
  },
  { 
    type: NodeType.HTTP_REQUEST_EXECUTION,
    label: "HTTP Request",
    description: "Makes an HTTP request",
    icon: GlobeIcon,
  },
  { 
    type: NodeType.GEMINI_EXECUTION,  // aka GEMINI
    label: "Gemini AI",
    description: "Prompts Google Gemini AI to answer questions",
    icon: '/logos/gemini.svg',
  },
  { 
    type: NodeType.GEMINI_EXECUTION,  // aka GEMINI
    label: "Gemini AI",
    description: "Prompts Google Gemini AI to answer questions",
    icon: '/logos/gemini.svg',
  },
  { 
    type: NodeType.GEMINI_EXECUTION,  // aka GEMINI
    label: "Gemini AI",
    description: "Prompts Google Gemini AI to answer questions",
    icon: '/logos/gemini.svg',
  },
  { 
    type: NodeType.CHATGPT_EXECUTION,  // aka OPENAI
    label: "ChatGPT AI",
    description: "Prompts OpenAI ChatGPT AI to answer questions",
    icon: '/logos/chatgpt.svg',
  },
  { 
    type: NodeType.CHATGPT_EXECUTION,  // aka OPENAI
    label: "ChatGPT AI",
    description: "Prompts OpenAI ChatGPT AI to answer questions",
    icon: '/logos/chatgpt.svg',
  },
  {
    type: NodeType.CLAUDE_EXECUTION,  // aka ANTHROPIC
    label: "Claude AI",
    description: "Prompts OpenAI Claude AI to answer questions",
    icon: '/logos/claude.svg',
  },
  {
    type: NodeType.CLAUDE_EXECUTION,  // aka ANTHROPIC
    label: "Claude AI",
    description: "Prompts OpenAI Claude AI to answer questions",
    icon: '/logos/claude.svg',
  },
  {
    type: NodeType.DISCORD_EXECUTION,  // aka DISCORD
    label: "Discord",
    description: "Post a message on a Discord server",
    icon: '/logos/discord.svg',
  },
  {
    type: NodeType.DISCORD_EXECUTION,  // aka DISCORD
    label: "Discord",
    description: "Post a message on a Discord server",
    icon: '/logos/discord.svg',
  },
  {
    type: NodeType.DISCORD_EXECUTION,  // aka DISCORD
    label: "Discord",
    description: "Post a message on a Discord server",
    icon: '/logos/discord.svg',
  },
  {
    type: NodeType.SLACK_EXECUTION,  // aka SLACK
    label: "Slack",
    description: "Post a message on a Slack server",
    icon: '/logos/slack.svg',
  },
  {
    type: NodeType.SLACK_EXECUTION,  // aka SLACK
    label: "Slack",
    description: "Post a message on a Slack server",
    icon: '/logos/slack.svg',
  },
  {
    type: NodeType.SLACK_EXECUTION,  // aka SLACK
    label: "Slack",
    description: "Post a message on a Slack server",
    icon: '/logos/slack.svg',
  }
];

interface NodeSelectorProps { 
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function NodeSelector({ 
  open,
  onOpenChange,
  children
}: NodeSelectorProps) { 
  const { setNodes, getNodes, screenToFlowPosition } = useReactFlow();

  const handleNodeSelect = useCallback((nodeSelection: NodeTypeOption) => { 
    if (nodeSelection.type === NodeType.MANUAL_TRIGGER) { 
      const nodes = getNodes();
      const hasManualTrigger = nodes.some(
        (node) => node.type === NodeType.MANUAL_TRIGGER,
      );
      if (hasManualTrigger) { 
        toast.error("Failure: Only one manual trigger allowed per Workflow");
        return;
      }
    }

    setNodes((nodes) => { 
      const hasInitialTrigger = nodes.some( 
        (node) => node.type === NodeType.INITIAL,
      );

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const flowPosition = screenToFlowPosition({ 
        x: centerX + (Math.random() - 0.5) * 200,
        y: centerY + (Math.random() - 0.5) * 200,
      });

      const newNode = { 
        id: createId(),
        data: {},
        position: flowPosition,
        type: nodeSelection.type,
      };

      if (hasInitialTrigger) { 
        return [newNode];
      }

      return [...nodes, newNode];

      onOpenChange(false);
    });
  }, [ 
    setNodes,
    getNodes,
    onOpenChange,
    screenToFlowPosition
  ]);

  return ( 
    <Sheet open={open} onOpenChange={onOpenChange} >
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent side='right' className='w-full sm:max-w-md overflow-y-auto'>
        <SheetHeader>
          <SheetTitle>
            What triggers this Workflow?
          </SheetTitle>
          <SheetDescription>
            A trigger starts your Workflow.
          </SheetDescription>
        </SheetHeader>
        <div>
          {triggerNodes.map((nodeType) => { 
            const Icon = nodeType.icon;

            return ( 
              <div 
                key={nodeType.type}
                className='w-full 
                  justify-start 
                  h-auto 
                  py-6 
                  px-4 
                  rounded-none 
                  cursor-pointer 
                  border-l-2 
                  border-transparent 
                  hover:border-l-primary'
                onClick={() => handleNodeSelect(nodeType)}
              >
                <div className='flex 
                  items-center 
                  gap-6 
                  w-full 
                  overflow-hidden' 
                >
                  {typeof Icon === 'string' ? ( 
                    <img 
                      src={Icon}
                      alt={nodeType.label}
                      className='size-6 object-contain rounded-sm'
                    />
                  ) : ( 
                    <Icon className='size-6' />
                  )}
                  <div className='flex flex-col items-start text-left'>
                    <span className='font-medium text-sm'>
                      {nodeType.label}
                    </span>
                    <span className='text-xs text-muted-foreground'>
                      {nodeType.description}
                    </span>
                  </div>
                </div>
              </div>
            )
          })} 
        </div>
        <Separator />
        <div>
          {executionNodes.map((nodeType) => { 
            const Icon = nodeType.icon;

            return ( 
              <div 
                key={nodeType.type}
                className='w-full 
                  justify-start 
                  h-auto 
                  py-6 
                  px-4 
                  rounded-none 
                  cursor-pointer 
                  border-l-2 
                  border-transparent 
                  hover:border-l-primary'
                onClick={() => handleNodeSelect(nodeType)}
              >
                <div className='flex 
                  items-center 
                  gap-6 
                  w-full 
                  overflow-hidden' 
                >
                  {typeof Icon === 'string' ? ( 
                    <img 
                      src={Icon}
                      alt={nodeType.label}
                      className='size-6 object-contain rounded-sm'
                    />
                  ) : ( 
                    <Icon className='size-6' />
                  )}
                  <div className='flex flex-col items-start text-left'>
                    <span className='font-medium text-sm'>
                      {nodeType.label}
                    </span>
                    <span className='text-xs text-muted-foreground'>
                      {nodeType.description}
                    </span>
                  </div>
                </div>
              </div>
            )
          })} 
        </div>
      </SheetContent>
    </Sheet>
  )
};
