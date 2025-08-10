import { ReplyDraft as ReplyDraftType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface ReplyDraftProps {
  draft: ReplyDraftType;
  tone: 'friendly' | 'concise';
  onToneChange: (tone: 'friendly' | 'concise') => void;
}

export function ReplyDraft({ draft, tone, onToneChange }: ReplyDraftProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Reply Draft</CardTitle>
          <div className="flex gap-1">
            <Button
              variant={tone === 'friendly' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onToneChange('friendly')}
              className="text-xs"
            >
              Friendly
            </Button>
            <Button
              variant={tone === 'concise' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onToneChange('concise')}
              className="text-xs"
            >
              Concise
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-muted p-3 rounded-md">
          <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">
            {draft.content}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
