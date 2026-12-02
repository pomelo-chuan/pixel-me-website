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
        phase: "phase-pill",
        scene: "scene-chip",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export function Button({ href, className, variant, ...props }) {
  const classes = cn(buttonVariants({ variant }), className)
  if (href != null) return <a data-slot="button" href={href} className={classes} {...props} />
  return <button data-slot="button" type="button" className={classes} {...props} />
}
