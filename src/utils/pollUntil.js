export async function pollUntil(
  fn,
  options = {}
) {
  const {
    interval = 1000,
    timeout = 30000,
    validate = (result) => result != null
  } = options;

  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    const result = await fn();

    if (validate(result)) {
      return result;
    }

    await new Promise(resolve => setTimeout(resolve, interval));
  }

  throw new Error(`Polling timeout after ${timeout}ms`);
}
