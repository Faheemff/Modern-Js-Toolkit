export function pubsub(): {
  subscribe<T>(topic: string, handler: (value: T) => void): () => void;
  publish<T>(topic: string, value: T): boolean;
  subscriberCount(topic: string): number;
};
