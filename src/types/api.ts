export interface ApiPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface ApiError {
  message: string;
}

export interface CreatePostInput {
  title: string;
  body: string;
}
