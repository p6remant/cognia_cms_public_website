export function useBlockToolbarActions(_id?: string) {
  return {
    canDuplicate: false,
    canDelete: false,
    duplicateBlock: () => {},
    deleteBlock: () => {},
  };
}
