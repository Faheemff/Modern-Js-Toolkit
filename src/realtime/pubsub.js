import { eventEmitter } from './eventEmitter.js';
/** Publish values to subscribers grouped by topic.
 * @example const bus = pubsub(); bus.subscribe('updates', render)
 */
export function pubsub() {
  const events = eventEmitter();
  return {
    subscribe(topic, handler) {
      return events.on(topic, handler);
    },
    publish(topic, value) {
      return events.emit(topic, value);
    },
    subscriberCount(topic) {
      return events.listenerCount(topic);
    },
  };
}
