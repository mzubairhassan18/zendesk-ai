import { TicketData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface TicketInfoProps {
  ticket: TicketData | null;
}

export function TicketInfo({ ticket }: TicketInfoProps) {
  if (!ticket) return null;

  const truncateText = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          Ticket Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Requester Email:</span>
          </div>
          <p className="text-sm text-muted-foreground ml-6 break-all">
            {ticket.requester.email}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Subject:</span>
          </div>
          <p className="text-sm text-muted-foreground ml-6">
            {ticket.subject}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Description:</span>
          </div>
          <p className="text-sm text-muted-foreground ml-6">
            {truncateText(ticket.description, 150)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
