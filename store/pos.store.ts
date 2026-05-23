import { create } from "zustand";

interface POSState {
  selectedCategoryId: string | null;
  searchQuery: string;
  viewMode: "grid" | "list";
}

interface POSActions {
  setCategory: (id: string | null) => void;
  setSearchQuery: (q: string) => void;
  setViewMode: (mode: "grid" | "list") => void;
}

export const usePOSStore = create<POSState & POSActions>((set) => ({
  selectedCategoryId: null,
  searchQuery: "",
  viewMode: "grid",

  setCategory: (id) => set({ selectedCategoryId: id }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setViewMode: (mode) => set({ viewMode: mode }),
}));
