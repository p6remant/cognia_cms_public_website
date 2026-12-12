export function useBlockPropsUpdater<T extends Record<string, unknown> = Record<string, unknown>>(
  _id?: string
) {
  return (_patch: Partial<T> | ((prev: T) => Partial<T>)) => {};
}
