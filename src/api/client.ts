import { User, Post, Comment, PaginationMeta } from '../types';

const BASE_URL = 'https://gorest.co.in/public/v2';

export class ApiClient {
  private token: string;

  constructor(token: string) {
    this.token = token;
  }

  private getHeaders(): HeadersInit {
    return {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };
  }

  private parsePagination(headers: Headers): PaginationMeta {
    return {
      total: parseInt(headers.get('x-pagination-total') || '0', 10),
      pages: parseInt(headers.get('x-pagination-pages') || '0', 10),
      page: parseInt(headers.get('x-pagination-page') || '1', 10),
      limit: parseInt(headers.get('x-pagination-limit') || '10', 10),
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      let errorMessage = `HTTP error! Status: ${response.status}`;
      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {}
      throw new Error(errorMessage);
    }
    return response.json();
  }

  async getUsers(page: number = 1, perPage: number = 10) {
    const response = await fetch(
      `${BASE_URL}/users?page=${page}&per_page=${perPage}`,
      { headers: this.getHeaders() }
    );
    const users: User[] = await this.handleResponse<User[]>(response);
    const meta = this.parsePagination(response.headers);
    return { users, meta };
  }

  async getUser(id: number) {
    const response = await fetch(
      `${BASE_URL}/users/${id}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<User>(response);
  }

  async getPosts(page: number = 1, perPage: number = 10) {
    const response = await fetch(
      `${BASE_URL}/posts?page=${page}&per_page=${perPage}`,
      { headers: this.getHeaders() }
    );
    const posts: Post[] = await this.handleResponse<Post[]>(response);
    const meta = this.parsePagination(response.headers);
    return { posts, meta };
  }

  async getPost(id: number) {
    const response = await fetch(
      `${BASE_URL}/posts/${id}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<Post>(response);
  }

  async getPostComments(postId: number) {
    const response = await fetch(
      `${BASE_URL}/posts/${postId}/comments`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<Comment[]>(response);
  }
}