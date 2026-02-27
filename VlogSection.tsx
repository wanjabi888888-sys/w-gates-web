/* ────────────────────────────────────────────── */
/*  VlogSection.tsx                               */
/*  React + Tailwind CSS                          */
/*─────────────────────────────────────────────── */
import { useState } from "react";
import {
  Play,
  Heart,
  Eye,
  ArrowRightCircle,
} from "lucide-react";
import Modal from "./Modal"; // simple modal wrapper
import { Vlog } from "../types";

/* ---------- Dummy data (for demo) ------------- */
const dummyVlogs: Vlog[] = [
  {
    id: "1",
    title: "女子バスケ初体験！",
    thumbnail:
      "https://picsum.photos/id/1015/300/533?auto=compress",
    videoUrl:
      "https://www.youtube.com/embed/QNqJY9WjA7c?autoplay=1&mute=0",
    category: "バスケ",
    tags: ["初心者体験", "試合裏側"],
    user: {
      name: "佐藤さん",
      avatar:
        "https://i.pravatar.cc/40?img=1",
    },
    stats: {
      views: 1243,
      likes: 112,
    },
    beginnerFriendly: true,
  },
  /* 8 more objects ... */
];

/* ---------- Types --------------------------------- */
export interface Vlog {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  category: string;
  tags: string[];
  user: {
    name: string;
    avatar: string;
  };
  stats: {
    views: number;
    likes: number;
  };
  beginnerFriendly: boolean;
}

/* ---------- Main component ---------------------- */
export default function VlogSection() {
  /* ---- State for modal (video player) --------- */
  const [modalVideo, setModalVideo] = useState<string | null>(null);

  /* ---- Click handlers ------------------------ */
  const openModal = (url: string) => setModalVideo(url);
  const closeModal = () => setModalVideo(null);

  return (
    <section className="bg-[#111] py-12">
      {/* Title */}
      <h2 className="text-white text-center text-3xl font-bold mb-8">
        女子スポーツを知る・楽しむ Vlog
      </h2>

      {/* Card wrapper */}
      <div className="relative overflow-hidden">
        <div
          className="
            flex space-x-6 snap-x snap-mandatory 
            overflow-x-auto scrollbar-hide
            px-4
          "
        >
          {dummyVlogs.map((vlog) => (
            <article
              key={vlog.id}
              className="
                min-w-[calc(100vw-3rem)] sm:min-w-[calc(50vw-2.5rem)]
                aspect-video 
                flex-shrink-0
                bg-[#222] rounded-xl 
                border-2 border-transparent 
                transition-all duration-300 ease-in-out
                group cursor-pointer snap-center
              "
              onClick={() => openModal(vlog.videoUrl)}
            >
              {/* Top: Hashtags */}
              <div className="absolute top-2 left-2 flex space-x-1">
                {vlog.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs text-white bg-black/30 rounded px-1 py-0.5"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* Center: Thumbnail + Play icon */}
              <div className="relative w-full h-full">
                <img
                  src={vlog.thumbnail}
                  alt={vlog.title}
                  className="w-full h-full object-cover rounded-xl"
                />
                <div
                  className="
                    absolute inset-0 flex items-center justify-center
                    bg-black/30 rounded-xl transition-transform duration-300 group-hover:scale-110
                  "
                >
                  <Play className="h-12 w-12 text-white" />
                </div>
              </div>

              {/* Bottom: Info bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 flex items-center justify-between">
                <div className="flex space-x-1">
                  {/* sport tag */}
                  <span
                    className="
                      text-xs font-medium bg-yellow-400 text-black rounded px-1 py-0.5
                    "
                  >
                    {vlog.category}
                  </span>
                  {/* user avatar & name */}
                  <img
                    src={vlog.user.avatar}
                    alt={vlog.user.name}
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="text-xs text-white">
                    {vlog.user.name}
                  </span>
                </div>

                {/* Stats */}
                <div className="flex space-x-2 text-xs text-white">
                  <Heart className="h-4 w-4" />
                  <span>{vlog.stats.likes}</span>
                  <Eye className="h-4 w-4" />
                  <span>{vlog.stats.views}</span>
                </div>
              </div>

              {/* Bottom-most CTA */}
              <button
                className="
                  absolute bottom-4 left-1/2 -translate-x-1/2
                  bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-600 
                  text-white px-4 py-1 rounded-full
                  hover:shadow-lg transition-shadow duration-300
                "
                onClick={(e) => {
                  e.stopPropagation();
                  window.location.href = `/experience/${vlog.id}`;
                }}
              >
                この体験に参加する
              </button>
            </article>
          ))}
        </div>

        {/* Modal for video playback */}
        {modalVideo && (
          <Modal onClose={closeModal}>
            <div className="relative pb-[56.25%] h-0">
              <iframe
                src={modalVideo}
                title="Vlog player"
                className="absolute inset-0 w-full h-full rounded-xl"
                allowFullScreen
              />
            </div>
          </Modal>
        )}
      </div>
    </section>
  );
}
Modal.tsx (simple reusable modal)

Copy
tsx
/* ──────────────────────── */
/*  Modal.tsx               */
/*  Tailwind + React        */
import { ReactNode, useEffect } from "react";

interface Props {
  children: ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: Props) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) =>
      e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="
        fixed inset-0 bg-black/80 flex items-center justify-center z-50
      "
      onClick={onClose}
    >
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
