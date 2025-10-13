// Global type definitions
// Add your shared types here

export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// Example: API Response types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}
