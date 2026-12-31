"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { LanguagePicker } from "../LanguagePicker";
import { names, slug } from "../languages";
import { AiSetup } from "./AiSetup";
import { Examples } from "./Examples";

const views = { picker: LanguagePicker, examples: Examples, ai: AiSetup };

type Props = { show: keyof typeof views };

// Reads the chosen language from "?lang=" in the address.
function FromAddress({ show }: Props) {
  const lang = useSearchParams().get("lang");
  const selected = names.find((name) => slug(name) === lang) ?? "Python";
  const View = views[show];
  return <View selected={selected} />;
}

// The prebuilt page shows Python until the address has been read.
export function Chosen({ show }: Props) {
  const View = views[show];
  return (
    <Suspense fallback={<View selected="Python" />}>
      <FromAddress show={show} />
    </Suspense>
  );
}
