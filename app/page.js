"use client";
import { Home as HomeIcon, Heart, Folder, Trash2, Globe, Star,  EllipsisVertical } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useBookmarkStore } from "@/store/bookmarkStore";
import styles from './page.module.css';

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null); 
  const [editingBookmarkId, setEditingBookmarkId] = useState(null);
  const formRef = useRef(null);

  
const bookmarks = useBookmarkStore((state) => state.bookmarks);
const toggleFavourite = useBookmarkStore(
  (state) => state.toggleFavourite
);
// const setBookmarks = useBookmarkStore(
//   (state) => state.setBookmarks
// );

// useBookmarkStore.getState().setBookmarks(parsedBookmarks); 

const addBookmark = useBookmarkStore(
  (state) => state.addBookmark
);

const updateBookmark = useBookmarkStore(
  (state) => state.updateBookmark
);

const moveToTrash = useBookmarkStore(
  (state) => state.moveToTrash
);

const restoreBookmark = useBookmarkStore(
  (state) => state.restoreBookmark
);

const permanentlyDelete = useBookmarkStore(
  (state) => state.permanentlyDelete
);

  // const [bookmarks, setBookmarks] = useState([
  //   {
  //     id: 1,
  //     title: "GitHub",
  //     url: "https://github.com",
  //     category: "Development",
  //     isFavourite: true,
  //     deleted: false,
  //   },
  //   {
  //     id: 2,
  //     title: "Vercel",
  //     url: "https://vercel.com",
  //     category: "Development",
  //     isFavourite: true,
  //     deleted: false,
  //   },
  //   {
  //     id: 3,
  //     title: "MDN Web Docs",
  //     url: "https://developer.mozilla.org",
  //     category: "Development",
  //     isFavourite: true,
  //     deleted: false,
  //   },
  //   {
  //     id: 4,
  //     title: "Figma",
  //     url: "https://figma.com",
  //     category: "Design",
  //     isFavourite: false,
  //     deleted: false,
  //   },
  //   {
  //     id: 5,
  //     title: "YouTube",
  //     url: "https://youtube.com",
  //     category: "Entertainment",
  //     isFavourite: false,
  //     deleted: false,
  //   },
  //   {
  //     id: 6,
  //     title: "Notion",
  //     url: "https://notion.so",
  //     category: "Productivity",
  //     isFavourite: false,
  //     deleted: false,
  //   },
  // ]); 

  const [newBookmark, setNewBookmark] = useState({
    title: "",
    url: "",
    category: "Development",
  });

  // const [bookmarksLoaded, setBookmarksLoaded] = useState(false);

  // useEffect(() => {
  //   const savedBookmarks = localStorage.getItem("bookmarks");

  //   if (savedBookmarks) {
  //     setBookmarks(JSON.parse(savedBookmarks));
  //   }

  //   setBookmarksLoaded(true);
  // }, []);

  // useEffect(() => {
  // if (bookmarksLoaded) {
  //   localStorage.setItem(
  //     "bookmarks",
  //     JSON.stringify(bookmarks)
  //   );
  // }
  // }, [bookmarks, bookmarksLoaded]);

  useEffect(() => {
  const migrateBookmarks = async () => {
    const oldSavedBookmarks = localStorage.getItem("bookmarks");
    const newSavedBookmarks = localStorage.getItem(
      "bookmark-manager-storage"
    );

    // Migrate old data only if the new storage is empty.
    if (!newSavedBookmarks && oldSavedBookmarks) {
      const parsedBookmarks = JSON.parse(oldSavedBookmarks);

      useBookmarkStore
        .getState()
        .setBookmarks(parsedBookmarks);

      localStorage.removeItem("bookmarks");
    }

    // Load the Zustand persisted state.
    await useBookmarkStore.persist.rehydrate();

    // setBookmarksLoaded(true);
  };

  migrateBookmarks();
}, []);


//   const handleAddBookmark = (event) => {
//   event.preventDefault();

//   const bookmark = {
//     id: Date.now(),
//     title: newBookmark.title,
//     url: newBookmark.url,
//     category: newBookmark.category,
//     isFavourite: false, 
//   }
//   setBookmarks((currentBookmarks) => [...currentBookmarks, bookmark]);

//   setNewBookmark({
//     title: "",
//     url: "",
//     category: "Development",
//   });
  
//   setShowForm(false);
// };

const handleAddBookmark = (event) => {
  event.preventDefault();

  // if (editingBookmarkId !== null) {
  //   setBookmarks((currentBookmarks) =>
  //     currentBookmarks.map((bookmark) =>
  //       bookmark.id === editingBookmarkId
  //         ? {
  //             ...bookmark,
  //             title: newBookmark.title,
  //             url: newBookmark.url,
  //             category: newBookmark.category,
  //           }
  //         : bookmark
  //     )
  //   );
  // }
  if (editingBookmarkId !== null) {
  updateBookmark(editingBookmarkId, {
    title: newBookmark.title,
    url: newBookmark.url,
    category: newBookmark.category,
  });
}
   else {
    const bookmark = {
      id: Date.now(),
      title: newBookmark.title,
      url: newBookmark.url,
      category: newBookmark.category,
      isFavourite: false,
      deleted: false,
    };

    // setBookmarks((currentBookmarks) => [
    //   ...currentBookmarks,
    //   bookmark,
    // ]);
    addBookmark(bookmark);
  }

  setNewBookmark({
    title: "",
    url: "",
    category: "Development",
  });

  setEditingBookmarkId(null);
  setShowForm(false);
};

// Event Handlers 
const handleDeleteBookmark = (bookmarkId) => {
  const confirmDelete = window.confirm(
    "Move this bookmark to Trash?"
  );

  if (!confirmDelete) return;

  // setBookmarks((currentBookmarks) =>
  //   currentBookmarks.map((bookmark) => 
  //     bookmark.id === bookmarkId ? {
  //       ...bookmark, deleted: true
  //     } : bookmark
  //   )
  // );

  moveToTrash(bookmarkId);
};

const handleRestoreBookmark = (bookmarkId) => {
  // setBookmarks((currentBookmarks) =>
  //   currentBookmarks.map((bookmark) =>
  //     bookmark.id === bookmarkId
  //       ? { ...bookmark, deleted: false }
  //       : bookmark
  //   )
  // );
  restoreBookmark(bookmarkId);
};

const handlePermanentDelete = (bookmarkId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to permanently delete this bookmark?"
  );

  if (!confirmDelete) return;

  // setBookmarks((currentBookmarks) =>
  //   currentBookmarks.filter(
  //     (bookmark) => bookmark.id !== bookmarkId
  //   )
  // );

  permanentlyDelete(bookmarkId);
};

// const toggleFavourite = (bookmarkId) => {
//   setBookmarks((currentBookmarks) =>
//     currentBookmarks.map((bookmark) =>
//       bookmark.id === bookmarkId
//         ? { ...bookmark, isFavourite: !bookmark.isFavourite }
//         : bookmark
//     )
//   );
// };

  const navItems = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "favourites", label: "Favourites", icon: Heart },
  { id: "categories", label: "Categories", icon: Folder },
  { id: "trash", label: "Trash", icon: Trash2 },
];

const tabContent = {
  home: {
    title: "Your Bookmarks",
    description: "All your saved websites in one place.",
  },

  favourites: {
    title: "Your Favourites",
    description: "Your most-loved websites, all in one place.",
  },

  categories: {
    title: "Your Categories",
    description: "Browse your bookmarks by category.",
  },

  trash: {
    title: "Trash",
    description: "Your deleted bookmarks will appear here.",
  },
};


// const filteredBookmarks = bookmarks.filter((bookmark) => {
//   if (activeTab === "favourites") {
//     return bookmark.isFavourite;
// }

// if (activeTab === "categories" && selectedCategory !== "All") {
//   return bookmark.category === selectedCategory;
// }

// return true;
// });

const filteredBookmarks = bookmarks.filter((bookmark) => {
  if (activeTab === "trash") {
      return bookmark.deleted;
  }
  if (bookmark.deleted) {
      return false;
  }
  

  const matchesTab =
    activeTab !== "favourites" || bookmark.isFavourite;

  const matchesCategory =
    activeTab !== "categories" ||
    selectedCategory === "All" ||
    bookmark.category === selectedCategory;

  const matchesSearch =
    bookmark.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bookmark.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bookmark.category.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesTab && matchesCategory && matchesSearch;
});


return (
    <div className={styles.dashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>Bookmark Manager</h2>
  
        <nav className={styles.navigation}>
          <button
            className={activeTab === "home" ? styles.activeLink : ""}
            onClick={() => setActiveTab("home")}
          >
            All Bookmarks
          </button>

          <button
            className={activeTab === "favourites" ? styles.activeLink : ""}
            onClick={() => setActiveTab("favourites")}
          >
            Favourites
          </button>

          <button
            className={activeTab === "categories" ? styles.activeLink : ""}
            onClick={() => setActiveTab("categories")}
          >
            Categories
          </button>

          <button
            className={activeTab === "trash" ? styles.activeLink : ""}
            onClick={() => setActiveTab("trash")}
          >
            Trash
          </button>
        </nav>

        <div className={styles.categorySection}>
          <h3>Categories</h3>
          <p>Development</p>
          <p>Design</p>
          <p>Productivity</p>
          <p>Entertainment</p>
          <p>Others</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        <header className={styles.topbar}>
          <input
            className={styles.search}
            id="search"
            type="text"
            placeholder="Search bookmarks..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <button 
          className={styles.addButton}
          onClick={() => {
            setEditingBookmarkId(null);

            setNewBookmark({
              title: "",
              url: "",
              category: "Development",
            });

            setShowForm(true);
          }}
          >
            + Add Bookmark
          </button>
        </header>
       {showForm && (
        <form
          ref={formRef}
          className={styles.bookmarkForm}
          onSubmit={handleAddBookmark}
        >
          <h2>
              {editingBookmarkId !== null
              ? "Edit Bookmark"
              : "Add a Bookmark"}
          </h2>

          <input
            type="text"
            placeholder="Website title"
            value={newBookmark.title}
            onChange={(event) =>
              setNewBookmark({
                ...newBookmark,
                title: event.target.value,
              })
            }
            required
          />

          <input
            type="url"
            placeholder="Website URL (https://example.com)"
            value={newBookmark.url}
            onChange={(event) =>
              setNewBookmark({
                ...newBookmark,
                url: event.target.value,
              })
            }
            required
          />

          <select
            value={newBookmark.category}
            onChange={(event) =>
              setNewBookmark({
                ...newBookmark,
                category: event.target.value,
              })
            }
          >
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Productivity">Productivity</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Others">Others</option>
          </select>

          <div className={styles.formActions}>
            <button type="submit" className={styles.addButton}>
              {editingBookmarkId !== null
              ? "Update Bookmark"
              : "Save Bookmark"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false)
              
                    setEditingBookmarkId(null);

                    setNewBookmark({
                      title: "",
                      url: "",
                      category: "Development",
                    });
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

        <section className={styles.welcome}>
          <h1>Welcome back!</h1>
          <p>Organise, find and access your favourite links with ease.</p>
        </section>

        <section className={styles.bookmarksSection}>
          <div className={styles.bookmarksHeading}>
            <div>
              <h2>{tabContent[activeTab].title}</h2>
              <p>{tabContent[activeTab].description}</p>
            </div>

          {activeTab === "categories" && (
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="Productivity">Productivity</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Others">Others</option>
            </select>
          )}
          </div>

          <div className={styles.bookmarksGrid}>
            {filteredBookmarks.map((bookmark) => {
              return (
                <article className={styles.bookmarkCard} key={bookmark.id}>
                  <div className={styles.bookmarkTop}>
                    <div className={styles.websiteIcon}>
                      <Globe size={26} />
                    </div>

                    <div className={styles.bookmarkInfo}>
                      <h3>{bookmark.title}</h3>
                      <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {bookmark.url}
                      </a>
                    </div>
                  </div>

                  <div className={styles.bookmarkBottom}>
                    <span className={styles.categoryTag}>
                      {bookmark.category}
                    </span>

                    <div className={styles.bookmarkActions}>
                      <button
                        type="button"
                        className={styles.iconButton}
                        onClick={() => toggleFavourite(bookmark.id)}
                        aria-label={
                          bookmark.isFavourite
                            ? "Remove from favourites"
                            : "Add to favourites"
                        }
                      >
                        <Star
                          size={20}
                          fill={bookmark.isFavourite ? "#f5b82e" : "none"}
                          color={bookmark.isFavourite ? "#f5b82e" : "#77778a"}
                        />
                      </button>

                      <button
                      type="button"
                      className={styles.iconButton}
                      onClick={() => setOpenMenuId(
                        openMenuId === bookmark.id ? null : bookmark.id
                      )
                      }
                      aria-label="Delete bookmark"
                    >
                      < EllipsisVertical size={20} />
                    </button>
                    {openMenuId === bookmark.id && (
                      <div className={styles.dropdownMenu}>
                        {activeTab === "trash" ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                handleRestoreBookmark(bookmark.id);
                                setOpenMenuId(null);
                              }}
                            >
                              Restore
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                handlePermanentDelete(bookmark.id);
                                setOpenMenuId(null);
                              }}
                            >
                              Delete Permanently
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingBookmarkId(bookmark.id);

                                setNewBookmark({
                                  title: bookmark.title,
                                  url: bookmark.url,
                                  category: bookmark.category,
                                });

                                setShowForm(true);
                                
                                setTimeout(() => {
                                formRef.current?.scrollIntoView({
                                  behavior: "smooth",
                                  block: "start",
                                });
                              }, 100);
                                setOpenMenuId(null);
                              }}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                handleDeleteBookmark(bookmark.id);
                                setOpenMenuId(null);
                              }}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Mobile bottom navigation */}
      <nav className={styles.mobileNav}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={
                activeTab === item.id
                  ? `${styles.mobileNavItem} ${styles.activeMobileNav}`
                  : styles.mobileNavItem
              }
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })    
      }

        {/* <button className={
          activeTab === "home"
          ? `${styles.mobileNavItem} ${styles.activeMobileNav}`
          : styles.mobileNavItem
        }
        onClick={() => setActiveTab("home")}
        > 
          <HomeIcon size={20} />
          <span>Home</span>
        </button>

        <button className={
          activeTab === "favourites"
          ? `${styles.mobileNavItem} ${styles.activeMobileNav}`
          : styles.mobileNavItem
        }
        onClick={() => setActiveTab("favourites")}
        >
          <Heart size={20} />
          <span>Favourites</span>
        </button>

        <button className={
          activeTab === "categories"
          ? `${styles.mobileNavItem} ${styles.activeMobileNav}`
          : styles.mobileNavItem
        }
        onClick={() => setActiveTab("categories")}
        >
          <Folder size={20} />
          <span>Categories</span>
        </button>

        <button className={
          activeTab === "trash"
          ? `${styles.mobileNavItem} ${styles.activeMobileNav}`
          : styles.mobileNavItem
        }
        onClick={() => setActiveTab("trash")}
        >
          <Trash2 size={20} />
          <span>Trash</span>
        </button> */}
      </nav>
    </div>
  );
}
