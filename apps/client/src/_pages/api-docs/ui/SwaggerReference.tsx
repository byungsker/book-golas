"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type SwaggerUIOptions = {
  url: string;
  domNode: HTMLElement;
  supportedSubmitMethods: string[];
  tryItOutEnabled: boolean;
};

type SwaggerUIWindow = Window & {
  SwaggerUIBundle?: (options: SwaggerUIOptions) => unknown;
};

export default function SwaggerReference() {
  const t = useTranslations("apiDocs");
  const rootRef = useRef<HTMLDivElement>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const root = rootRef.current;
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/api/swagger-ui/styles";

    const script = document.createElement("script");
    script.async = true;
    script.src = "/api/swagger-ui/bundle";
    script.onload = () => {
      const renderSwagger = (window as SwaggerUIWindow).SwaggerUIBundle;
      if (cancelled) return;
      if (!renderSwagger || !root) {
        setLoadFailed(true);
        return;
      }

      try {
        renderSwagger({
          url: "/api/openapi",
          domNode: root,
          supportedSubmitMethods: [],
          tryItOutEnabled: false,
        });
      } catch {
        setLoadFailed(true);
      }
    };
    script.onerror = () => {
      if (!cancelled) setLoadFailed(true);
    };

    document.head.append(stylesheet);
    document.body.append(script);

    return () => {
      cancelled = true;
      script.remove();
      stylesheet.remove();
      root?.replaceChildren();
    };
  }, []);

  return (
    <>
      {loadFailed ? <p role="alert">{t("viewerError")}</p> : null}
      <div ref={rootRef} />
    </>
  );
}
