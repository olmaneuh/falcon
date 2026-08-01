import type { QAResponse } from '@/lib/types';
import { Bot } from 'lucide-react';
import { CitationChip } from '@/components/qa/CitationChip';
import { ConfidenceBadge } from '@/components/qa/ConfidenceBadge';
import { ReasoningLog } from '@/components/qa/ReasoningLog';

interface AssistantMessageProps {
  response: QAResponse;
}

const isRefusal = (response: QAResponse) =>
  response.citations.length === 0 && response.confidence === 'Low';

export function AssistantMessage({ response }: AssistantMessageProps) {
  const refusal = isRefusal(response);

  return (
    <div className="flex flex-col gap-3">
      {/* Author indicator */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Bot className="h-3.5 w-3.5" />
        <span className="font-medium tracking-wide uppercase">FALCON</span>
      </div>

      {/* Answer text */}
      {refusal ? (
        <p className="text-sm leading-relaxed text-muted-foreground italic">{response.answer}</p>
      ) : (
        <>
          <p className="text-sm leading-relaxed">{response.answer}</p>

          {/* Citations */}
          {response.citations.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-xs text-muted-foreground">Sources:</span>
              <div className="flex flex-wrap gap-2">
                {response.citations.map((citation, i) => (
                  <CitationChip key={i} citation={citation} index={i + 1} />
                ))}
              </div>
            </div>
          )}

          {/* Confidence */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Confidence:</span>
            <ConfidenceBadge confidence={response.confidence} />
          </div>

          {/* Reasoning */}
          <ReasoningLog reasoning={response.reasoning} />
        </>
      )}
    </div>
  );
}
