import { config } from '@/constants/config';

/**
 * Base service class that all other services extend
 * Simulates API behavior with delays and error handling
 */
export class BaseService {
  /**
   * Simulate network delay
   */
  protected async delay(ms: number = config.api.simulatedDelay): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Simulate API call with random success/failure (mostly success)
   * Can be used to test error handling
   */
  protected async simulateApiCall<T>(
    operation: () => T,
    successRate: number = 0.95
  ): Promise<T> {
    await this.delay();

    // Simulate occasional API failures for testing
    if (Math.random() > successRate) {
      throw new Error('Network request failed');
    }

    return operation();
  }

  /**
   * Log service operations (useful for debugging)
   */
  protected log(message: string, data?: unknown): void {
    if (__DEV__) {
      console.log(`[Service] ${message}`, data || '');
    }
  }

  /**
   * Handle service errors
   */
  protected handleError(error: unknown, context: string): never {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    this.log(`Error in ${context}: ${errorMessage}`);
    throw new Error(`${context}: ${errorMessage}`);
  }
}
