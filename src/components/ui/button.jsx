import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

// shadcn/ui Button with the site's pixel control styles.
const buttonVariants = cva(
  "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "btn btn--primary",
        theme: "inline-flex items-center justify-center",
        language: "lang-menu__trigger",
        phase: "phase-pill",
        scene: "scene-chip",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export function Button({ asChild, className, variant, ...props }) {
  const Component = asChild ? Slot : "button"
  return <Component data-slot="button" type={asChild ? undefined : "button"} className={cn(buttonVariants({ variant }), className)} {...props} />
}
