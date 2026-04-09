"use client";

import { Slide } from "@/lib/types";

export default function ManagementTeamSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  const members = slide.teamMembers || [];
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Management Team"}
      </h2>
      <div className="grid grid-cols-2 gap-4 flex-1">
        {members.slice(0, 4).map((m, i) => {
          const initials = m.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();
          return (
            <div key={i} className="bg-gray-50 rounded-lg p-4 flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                style={{ backgroundColor: primaryColor }}
              >
                {initials}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-900 text-sm">{m.name}</p>
                <p className="text-xs font-medium mb-1" style={{ color: primaryColor }}>
                  {m.title}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">{m.bio}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
