import { useEffect, useRef, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGES = [
  { path: "/", label: "Home" },
  { path: "/cta", label: "CTA" },
  { path: "/resume", label: "Resume" },
  { path: "/projects", label: "Projects" },
  { path: "/skills", label: "Skills" },
  { path: "/contact", label: "Contact" },
  { path: "/profiles", label: "Profiles" },
];

const SWIPE_THRESHOLD_PX = 70;
const MAX_SWIPE_DURATION_MS = 650;
const HORIZONTAL_RATIO = 1.5;

const shouldIgnoreTouchTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest("input, textarea, select, button, a, [role='button'], [data-no-swipe]")
  );
};

interface SwipeNavigationProps {
  children: ReactNode;
}

const SwipeNavigation = ({ children }: SwipeNavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const currentIndex = PAGES.findIndex((p) => p.path === location.pathname);

  const goToIndex = (index: number) => {
    if (index < 0 || index >= PAGES.length || index === currentIndex) return;
    navigate(PAGES[index].path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (window.innerWidth >= 768) return;
      if (e.touches.length !== 1) return;
      if (shouldIgnoreTouchTarget(e.target)) {
        touchStartRef.current = null;
        return;
      }

      const touch = e.touches[0];
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now(),
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (window.innerWidth >= 768) return;
      const start = touchStartRef.current;
      touchStartRef.current = null;

      if (!start || e.changedTouches.length !== 1 || currentIndex === -1) return;

      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - start.x;
      const deltaY = touch.clientY - start.y;
      const duration = Date.now() - start.time;

      if (duration > MAX_SWIPE_DURATION_MS) return;
      if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
      if (Math.abs(deltaX) <= Math.abs(deltaY) * HORIZONTAL_RATIO) return;

      if (deltaX < 0 && currentIndex < PAGES.length - 1) {
        // Swiped left -> next page
        navigate(PAGES[currentIndex + 1].path);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (deltaX > 0 && currentIndex > 0) {
        // Swiped right -> previous page
        navigate(PAGES[currentIndex - 1].path);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentIndex, navigate]);

  const currentPage = currentIndex >= 0 ? PAGES[currentIndex] : null;

  return (
    <div className="pb-20 md:pb-0 print:pb-0">
      {children}

      {/* Mobile Swipe Navigation Indicator */}
      {currentPage && (
        <div
          className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 md:hidden print:hidden w-[calc(100%-1.5rem)] max-w-sm"
          aria-label="Mobile page navigation"
        >
          <div className="glass-effect rounded-full px-3 py-2 flex items-center justify-between gap-2 border border-neon-blue/25 shadow-[0_0_20px_rgba(0,0,0,0.45)]">
            <button
              type="button"
              onClick={() => goToIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
              aria-label="Previous page"
              className="p-1.5 rounded-full text-neon-blue disabled:opacity-30 active:bg-white/10 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex flex-col items-center gap-1 min-w-0">
              <div className="flex items-center gap-1.5">
                {PAGES.map((page, idx) => (
                  <button
                    key={page.path}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    aria-label={`Go to ${page.label}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? "w-5 bg-gradient-to-r from-neon-blue to-neon-purple shadow-[0_0_8px_rgba(0,245,255,0.6)]"
                        : "w-1.5 bg-gray-500/60 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] tracking-wider uppercase text-gray-300/90 leading-none">
                {currentPage.label} · Swipe
              </span>
            </div>

            <button
              type="button"
              onClick={() => goToIndex(currentIndex + 1)}
              disabled={currentIndex === PAGES.length - 1}
              aria-label="Next page"
              className="p-1.5 rounded-full text-neon-blue disabled:opacity-30 active:bg-white/10 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SwipeNavigation;
