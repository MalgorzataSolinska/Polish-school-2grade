import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { SentenceItem } from '../../types';
import { playSuccessSound, playErrorSound, playClickSound } from '../../utils/audio';
import {
  Sparkles,
  RefreshCw,
  CheckCircle2,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  BookOpen,
  GripVertical,
} from 'lucide-react';

interface SentenceBuilderGameProps {
  items: SentenceItem[];
  onComplete?: () => void;
  onNextGame?: () => void;
}

interface WordTile {
  id: string;
  word: string;
}

interface DragPayload {
  tileId: string;
  source: 'top' | 'bottom';
  sourceIndex: number;
}

const DEFAULT_SENTENCES: SentenceItem[] = [
  {
    id: 'sent-def-1',
    sentence: 'W sobotę idziemy do naszej polskiej szkoły.',
    hint: 'Co robimy w sobotni poranek?',
  },
  {
    id: 'sent-def-2',
    sentence: 'Orzeł Biały to piękne godło Polski.',
    hint: 'Polski symbol narodowy',
  },
  {
    id: 'sent-def-3',
    sentence: 'Dzieci chętnie uczą się czytać po polsku.',
    hint: 'Co robią uczniowie w klasie?',
  },
];

function shuffleDifferently(tiles: WordTile[], targetWords: string[]): WordTile[] {
  if (tiles.length <= 1) return [...tiles];

  const distinctWords = new Set(targetWords);
  let shuffled = [...tiles];

  for (let attempt = 0; attempt < 15; attempt++) {
    shuffled = [...tiles];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const isSameOrder = shuffled.every((t, idx) => t.word === targetWords[idx]);
    if (!isSameOrder || distinctWords.size <= 1) {
      return shuffled;
    }
  }

  // Fallback reverse if random kept matching
  const reversed = [...tiles].reverse();
  if (!reversed.every((t, idx) => t.word === targetWords[idx])) {
    return reversed;
  }
  return shuffled;
}

export const SentenceBuilderGame: React.FC<SentenceBuilderGameProps> = ({
  items,
  onComplete,
  onNextGame,
}) => {
  const safeItems = useMemo(() => {
    const valid = (items || []).filter((it) => it.sentence && it.sentence.trim().length > 0);
    return valid.length > 0 ? valid : DEFAULT_SENTENCES;
  }, [items]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedTiles, setPlacedTiles] = useState<WordTile[]>([]);
  const [availableTiles, setAvailableTiles] = useState<WordTile[]>([]);
  const [validationState, setValidationState] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  // Two-step hint state:
  // Click 1 -> highlights next needed tile (`hintTileId`)
  // Click 2 -> inserts that tile in the exact right position
  const [hintTileId, setHintTileId] = useState<string | null>(null);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  // Drag-and-drop state (Desktop HTML5 Drag + Mobile Touch Drag)
  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [hoverZone, setHoverZone] = useState<{
    area: 'top-container' | 'top-tile' | 'bottom-container';
    index?: number;
  } | null>(null);

  // Touch drag tracking
  const touchStateRef = useRef<{
    payload: DragPayload;
    word: string;
    startX: number;
    startY: number;
    isDragging: boolean;
  } | null>(null);
  const suppressNextClickRef = useRef(false);
  const [touchGhost, setTouchGhost] = useState<{ word: string; x: number; y: number } | null>(null);

  const currentItem = safeItems[currentIndex] || safeItems[0];

  const targetWords = useMemo(() => {
    if (!currentItem?.sentence) return [];
    return currentItem.sentence.trim().split(/\s+/).filter(Boolean);
  }, [currentItem]);

  const setupSentence = useCallback((sentence: string, indexSeed: number) => {
    const tokens = sentence.trim().split(/\s+/).filter(Boolean);
    const tileObjs: WordTile[] = tokens.map((word, idx) => ({
      id: `word-${indexSeed}-${idx}-${Math.random().toString(36).slice(2, 8)}`,
      word,
    }));
    setAvailableTiles(shuffleDifferently(tileObjs, tokens));
    setPlacedTiles([]);
    setValidationState(null);
    setHintTileId(null);
    setHintMessage(null);
    setDragPayload(null);
    setHoverZone(null);
  }, []);

  useEffect(() => {
    if (currentItem) {
      setupSentence(currentItem.sentence, currentIndex);
    }
  }, [currentIndex, currentItem, setupSentence]);

  const clearHint = () => {
    if (hintTileId !== null) setHintTileId(null);
    if (hintMessage !== null) setHintMessage(null);
  };

  // Click bottom tile -> jump up to top sentence
  const handleAddTileToTop = (tile: WordTile) => {
    if (validationState === 'correct') return;
    playClickSound();
    setValidationState(null);
    clearHint();
    setAvailableTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setPlacedTiles((prev) => [...prev, tile]);
  };

  // Click top tile -> return back to bottom pool
  const handleRemoveTileFromTop = (tile: WordTile) => {
    if (validationState === 'correct') return;
    playClickSound();
    setValidationState(null);
    clearHint();
    setPlacedTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setAvailableTiles((prev) => [...prev, tile]);
  };

  // Shared drop execution for both Mouse Drag & Touch Drag
  const executeDrop = (
    payload: DragPayload,
    target: { area: 'top-container' | 'top-tile' | 'bottom-container'; index?: number }
  ) => {
    if (validationState === 'correct') return;

    const { tileId, source, sourceIndex } = payload;

    if (target.area === 'bottom-container') {
      if (source === 'top') {
        const tile = placedTiles.find((t) => t.id === tileId);
        if (tile) {
          playClickSound();
          setValidationState(null);
          clearHint();
          setPlacedTiles((prev) => prev.filter((t) => t.id !== tileId));
          setAvailableTiles((prev) => [...prev, tile]);
        }
      }
      return;
    }

    if (target.area === 'top-container') {
      if (source === 'bottom') {
        const tile = availableTiles.find((t) => t.id === tileId);
        if (tile) {
          playClickSound();
          setValidationState(null);
          clearHint();
          setAvailableTiles((prev) => prev.filter((t) => t.id !== tileId));
          setPlacedTiles((prev) => [...prev, tile]);
        }
      } else if (source === 'top') {
        // Move dragged top tile to the end if dropped on empty container space
        const tile = placedTiles.find((t) => t.id === tileId);
        if (tile && sourceIndex !== placedTiles.length - 1) {
          playClickSound();
          setValidationState(null);
          clearHint();
          setPlacedTiles((prev) => {
            const without = prev.filter((t) => t.id !== tileId);
            return [...without, tile];
          });
        }
      }
      return;
    }

    if (target.area === 'top-tile' && typeof target.index === 'number') {
      const targetIndex = target.index;
      if (source === 'bottom') {
        const tile = availableTiles.find((t) => t.id === tileId);
        if (tile) {
          playClickSound();
          setValidationState(null);
          clearHint();
          setAvailableTiles((prev) => prev.filter((t) => t.id !== tileId));
          setPlacedTiles((prev) => {
            const next = [...prev];
            next.splice(targetIndex, 0, tile);
            return next;
          });
        }
      } else if (source === 'top') {
        if (sourceIndex === targetIndex) return;
        const tile = placedTiles[sourceIndex];
        if (!tile) return;
        playClickSound();
        setValidationState(null);
        clearHint();
        setPlacedTiles((prev) => {
          const next = [...prev];
          const [moved] = next.splice(sourceIndex, 1);
          next.splice(targetIndex, 0, moved);
          return next;
        });
      }
    }
  };

  // HTML5 Drag Handlers
  const handleDragStart = (e: React.DragEvent, payload: DragPayload) => {
    if (validationState === 'correct') {
      e.preventDefault();
      return;
    }
    setDragPayload(payload);
    e.dataTransfer.effectAllowed = 'move';
    try {
      e.dataTransfer.setData('text/plain', payload.tileId);
    } catch {
      // Ignore Safari/Firefox quirks
    }
  };

  const handleDragEnd = () => {
    setDragPayload(null);
    setHoverZone(null);
  };

  // Touch Drag Handlers (works smoothly on smartphones and tablets)
  const handleTouchStartTile = (
    e: React.TouchEvent,
    payload: DragPayload,
    word: string
  ) => {
    if (validationState === 'correct') return;
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStateRef.current = {
      payload,
      word,
      startX: touch.clientX,
      startY: touch.clientY,
      isDragging: false,
    };
  };

  const findDropTargetFromPoint = (
    x: number,
    y: number
  ): { area: 'top-container' | 'top-tile' | 'bottom-container'; index?: number } | null => {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const tileEl = el.closest('[data-drop-zone="top-tile"]') as HTMLElement | null;
    if (tileEl) {
      const idx = Number(tileEl.getAttribute('data-drop-index'));
      if (!isNaN(idx)) {
        return { area: 'top-tile', index: idx };
      }
    }
    const topBox = el.closest('[data-drop-zone="top-container"]');
    if (topBox) return { area: 'top-container' };
    const bottomBox = el.closest('[data-drop-zone="bottom-container"]');
    if (bottomBox) return { area: 'bottom-container' };
    return null;
  };

  const handleTouchMoveTile = (e: React.TouchEvent) => {
    const state = touchStateRef.current;
    if (!state || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;
    const dist = Math.hypot(dx, dy);

    if (!state.isDragging && dist > 10) {
      state.isDragging = true;
      setDragPayload(state.payload);
    }

    if (state.isDragging) {
      setTouchGhost({ word: state.word, x: touch.clientX, y: touch.clientY });
      const target = findDropTargetFromPoint(touch.clientX, touch.clientY);
      setHoverZone(target);
    }
  };

  const handleTouchEndTile = (e: React.TouchEvent) => {
    const state = touchStateRef.current;
    touchStateRef.current = null;
    setTouchGhost(null);

    if (!state) return;
    if (state.isDragging) {
      suppressNextClickRef.current = true;
      setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 250);

      const touch = e.changedTouches[0];
      if (touch) {
        const target = findDropTargetFromPoint(touch.clientX, touch.clientY);
        if (target) {
          executeDrop(state.payload, target);
        }
      }
    }
    setDragPayload(null);
    setHoverZone(null);
  };

  // Two-stage Hint Logic:
  // 1st click: finds the first missing/misplaced word position and highlights the needed tile
  // 2nd click: inserts/moves that highlighted tile into its exact right position!
  const handleHintClick = () => {
    if (validationState === 'correct' || targetWords.length === 0) return;

    // Find first index where top sentence doesn't match target sentence
    let mismatchIdx = -1;
    for (let i = 0; i < targetWords.length; i++) {
      if (!placedTiles[i] || placedTiles[i].word !== targetWords[i]) {
        mismatchIdx = i;
        break;
      }
    }

    if (mismatchIdx === -1) {
      // Sentence is already 100% correct!
      playSuccessSound();
      setValidationState('correct');
      setHintTileId(null);
      setHintMessage(null);
      return;
    }

    const neededWord = targetWords[mismatchIdx];

    // Check if we are in stage 2 (the highlighted tile is still valid and matches neededWord)
    if (hintTileId) {
      const bottomMatch = availableTiles.find((t) => t.id === hintTileId && t.word === neededWord);
      if (bottomMatch) {
        playClickSound();
        setValidationState(null);
        setAvailableTiles((prev) => prev.filter((t) => t.id !== bottomMatch.id));
        setPlacedTiles((prev) => {
          const next = [...prev];
          next.splice(mismatchIdx, 0, bottomMatch);
          return next;
        });
        setHintTileId(null);
        setHintMessage(null);
        return;
      }

      const topMatchIdx = placedTiles.findIndex(
        (t, idx) => idx >= mismatchIdx && t.id === hintTileId && t.word === neededWord
      );
      if (topMatchIdx !== -1) {
        playClickSound();
        setValidationState(null);
        setPlacedTiles((prev) => {
          const next = [...prev];
          const [moved] = next.splice(topMatchIdx, 1);
          next.splice(mismatchIdx, 0, moved);
          return next;
        });
        setHintTileId(null);
        setHintMessage(null);
        return;
      }
    }

    // Stage 1: Find the tile to highlight (prefer bottom bank, else misplaced tile at top)
    let tileToHighlight = availableTiles.find((t) => t.word === neededWord);
    let foundAtTop = false;
    if (!tileToHighlight) {
      const misplacedIdx = placedTiles.findIndex(
        (t, idx) => idx > mismatchIdx && t.word === neededWord
      );
      if (misplacedIdx !== -1) {
        tileToHighlight = placedTiles[misplacedIdx];
        foundAtTop = true;
      }
    }

    if (tileToHighlight) {
      playClickSound();
      setValidationState(null);
      setHintTileId(tileToHighlight.id);
      setHintMessage(
        foundAtTop
          ? `Podświetlono kolejne słowo (na górze) na pozycję nr ${mismatchIdx + 1}. Kliknij „Podpowiedź” drugi raz, aby ustawić je w odpowiednim miejscu!`
          : `Podświetlono kolejne słowo na pozycję nr ${mismatchIdx + 1}. Kliknij „Podpowiedź” drugi raz, aby wstawić je automatycznie!`
      );
    }
  };

  const handleCheckSentence = () => {
    const built = placedTiles.map((t) => t.word).join(' ');
    const target = targetWords.join(' ');
    if (built === target) {
      playSuccessSound();
      setValidationState('correct');
      clearHint();
    } else {
      playErrorSound();
      setValidationState('wrong');
    }
  };

  const handleNextSentence = () => {
    playClickSound();
    if (currentIndex + 1 < safeItems.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
      if (onComplete) onComplete();
    }
  };

  const handleRestartGame = () => {
    playClickSound();
    setIsFinished(false);
    if (currentIndex === 0 && currentItem) {
      setupSentence(currentItem.sentence, 0);
    } else {
      setCurrentIndex(0);
    }
  };

  if (isFinished) {
    return (
      <div className="bg-emerald-100 border-4 border-black p-5 sm:p-8 rounded-3xl text-center space-y-6 shadow-[6px_6px_0px_black] animate-fade-in max-w-3xl mx-auto">
        <div className="w-16 h-16 bg-emerald-400 rounded-full border-3 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_black]">
          <CheckCircle2 className="w-10 h-10 text-black" />
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight">
            Brawo! Wszystkie zdania ułożone! 🎉
          </h3>
          <p className="text-sm font-bold text-gray-800 mt-2">
            Świetnie poradziłeś sobie z ułożeniem słów w prawidłowej kolejności!
          </p>
        </div>

        {/* Completed Sentences List */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_black] text-left space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Ułożone zdania:</span>
          </span>
          <div className="space-y-2">
            {safeItems.map((it, idx) => (
              <div
                key={it.id || idx}
                className="p-3 bg-yellow-50 rounded-xl border-2 border-black text-xs sm:text-sm font-black text-black flex items-start gap-2 shadow-[2px_2px_0px_black]"
              >
                <span className="bg-emerald-400 text-black px-2 py-0.5 rounded-md border border-black text-[10px] shrink-0">
                  {idx + 1}
                </span>
                <span>{it.sentence}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={handleRestartGame}
            className="px-6 py-3 bg-[#FF4F81] text-white border-3 border-black font-black text-xs uppercase tracking-wider rounded-2xl shadow-[4px_4px_0px_black] cursor-pointer hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Zagraj jeszcze raz 🔄</span>
          </button>
          {onNextGame && (
            <button
              onClick={onNextGame}
              className="px-6 py-3 bg-[#FFD700] text-black border-3 border-black font-black text-xs uppercase tracking-wider rounded-2xl shadow-[4px_4px_0px_black] cursor-pointer hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-2"
            >
              <span>Następna gra ➔</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const isAllPlaced = availableTiles.length === 0 && placedTiles.length === targetWords.length;

  return (
    <div className="bg-yellow-50 p-4 sm:p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_black] space-y-5 w-full relative">
      {/* Touch Drag Floating Ghost */}
      {touchGhost && (
        <div
          className="fixed z-50 pointer-events-none px-3.5 py-2 bg-[#FFD700] text-black border-3 border-black rounded-xl font-black text-sm shadow-[4px_4px_0px_black] -translate-x-1/2 -translate-y-1/2 scale-110"
          style={{ left: touchGhost.x, top: touchGhost.y }}
        >
          {touchGhost.word}
        </div>
      )}

      {/* Header bar */}
      <div className="flex items-center justify-between gap-2 border-b-3 border-black pb-3">
        <div className="min-w-0">
          <span className="text-[10px] font-black uppercase text-[#FF4F81] block">
            Zdanie {currentIndex + 1} z {safeItems.length}
          </span>
          <h3 className="text-sm sm:text-lg font-black text-black leading-snug break-words">
            {currentItem.hint?.trim() || 'Ułóż poprawne polskie zdanie z rozsypanych słów'}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {validationState !== 'correct' && (
            <button
              type="button"
              onClick={handleHintClick}
              className={`px-3 py-2 border-2 border-black rounded-xl text-xs font-black cursor-pointer shadow-[2px_2px_0px_black] active:scale-95 transition flex items-center gap-1.5 ${
                hintTileId
                  ? 'bg-[#FF4F81] text-white ring-2 ring-[#FFD700] animate-pulse'
                  : 'bg-[#FFD700] hover:bg-yellow-300 text-black'
              }`}
              title={
                hintTileId
                  ? 'Kliknij drugi raz, aby wstawić podświetlone słowo w odpowiednie miejsce'
                  : 'Podświetl kolejne pasujące słowo'
              }
            >
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{hintTileId ? 'Wstaw słowo!' : 'Podpowiedź'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playClickSound();
              setupSentence(currentItem.sentence, currentIndex);
            }}
            className="p-2 bg-white text-black border-2 border-black rounded-xl text-xs font-black cursor-pointer hover:bg-yellow-200 shadow-[2px_2px_0px_black]"
            title="Wymieszaj słowa i zacznij to zdanie od nowa"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 h-2.5 rounded-full border-2 border-black overflow-hidden">
        <div
          className="bg-[#4F81FF] h-full transition-all duration-300 ease-out"
          style={{ width: `${((currentIndex + 1) / safeItems.length) * 100}%` }}
        />
      </div>

      {/* Hint Helper Banner */}
      {hintMessage && (
        <div className="bg-amber-100 border-2 border-black text-black px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-[2px_2px_0px_black]">
          <Lightbulb className="w-4 h-4 text-[#FF4F81] shrink-0" />
          <span>{hintMessage}</span>
        </div>
      )}

      {/* TOP SENTENCE BUILDING AREA */}
      <div className="space-y-2">
        <div className="flex items-center justify-between flex-wrap gap-1 px-1">
          <span className="text-xs font-black uppercase text-black">
            Twoje zdanie (klikaj lub przeciągaj słowa, aby zmieniać ich kolejność):
          </span>
          {placedTiles.length > 1 && validationState !== 'correct' && (
            <span className="text-[10px] font-bold text-gray-600">
              Przeciągnij kafelek na inny na górze, aby zamienić miejsce
            </span>
          )}
        </div>

        <div
          data-drop-zone="top-container"
          onDragOver={(e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (hoverZone?.area !== 'top-tile') {
              setHoverZone({ area: 'top-container' });
            }
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setHoverZone(null);
            }
          }}
          onDrop={(e) => {
            e.preventDefault();
            if (dragPayload) {
              executeDrop(dragPayload, { area: 'top-container' });
            }
            setDragPayload(null);
            setHoverZone(null);
          }}
          className={`min-h-[82px] sm:min-h-[96px] p-3 sm:p-4 rounded-2xl border-3 transition-all flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-2.5 shadow-[3px_3px_0px_black] ${
            validationState === 'correct'
              ? 'bg-emerald-100 border-emerald-700 ring-4 ring-emerald-400'
              : validationState === 'wrong'
              ? 'bg-rose-50 border-rose-600 ring-2 ring-rose-400'
              : hoverZone?.area === 'top-container'
              ? 'bg-blue-50 border-dashed border-[#4F81FF]'
              : 'bg-white border-black'
          }`}
        >
          {placedTiles.length === 0 ? (
            <span className="text-xs sm:text-sm font-black text-gray-400 italic text-center w-full py-2">
              Kliknij lub przeciągnij tutaj słowa z dołu, aby ułożyć zdanie...
            </span>
          ) : (
            placedTiles.map((tile, idx) => {
              const isHinted = tile.id === hintTileId;
              const isDropTarget = hoverZone?.area === 'top-tile' && hoverZone.index === idx;
              const isDragged = dragPayload?.tileId === tile.id;

              return (
                <div
                  key={tile.id}
                  data-drop-zone="top-tile"
                  data-drop-index={idx}
                  draggable={validationState !== 'correct'}
                  onDragStart={(e) =>
                    handleDragStart(e, { tileId: tile.id, source: 'top', sourceIndex: idx })
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.dataTransfer.dropEffect = 'move';
                    setHoverZone({ area: 'top-tile', index: idx });
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (dragPayload) {
                      executeDrop(dragPayload, { area: 'top-tile', index: idx });
                    }
                    setDragPayload(null);
                    setHoverZone(null);
                  }}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) =>
                    handleTouchStartTile(
                      e,
                      { tileId: tile.id, source: 'top', sourceIndex: idx },
                      tile.word
                    )
                  }
                  onTouchMove={handleTouchMoveTile}
                  onTouchEnd={handleTouchEndTile}
                  onClick={() => {
                    if (suppressNextClickRef.current) return;
                    handleRemoveTileFromTop(tile);
                  }}
                  title={
                    validationState === 'correct'
                      ? tile.word
                      : 'Kliknij, aby cofnąć słowo na dół, lub przeciągnij w inne miejsce zdania'
                  }
                  className={`touch-none select-none inline-flex items-center gap-1 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border-2 border-black font-black text-sm sm:text-base transition-all ${
                    validationState === 'correct'
                      ? 'bg-emerald-400 text-black shadow-[2px_2px_0px_black] cursor-default'
                      : isHinted
                      ? 'bg-[#FF4F81] text-white ring-4 ring-[#FFD700] scale-105 shadow-[3px_3px_0px_black] animate-pulse cursor-grab'
                      : isDropTarget
                      ? 'bg-blue-200 text-black ring-3 ring-[#4F81FF] scale-105 shadow-[3px_3px_0px_black]'
                      : isDragged
                      ? 'opacity-40 bg-yellow-200 text-black cursor-grabbing'
                      : 'bg-[#FFD700] hover:bg-yellow-300 text-black shadow-[3px_3px_0px_black] active:scale-95 cursor-grab'
                  }`}
                >
                  {validationState !== 'correct' && (
                    <GripVertical className="w-3.5 h-3.5 opacity-45 shrink-0" />
                  )}
                  <span>{tile.word}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Validation Banners */}
      {validationState === 'wrong' && (
        <div className="bg-rose-100 border-3 border-rose-500 text-rose-900 p-3 rounded-2xl font-black text-xs sm:text-sm text-center">
          Kolejność słów nie jest jeszcze poprawna. Przeciągnij słowa na górze we właściwe miejsca lub użyj przycisku „Podpowiedź”! 💡
        </div>
      )}

      {validationState === 'correct' && (
        <div className="bg-emerald-100 border-3 border-emerald-600 text-emerald-950 p-4 rounded-2xl text-center space-y-3 shadow-[3px_3px_0px_black]">
          <div className="font-black text-sm sm:text-base flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            <span>Świetnie! Zdanie ułożone idealnie! 🎉</span>
          </div>
          <button
            type="button"
            onClick={handleNextSentence}
            className="px-6 py-2.5 bg-[#4F81FF] hover:bg-blue-600 text-white border-3 border-black rounded-xl font-black text-xs sm:text-sm uppercase shadow-[3px_3px_0px_black] active:scale-95 transition cursor-pointer inline-flex items-center gap-2"
          >
            <span>{currentIndex + 1 < safeItems.length ? 'Następne zdanie' : 'Zobacz podsumowanie'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* BOTTOM WORD BANK (SHUFFLED TILES) */}
      {validationState !== 'correct' && (
        <div
          data-drop-zone="bottom-container"
          onDragOver={(e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            setHoverZone({ area: 'bottom-container' });
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setHoverZone(null);
            }
          }}
          onDrop={(e) => {
            e.preventDefault();
            if (dragPayload) {
              executeDrop(dragPayload, { area: 'bottom-container' });
            }
            setDragPayload(null);
            setHoverZone(null);
          }}
          className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all ${
            hoverZone?.area === 'bottom-container'
              ? 'bg-amber-100 border-dashed border-black'
              : 'bg-yellow-100/60 border-black/30'
          }`}
        >
          <span className="text-[11px] font-black uppercase text-gray-700 block text-center mb-3">
            Wymieszane słowa (kliknij lub przeciągnij na górę):
          </span>

          {availableTiles.length === 0 ? (
            <p className="text-xs font-bold text-gray-500 text-center py-2 italic">
              Wszystkie słowa są już na górze! Sprawdź zdanie lub popraw kolejność przeciągając kafelki.
            </p>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {availableTiles.map((tile, idx) => {
                const isHinted = tile.id === hintTileId;
                const isDragged = dragPayload?.tileId === tile.id;

                return (
                  <button
                    key={tile.id}
                    type="button"
                    draggable
                    onDragStart={(e) =>
                      handleDragStart(e, { tileId: tile.id, source: 'bottom', sourceIndex: idx })
                    }
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) =>
                      handleTouchStartTile(
                        e,
                        { tileId: tile.id, source: 'bottom', sourceIndex: idx },
                        tile.word
                      )
                    }
                    onTouchMove={handleTouchMoveTile}
                    onTouchEnd={handleTouchEndTile}
                    onClick={() => {
                      if (suppressNextClickRef.current) return;
                      handleAddTileToTop(tile);
                    }}
                    className={`touch-none select-none px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl border-2 border-black font-black text-sm sm:text-base transition-all relative cursor-grab active:scale-95 ${
                      isHinted
                        ? 'bg-[#FF4F81] text-white ring-4 ring-[#FFD700] scale-110 shadow-[4px_4px_0px_black] animate-bounce'
                        : isDragged
                        ? 'opacity-40 bg-gray-200 text-black'
                        : 'bg-white hover:bg-yellow-200 text-black shadow-[3px_3px_0px_black]'
                    }`}
                  >
                    {isHinted && (
                      <span className="absolute -top-2.5 -right-2 bg-[#FFD700] text-black text-[9px] font-black px-1.5 py-0.5 rounded-full border border-black uppercase shadow-sm">
                        Następne!
                      </span>
                    )}
                    {tile.word}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Check Button when all tiles are placed */}
      {isAllPlaced && validationState !== 'correct' && (
        <button
          type="button"
          onClick={handleCheckSentence}
          className="w-full py-3.5 sm:py-4 bg-emerald-400 hover:bg-emerald-300 text-black border-4 border-black rounded-2xl font-black text-sm uppercase tracking-wider shadow-[5px_5px_0px_black] cursor-pointer active:translate-y-0.5 transition flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5 text-yellow-300 fill-black" />
          <span>Sprawdź ułożone zdanie! 🎯</span>
        </button>
      )}
    </div>
  );
};
