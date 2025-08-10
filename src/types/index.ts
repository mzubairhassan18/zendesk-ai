export interface TicketData {
  requester: {
    email: string;
  };
  subject: string;
  description: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface ReplyDraft {
  content: string;
  tone: "friendly" | "concise";
}

export interface AppState {
  ticket: TicketData | null;
  user: User | null;
  posts: Post[];
  replyDraft: ReplyDraft | null;
  loading: boolean;
  error: string | null;
  tone: "friendly" | "concise";
}

export type SetAppState = React.Dispatch<React.SetStateAction<AppState>>;
