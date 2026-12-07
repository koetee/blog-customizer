import { useEffect } from 'react';

import type { RefObject } from 'react';

type OutsideClickCloseOptions = {
  isOpen: boolean;
  rootRef: RefObject<HTMLDivElement | null>;
  onChange: (isOpen: boolean) => void;
};

export const useOutsideClickClose = ({
  isOpen,
  rootRef,
  onChange,
}: OutsideClickCloseOptions): void => {
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideMouseDown = (event: MouseEvent): void => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        onChange(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideMouseDown, true);

    return (): void => {
      document.removeEventListener('mousedown', handleOutsideMouseDown, true);
    };
  }, [isOpen, rootRef, onChange]);
};
