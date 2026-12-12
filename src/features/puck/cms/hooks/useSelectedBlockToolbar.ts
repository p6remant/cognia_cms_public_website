export function useSelectedBlockToolbar(_id?: string) {
  return {
    isSelected: false,
    isToolbarOpen: false,
    openToolbar: () => {},
    closeToolbar: () => {},
    selectBlock: () => {},
  };
}
