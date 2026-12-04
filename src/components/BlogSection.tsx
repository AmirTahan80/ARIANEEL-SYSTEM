"use client";

import React, { useState } from "react";
import { Calendar, Clock, ArrowLeft, X } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/siteData";

export default function BlogSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section
      id="blog"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-[#0b0f17] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block px-4 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#e2c785]">
              وبلاگ‌های روزانه
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              تازه‌ترین یادداشت‌ها و مقالات تخصصی
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            تحلیل‌ها و تجربیات روز تیم آریانیل در حوزه‌های معماری، تاسیسات
            مکانیکی، وب و توسعه کسب‌وکار.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setActivePost(post)}
              className="group rounded-3xl bg-[#111827]/75 border border-white/10 hover:border-[#c5a059]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-xl cursor-pointer flex flex-col"
            >
              <div className="relative h-44 overflow-hidden bg-slate-950">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#0b0f17]/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-[#e2c785]">
                  {post.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#e2c785] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#c5a059]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {post.readTime}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-cyan-300 transition-colors font-medium">
                    مطالعه
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0b0f17] border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="relative h-52 bg-slate-950">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute top-4 left-4 p-2 rounded-full bg-[#0b0f17]/80 text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 right-6 px-3 py-1 rounded-full bg-[#c5a059]/20 border border-[#c5a059]/40 text-xs font-medium text-[#e2c785]">
                {activePost.category}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-white leading-snug">
                {activePost.title}
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#c5a059]" />
                  {activePost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  {activePost.readTime}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-loose">
                {activePost.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
