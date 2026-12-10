import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialBookmarks = [
    {
      id: 1,
      title: "GitHub",
      url: "https://github.com",
      category: "Development",
      isFavourite: true,
      deleted: false,
    },
    {
      id: 2,
      title: "Vercel",
      url: "https://vercel.com",
      category: "Development",
      isFavourite: true,
      deleted: false,
    },
    {
      id: 3,
      title: "MDN Web Docs",
      url: "https://developer.mozilla.org",
      category: "Development",
      isFavourite: true,
      deleted: false,
    },
    {
      id: 4,
      title: "Figma",
      url: "https://figma.com",
      category: "Design",
      isFavourite: false,
      deleted: false,
    },
    {
      id: 5,
      title: "YouTube",
      url: "https://youtube.com",
      category: "Entertainment",
      isFavourite: false,
      deleted: false,
    },
    {
      id: 6,
      title: "Notion",
      url: "https://notion.so",
      category: "Productivity",
      isFavourite: false,
      deleted: false,
    },
  ];

// export const useBookmarkStore = create((set) => ({

  export const useBookmarkStore = create(
    persist(
      (set) => ({
    bookmarks: initialBookmarks,


    setBookmarks: (newBookmarks) =>
          set({ bookmarks: newBookmarks }),

    toggleFavourite: (bookmarkId) =>
      set((state) => ({
        bookmarks: state.bookmarks.map((bookmark) =>
          bookmark.id === bookmarkId
            ? { ...bookmark, isFavourite: !bookmark.isFavourite }
            : bookmark
        ),
      })),

      addBookmark: (newBookmark) =>
    set((state) => ({
      bookmarks: [...state.bookmarks, newBookmark],
    })),

    updateBookmark: (bookmarkId, updates) =>
    set((state) => ({
      bookmarks: state.bookmarks.map((bookmark) =>
        bookmark.id === bookmarkId
          ? { ...bookmark, ...updates }
          : bookmark
      ),
    })),

    moveToTrash: (bookmarkId) =>
    set((state) => ({
      bookmarks: state.bookmarks.map((bookmark) =>
        bookmark.id === bookmarkId
          ? { ...bookmark, deleted: true }
          : bookmark
      ),
    })),

    restoreBookmark: (bookmarkId) =>
    set((state) => ({
      bookmarks: state.bookmarks.map((bookmark) =>
        bookmark.id === bookmarkId
          ? { ...bookmark, deleted: false }
          : bookmark
      ),
    })),

    permanentlyDelete: (bookmarkId) =>
    set((state) => ({
      bookmarks: state.bookmarks.filter(
        (bookmark) => bookmark.id !== bookmarkId
      ),
    })),

    }),
    {
      name: "bookmark-manager-storage",
      skipHydration: true,
    }
  )
);


