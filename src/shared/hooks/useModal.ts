import {createContext, useContext, type ReactNode} from 'react';

interface ModalApi {
    open: (content: ReactNode) => void;
    close: () => void;
}

export const ModalContext = createContext<ModalApi>({open: () => {}, close: () => {}});

export const useModal = () => useContext(ModalContext);
