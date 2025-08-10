import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface CustomerInfoProps {
  user: User;
}

export function CustomerInfo({ user }: CustomerInfoProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Customer Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <span className="text-sm font-medium">Name:</span>
          <p className="text-sm text-muted-foreground ml-2">
            {user.name}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-medium">Company:</span>
          <p className="text-sm text-muted-foreground ml-2">
            {user.company.name}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-medium">City:</span>
          <p className="text-sm text-muted-foreground ml-2">
            {user.address.city}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-medium">Website:</span>
          <p className="text-sm text-muted-foreground ml-2">
            {user.website ? (
              <a 
                href={user.website.startsWith('http') ? user.website : `https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {user.website}
              </a>
            ) : (
              'Not provided'
            )}
          </p>
        </div>

        <div className="pt-2">
          <Badge variant="secondary" className="text-xs">
            {user.company.catchPhrase}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
