//fix ts error due to dashscope API standards

import 'openai';

declare module 'openai' {
  namespace OpenAI {
    interface ChatCompletionCreateParamsStreaming {
      enable_thinking?: boolean;
      thinking?: {
        budget_tokens: number;
      };
    }
  }
}