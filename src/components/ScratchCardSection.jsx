import React, { useRef, useState, useEffect } from "react";
import { CalendarIcon, ChevronDownIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";
import { triggerConfetti } from "../utils/confetti";
import { openGoogleCalendar, downloadIcsFile } from "../utils/calendar";

export function ScratchCardSection() {
  const [scratched, setScratched] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const scratchedRef = useRef(false);

  useEffect(() => {
    if (scratched) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    // Soft dusty-rose ground, close to the reference recording.
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#b76f88");
    grad.addColorStop(.5, "#c78398");
    grad.addColorStop(1, "#a95f7b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Repeated pale floral motif: five rounded petals and a tiny centre.
    const flower = (x, y, r) => {
      ctx.save();
      ctx.fillStyle = "rgba(255, 226, 232, .24)";
      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .34, r * .48, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath(); ctx.arc(x, y, r * .2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 241, 241, .34)"; ctx.fill();
      ctx.restore();
    };
    const stepX = 46, stepY = 43;
    for (let row = 0, y = 25; y < height - 10; row++, y += stepY) {
      for (let x = row % 2 ? 20 : 42; x < width - 10; x += stepX) flower(x, y, 7.5);
    }

    // Fine double frame, with generous inset like the reference.
    ctx.strokeStyle = "rgba(255, 239, 224, .94)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(11, 11, width - 22, height - 22);
    ctx.strokeStyle = "rgba(255, 239, 224, .68)";
    ctx.lineWidth = 1;
    ctx.strokeRect(17, 17, width - 34, height - 34);

    // Text printed on the scratch foil itself.
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(255, 248, 245, .98)";
    ctx.font = `italic ${Math.min(36, width * .075)}px 'Great Vibes', cursive`;
    ctx.fillText("Scratch to reveal", width / 2, height * .44);
    ctx.fillStyle = "rgba(255, 248, 245, .92)";
    ctx.font = `500 ${Math.max(10, width * .027)}px 'Lora', serif`;
    ctx.letterSpacing = "1.4px";
    ctx.fillText("OUR BIG DAY & THE COUNTDOWN", width / 2, height * .62);
  }, [scratched]);

  const pointFrom = (event) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const handlePointerDown = (event) => {
    if (scratchedRef.current) return;
    event.preventDefault();
    drawingRef.current = true;
    lastPointRef.current = pointFrom(event);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const handlePointerMove = (event) => {
    if (!drawingRef.current || scratchedRef.current) return;
    event.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const point = pointFrom(event);
    const previous = lastPointRef.current || point;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = Math.max(34, canvas.clientWidth * .105);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(previous.x, previous.y); ctx.lineTo(point.x, point.y); ctx.stroke();
    lastPointRef.current = point;

    // Sample a reduced grid; reveal after roughly 60% of the foil has been scratched.
    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const stride = 4 * 18;
    let clear = 0, total = 0;
    for (let i = 3; i < sample.length; i += stride) { total++; if (sample[i] < 80) clear++; }
    if (total && clear / total >= .60) {
      scratchedRef.current = true;
      setScratched(true);
      triggerConfetti();
    }
  };
  const stopDrawing = () => { drawingRef.current = false; lastPointRef.current = null; };

  return (
    <section className="scratch-section scratch-reference-section py-16 md:py-20 px-4 relative text-center">
      <div className="scratch-reference-wrap mx-auto">
        <div className="scratch-card-stage">
          <div className="scratch-reveal-content">
            <p className="scratch-reveal-kicker">SAVE THE DATE</p>
            <p className="scratch-reveal-date">{WEDDING_DATA.weddingDateFormatted}</p>
            <p className="scratch-reveal-day">{WEDDING_DATA.weddingDayOfWeek}</p>
            <p className="scratch-reveal-caption">A beautiful beginning awaits</p>
          </div>
          {!scratched && <canvas ref={canvasRef} className="scratch-reference-canvas" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={stopDrawing} onPointerCancel={stopDrawing} onLostPointerCapture={stopDrawing} />}
        </div>
        <div className="scratch-calendar-actions">
          <button onClick={() => setCalendarOpen(!calendarOpen)} className="save-date-button">
            <CalendarIcon className="w-4 h-4" /> <span>Save the date</span>
            <ChevronDownIcon className={`w-3.5 h-3.5 transition-transform ${calendarOpen ? "rotate-180" : ""}`} />
          </button>
          {calendarOpen && <div className="calendar-options">
            <button type="button" onClick={() => { openGoogleCalendar(); setCalendarOpen(false); }}>Google Calendar</button>
            <button type="button" onClick={() => { downloadIcsFile(); setCalendarOpen(false); }}>Apple / Outlook</button>
          </div>}
        </div>
      </div>
    </section>
  );
}
