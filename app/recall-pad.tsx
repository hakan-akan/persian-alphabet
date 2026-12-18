'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye, Eraser, Headphones, PenLine, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Point = { x: number; y: number };
type RecallLetter = { letter: string; name: string; sound: string; soundShort: string; memory: string };
type RecallForm = { label: string; glyph: string };

export function RecallPad({ target, forms, onPlay, onResult }: {
  target: RecallLetter;
  forms: RecallForm[];
  onPlay: () => void;
  onResult: (remembered: boolean) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<Point | null>(null);
  const [hasInk, setHasInk] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const prepare = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(ratio, ratio);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = 13;
    context.strokeStyle = '#e89c3e';
  };

  useEffect(() => {
    prepare();
    setHasInk(false);
    setRevealed(false);
    const onResize = () => prepare();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [target.letter]);

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const start = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    lastPoint.current = pointFromEvent(event);
  };

  const move = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || !lastPoint.current || revealed) return;
    const next = pointFromEvent(event);
    const context = canvasRef.current?.getContext('2d');
    if (!context) return;
    context.beginPath();
    context.moveTo(lastPoint.current.x, lastPoint.current.y);
    context.lineTo(next.x, next.y);
    context.stroke();
    lastPoint.current = next;
    setHasInk(true);
  };

  const stop = () => {
    drawing.current = false;
    lastPoint.current = null;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
    setRevealed(false);
  };

  return (
    <div>
      <div className="rounded-[28px] border border-[#e0ddd2] bg-[#fbfaf6] p-6 text-center sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#a56c28]">Sound → Persian letter</p>
        <p className="mt-4 text-sm font-semibold text-[#758078]">Write the Persian letter for</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-2xl bg-[#173e33] px-5 py-2 font-display text-3xl font-bold text-white">{target.soundShort}</span>
          <button onClick={onPlay} className="grid size-11 place-items-center rounded-full bg-[#e89c3e] text-[#3d2a10] transition hover:scale-105" aria-label={`Hear the name ${target.name}`}><Headphones className="size-5" /></button>
        </div>
        <p className="mt-3 text-sm text-[#68756d]"><strong>{target.name}</strong> · {target.sound}</p>
      </div>

      <div className="relative mt-5 h-[330px] overflow-hidden rounded-[28px] border-2 border-dashed border-[#cbc8bc] bg-white sm:h-[390px]">
        <canvas
          ref={canvasRef}
          aria-label={`Blank writing pad for the Persian sound ${target.soundShort}`}
          className={`absolute inset-0 size-full touch-none ${revealed ? 'opacity-40' : ''}`}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={stop}
          onPointerCancel={stop}
        />
        {!hasInk && !revealed && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="text-center text-[#98a19b]"><PenLine className="mx-auto size-7" /><p className="mt-2 text-xs font-semibold">Draw from memory—there is no guide</p></div>
          </div>
        )}
        {revealed && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#fbfaf6]/88 p-5 text-center">
            <div>
              <p className="font-persian text-[150px] leading-none text-[#173e33]" dir="rtl">{target.letter}</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[.14em] text-[#8a7560]">Correct isolated form</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" onClick={clear} className="h-11 rounded-full px-5"><Eraser /> Clear</Button>
        {!revealed && <Button onClick={() => setRevealed(true)} className="h-11 rounded-full bg-[#173e33] px-6 text-white hover:bg-[#245849]"><Eye /> Reveal answer</Button>}
      </div>

      {revealed && (
        <div className="mt-5 rounded-3xl border border-[#ded9cc] bg-[#f7f2e8] p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" dir="ltr">
            {forms.map((form) => (
              <div key={form.label} className="rounded-2xl bg-white px-3 py-3 text-center">
                <p className="font-persian text-4xl font-bold text-[#173e33]" dir="rtl">{form.glyph}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#77827a]">{form.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-[#6f6658]">Compare the basic shape and dots—not handwriting perfection. Did you produce the right letter?</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="outline" onClick={() => onResult(false)} className="h-11 rounded-full border-[#d58c81] px-5 text-[#8d453d]"><RotateCcw /> Again soon</Button>
            <Button onClick={() => onResult(true)} className="h-11 rounded-full bg-[#173e33] px-6 text-white hover:bg-[#245849]">I remembered it</Button>
          </div>
        </div>
      )}
    </div>
  );
}
