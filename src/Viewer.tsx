import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { Photo, type PhotoData } from "./Photo";

export type Selection = { items: PhotoData[]; index: number };
export function Viewer({
  selection,
  close,
}: {
  selection: Selection;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(selection.index);
  const [zoom, setZoom] = useState(false);
  const photo = selection.items[index];
  useEffect(() => {
    const node = dialog.current!;
    const before = document.activeElement as HTMLElement;
    node.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      before?.focus({ preventScroll: true });
    };
  }, []);
  function step(by: number) {
    setIndex((i) => (i + by + selection.items.length) % selection.items.length);
    setZoom(false);
    viewport.current?.scrollTo(0, 0);
  }
  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label="Photograph viewer"
      onCancel={close}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="viewer-bar">
        <span>{photo.label}</span>
        <button onClick={close} aria-label="Close viewer">
          <X />
        </button>
      </div>
      <div className={"viewport " + (zoom ? "zoom" : "")} ref={viewport}>
        {zoom ? (
          <img src={photo.src} alt={photo.alt} style={{ minWidth: photo.width }} />
        ) : (
          <Photo photo={photo} eager />
        )}
      </div>
      <div className="viewer-controls">
        <button aria-label="Previous photograph" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <span>
          {index + 1} / {selection.items.length}
        </span>
        <button aria-label="Next photograph" onClick={() => step(1)}>
          <ChevronRight />
        </button>
        <button
          aria-label={zoom ? "Zoom out" : "Zoom in"}
          aria-pressed={zoom}
          onClick={() => setZoom(!zoom)}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
      </div>
    </dialog>
  );
}
