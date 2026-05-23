import { create } from "zustand";

type ActiveModal = "payment" | "addProduct" | "editProduct" | "customer" | "addEmployee" | null;
type ActiveDrawer = "orderDetail" | "customerDetail" | "productDetail" | null;

interface UIState {
  isSidebarCollapsed: boolean;
  isMobileSidebarOpen: boolean;
  activeModal: ActiveModal;
  activeDrawer: ActiveDrawer;
  drawerData: unknown;
  modalData: unknown;
}

interface UIActions {
  toggleSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  openModal: (modal: ActiveModal, data?: unknown) => void;
  closeModal: () => void;
  openDrawer: (drawer: ActiveDrawer, data?: unknown) => void;
  closeDrawer: () => void;
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  isSidebarCollapsed: false,
  isMobileSidebarOpen: false,
  activeModal: null,
  activeDrawer: null,
  drawerData: null,
  modalData: null,

  toggleSidebar: () =>
    set((s) => ({ isSidebarCollapsed: !s.isSidebarCollapsed })),

  setMobileSidebarOpen: (open) =>
    set({ isMobileSidebarOpen: open }),

  openModal: (modal, data) =>
    set({ activeModal: modal, modalData: data ?? null }),

  closeModal: () =>
    set({ activeModal: null, modalData: null }),

  openDrawer: (drawer, data) =>
    set({ activeDrawer: drawer, drawerData: data ?? null }),

  closeDrawer: () =>
    set({ activeDrawer: null, drawerData: null }),
}));
