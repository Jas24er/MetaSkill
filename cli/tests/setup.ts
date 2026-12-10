import { afterEach } from "vitest";

// Most integration tests drive the compiled CLI through execFileSync, which blocks the
// worker's event loop. Vitest workers report progress to the main process over RPC and
// treat a reply that is not processed within 60 s as a fatal "Timeout calling onTaskUpdate".
// The runner only yields through microtasks between synchronous tests, so on a loaded
// machine a whole file could block for longer than that. Yielding to the check phase after
// each test lets the worker process pending RPC replies, which bounds every blocking stretch
// by a single test (testTimeout is 45 s).
afterEach(() => new Promise<void>((resolve) => setImmediate(resolve)));
