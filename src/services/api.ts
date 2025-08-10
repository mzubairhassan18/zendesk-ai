import { User, Post } from '@/types';
import { config } from '@/config';

export const apiService = {
  async fetchUserByEmail(email: string): Promise<User | null> {
    try {
      const response = await fetch(`${config.api.baseUrl}/users?email=${encodeURIComponent(email)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const users: User[] = await response.json();
      return users.length > 0 ? users[0] : null;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  async fetchPostsByUserId(userId: number): Promise<Post[]> {
    try {
      const response = await fetch(`${config.api.baseUrl}/posts?userId=${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const posts: Post[] = await response.json();
      // Return last N posts based on config
      return posts.slice(-config.app.maxPostsToShow).reverse();
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  }
};
