"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { loadReservationProgress, clearReservationProgress } from "@/lib/reservationStorage";
import type { SavedReservation } from "@/lib/reservationStorage";
import { Clock, X, ArrowRight, Trash2, Car } from "lucide-react";

export default function ResumeReservationBanner() {
  const router = useRouter();
  const [saved, setSaved] = useState<SavedReservation | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const data = loadReservationProgress();
    if (data) {
      setSaved(data);
      setVisible(true);
    }
  }, []);

  function handleComplete() {
    setVisible(false);
    setTimeout(() => {
      router.push(`/vehicules/${saved!.vehicleId}`);
    }, 200);
  }

  function handleCancel() {
    clearReservationProgress();
    setVisible(false);
  }

  const daysDiff = saved
    ? Math.ceil(
        (new Date(saved.endDate).getTime() - new Date(saved.startDate).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  return (
    <AnimatePresence>
      {visible && saved && (
        <motion.div
          initial={{ opacity: 0, y: -120, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -120, scale: 0.92 }}
          transition={{ type: "spring", damping: 22, stiffness: 280 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-[999] w-[94%] max-w-xl"
        >
          <div className="relative bg-white rounded-3xl border-2 border-[#D5E0E1]/80 shadow-[0_20px_60px_-12px_rgba(46,62,65,0.25)] overflow-hidden">
            {/* Top gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#2E3E41] via-[#00849A] to-[#2E3E41]" />

            {/* Subtle background decoration */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#00849A]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-[#2E3E41]/5 rounded-full blur-3xl pointer-events-none" />

            {/* Close button */}
            <button
              onClick={handleCancel}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F2F6F6] hover:bg-[#D5E0E1] flex items-center justify-center transition-all z-10 group"
            >
              <X className="w-4 h-4 text-[#00849A] group-hover:text-[#2E3E41] transition-colors" />
            </button>

            <div className="relative p-7 pt-8">
              <div className="flex items-start gap-5">
                {/* Icon */}
                <div className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2E3E41] to-[#00849A] flex items-center justify-center shadow-lg shadow-[#2E3E41]/20">
                  <Clock className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pt-1">
                  <h3 className="text-xl font-extrabold text-[#2E3E41] tracking-tight">
                    Réservation en attente
                  </h3>
                  <p className="text-sm font-semibold text-[#00849A] mt-2 leading-relaxed">
                    Tu as laissé une réservation pour{" "}
                    <span className="text-[#2E3E41] font-extrabold">{saved.vehicleName}</span>{" "}
                    ({daysDiff} jours). Tu veux continuer ou annuler ?
                  </p>
                </div>
              </div>

              {/* Info pill */}
              <div className="mt-4 ml-[84px] flex items-center gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F6F6] border border-[#D5E0E1]/60">
                  <Car className="w-3.5 h-3.5 text-[#00849A]" />
                  <span className="text-[11px] font-bold text-[#00849A]">{saved.vehicleName}</span>
                </div>
                <span className="text-[11px] font-semibold text-[#00849A]/60">•</span>
                <span className="text-[11px] font-semibold text-[#00849A]/60">{daysDiff} jours</span>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 mt-5 ml-[84px]">
                <button
                  onClick={handleCancel}
                  className="flex-1 h-12 rounded-xl border-2 border-[#D5E0E1] bg-white text-[#00849A] font-extrabold text-[13px] hover:bg-[#F2F6F6] hover:border-[#00849A]/30 hover:text-[#2E3E41] transition-all flex items-center justify-center gap-2 group"
                >
                  <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Annuler
                </button>
                <button
                  onClick={handleComplete}
                  className="flex-[2] h-12 rounded-xl bg-gradient-to-r from-[#2E3E41] to-[#00849A] text-white font-extrabold text-[13px] shadow-lg shadow-[#2E3E41]/25 hover:shadow-xl hover:shadow-[#2E3E41]/35 hover:from-[#3F5558] hover:to-[#32D9CB] transition-all flex items-center justify-center gap-2 group"
                >
                  Continuer la réservation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
