import * as Menu from "@radix-ui/react-dropdown-menu"
import { cn } from "@/lib/utils"

export const DropdownMenu = Menu.Root
export const DropdownMenuTrigger = Menu.Trigger
export const DropdownMenuRadioGroup = Menu.RadioGroup

export function DropdownMenuContent({ className, sideOffset = 6, ...props }) {
  return (
    <Menu.Portal>
      <Menu.Content data-slot="dropdown-menu-content" sideOffset={sideOffset} className={cn(
        "z-40 flex min-w-[122px] flex-col gap-0.5 rounded-[8px] border border-solid border-[var(--line-strong)] bg-[var(--paper-soft)] p-1 shadow-lg", className,
      )} {...props} />
    </Menu.Portal>
  )
}

export function DropdownMenuRadioItem({ className, ...props }) {
  return <Menu.RadioItem data-slot="dropdown-menu-radio-item" className={cn(
    "cursor-pointer select-none whitespace-nowrap rounded-[4px] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] outline-none data-highlighted:bg-[var(--paper-tint)] data-[state=checked]:bg-[var(--btn-bg)] data-[state=checked]:text-[var(--btn-fg)]", className,
  )} {...props} />
}
