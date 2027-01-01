"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { createAdminCareer, type AdminCareerPayload } from "@/lib/adminCareersApi";
import type { ApiError } from "@/lib/apiClient";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export default function AdminCareerNewPage() {
  const router = useRouter();
  const { t } = useI18n();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = Boolean(title.trim());

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => router.push("/admin/careers")}
              className="h-10 w-10 rounded-xl bg-[#F2F6F6] hover:bg-[#D5E0E1] text-[#2E3E41] transition-all flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#2E3E41] tracking-tight">
                {t("admin.add_career")}
              </h1>
              <p className="text-xs font-semibold text-[#00849A] mt-0.5">
                {t("admin.new_career")}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-3xl border border-[#D5E0E1]/60 shadow-sm p-6 sm:p-8 max-w-xl"
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!canSubmit || submitting) return;
            setSubmitting(true);
            setError(null);
            try {
              const payload: AdminCareerPayload = {
                title: title.trim(),
                location: location.trim() || null,
                type: type || null,
                department: department.trim() || null,
                description: description.trim() || null,
                requirements: requirements.trim() || null,
                salary_range: salaryRange.trim() || null,
                is_active: isActive,
              };
              await createAdminCareer(payload);
              router.push("/admin/careers");
            } catch (e) {
              const msg = (e as ApiError)?.message || (e instanceof Error ? e.message : t("admin.career_create_error"));
              setError(msg);
            } finally {
              setSubmitting(false);
            }
          }}
          className="flex flex-col gap-5"
        >
          {error && (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-2xl px-4 py-3 text-sm font-bold text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
              {t("admin.career_title")}
            </label>
            <input
              className="h-11 rounded-xl border border-[#D5E0E1] bg-white px-4 text-sm font-bold text-[#2E3E41] placeholder:text-[#9FB4B7] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all"
              placeholder="Job title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
              {t("admin.career_location")}
            </label>
            <input
              className="h-11 rounded-xl border border-[#D5E0E1] bg-white px-4 text-sm font-bold text-[#2E3E41] placeholder:text-[#9FB4B7] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all"
              placeholder="Marrakech, Remote..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
                {t("admin.career_type")}
              </label>
              <select
                className="h-11 rounded-xl border border-[#D5E0E1] bg-white px-4 text-sm font-bold text-[#2E3E41] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">--</option>
                <option value="full-time">{t("admin.career_type_full_time")}</option>
                <option value="part-time">{t("admin.career_type_part_time")}</option>
                <option value="remote">{t("admin.career_type_remote")}</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
                {t("admin.career_department")}
              </label>
              <input
                className="h-11 rounded-xl border border-[#D5E0E1] bg-white px-4 text-sm font-bold text-[#2E3E41] placeholder:text-[#9FB4B7] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all"
                placeholder="Engineering, Design..."
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
              {t("admin.career_description")}
            </label>
            <textarea
              className="min-h-[120px] rounded-xl border border-[#D5E0E1] bg-white px-4 py-3 text-sm font-bold text-[#2E3E41] placeholder:text-[#9FB4B7] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all resize-y"
              placeholder="Job description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
              {t("admin.career_requirements")}
            </label>
            <textarea
              className="min-h-[120px] rounded-xl border border-[#D5E0E1] bg-white px-4 py-3 text-sm font-bold text-[#2E3E41] placeholder:text-[#9FB4B7] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all resize-y"
              placeholder="Requirements..."
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
              {t("admin.career_salary")}
            </label>
            <input
              className="h-11 rounded-xl border border-[#D5E0E1] bg-white px-4 text-sm font-bold text-[#2E3E41] placeholder:text-[#9FB4B7] focus:outline-none focus:ring-2 focus:ring-[#00849A]/30 focus:border-[#00849A] transition-all"
              placeholder="e.g. 5,000 - 8,000 MAD"
              value={salaryRange}
              onChange={(e) => setSalaryRange(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#00849A]">
              {t("admin.career_active")}
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <div className="w-9 h-5 bg-[#D5E0E1] peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#00849A]/30 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#2E3E41]" />
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={!canSubmit || submitting}
              className="flex-1 h-11 rounded-xl bg-[#2E3E41] text-white font-extrabold text-sm hover:bg-[#3B5054] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitting ? t("admin.creating") : t("admin.create_career")}
            </button>
            <button
              type="button"
              onClick={() => router.push("/admin/careers")}
              className="h-11 px-6 rounded-xl border border-[#D5E0E1] text-[#2E3E41] font-extrabold text-sm hover:bg-[#F2F6F6] transition-all active:scale-95 cursor-pointer"
            >
              {t("admin.cancel")}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
