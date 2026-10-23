import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ComponentProps } from "react";

export function PasswordInput(props: ComponentProps<typeof Input>) {
  const [visivel, setVisivel] = useState(false);
  return (
    <div className="relative mt-1">
      <Input {...props} type={visivel ? "text" : "password"} className="h-11 pr-12" />
      <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0 h-11 w-11" aria-label={visivel ? "Ocultar senha" : "Mostrar senha"} title={visivel ? "Ocultar senha" : "Mostrar senha"} aria-pressed={visivel} onClick={() => setVisivel((v) => !v)}>
        {visivel ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
}