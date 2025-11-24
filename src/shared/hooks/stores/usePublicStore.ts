import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import Cookies from "js-cookie";

export const usePublicStore = create<Public.PublicStore>()(
  immer((set, get) => ({
    public: Cookies.get("isLoggedIn") !== "true",

    //Set Function
    setPublic: (value) => {
      set(() => ({ public: value }));
      if (!value) {
        Cookies.set("isLoggedIn", "true", { expires: 1 });
      } else {
        Cookies.remove("isLoggedIn");
      }
    },
    getPublic: () => get().public,
  }))
);
