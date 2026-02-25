"use client";

import { builder, BuilderComponent } from "@builder.io/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

export default function CatchAllBuilderPage() {
  const pathname = usePathname();
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    let cancelled = false;

    builder
      .get("page", { userAttributes: { urlPath: pathname } })
      .toPromise()
      .then((res) => {
        if (!cancelled) setContent(res);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return <BuilderComponent model="page" content={content || undefined} />;
}

