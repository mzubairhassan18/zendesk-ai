import { Post } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface PostsListProps {
  posts: Post[];
}

export function PostsList({ posts }: PostsListProps) {
  if (posts.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Recent Posts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {posts.map((post, index) => (
          <div key={post.id} className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-xs text-muted-foreground mt-1">
                {posts.length - index}
              </span>
              <div className="flex-1">
                <h4 className="text-sm font-medium line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {post.body}
                </p>
              </div>
            </div>
            {index < posts.length - 1 && (
              <div className="border-t border-border pt-2" />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
